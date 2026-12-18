/* STM32CubeF4. Chỉ dùng với mô hình trong video.
 * 0x1234 sẽ bị ghi đè nếu chạy trên FRAM thật.
 * Cấu hình I2C1 trong CubeMX, chọn AF open-drain và điện trở kéo lên ngoài.
 * Bật cả hai IRQ, dùng handler CubeMX có sẵn nếu đã được tạo.
 * Gọi lab_start() một lần sau MX_I2C1_Init(), sau đó gọi lab_poll() ở main.
 */
#include "stm32f4xx_hal.h"
extern I2C_HandleTypeDef hi2c1;

typedef enum {
    IDLE, WRITING, TX_DONE, READING, RX_DONE, VERIFIED, FAILED, TIMED_OUT
} State;
static volatile State state = IDLE;
static uint8_t tx = 0xAB, rx;
static uint32_t started;
static volatile uint32_t error_code;

void lab_start(void)
{
    if (state != IDLE) return;
    started = HAL_GetTick();
    state = WRITING;
    HAL_StatusTypeDef rc = HAL_I2C_Mem_Write_IT(
        &hi2c1, 0x50 << 1, 0x1234, I2C_MEMADD_SIZE_16BIT, &tx, 1);
    if (rc != HAL_OK) state = FAILED;
}

State lab_poll(void)
{
    if (state == TX_DONE) {
        started = HAL_GetTick();
        state = READING;
        HAL_StatusTypeDef rc = HAL_I2C_Mem_Read_IT(
            &hi2c1, 0x50 << 1, 0x1234, I2C_MEMADD_SIZE_16BIT, &rx, 1);
        if (rc != HAL_OK) state = FAILED;
    } else if (state == RX_DONE) {
        state = (rx == tx) ? VERIFIED : FAILED;
    }
    if ((uint32_t)(HAL_GetTick() - started) >= 100U) {
        uint32_t saved = __get_PRIMASK();
        __disable_irq();
        if (state == WRITING || state == READING) state = TIMED_OUT;
        __set_PRIMASK(saved);
    }
    /* TIMED_OUT chỉ đánh dấu quá hạn. Giữ buffer và ngừng khởi động lệnh.
       Quy trình hủy, phục hồi bus và reset phụ thuộc bo mạch. */
    return state;
}

void HAL_I2C_MemTxCpltCallback(I2C_HandleTypeDef *h)
{
    if (h == &hi2c1 && state == WRITING) state = TX_DONE;
}
void HAL_I2C_MemRxCpltCallback(I2C_HandleTypeDef *h)
{
    if (h == &hi2c1 && state == READING) state = RX_DONE;
}
void HAL_I2C_ErrorCallback(I2C_HandleTypeDef *h)
{
    if (h == &hi2c1) {
        error_code = HAL_I2C_GetError(h);
        if (state == WRITING || state == READING) state = FAILED;
    }
}
#ifdef LAB_DEFINE_IRQ_HANDLERS
void I2C1_EV_IRQHandler(void) { HAL_I2C_EV_IRQHandler(&hi2c1); }
void I2C1_ER_IRQHandler(void) { HAL_I2C_ER_IRQHandler(&hi2c1); }
#endif
