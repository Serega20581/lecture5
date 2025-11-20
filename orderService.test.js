import { jest } from '@jest/globals';

jest.unstable_mockModule('./db.js', () => ({
  saveOrder: jest.fn(),
}));

const { saveOrder } = await import('./db.js');
const { createOrder } = await import('./orderService.js');

describe('createOrder', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('успешное создание заказа с orderId = 1', async () => {
    saveOrder.mockResolvedValue(true);
    const result = await createOrder(1);
    expect(result).toEqual({ orderId: 1, saved: true });
  });

  test('ошибка при неудачном сохранении', async () => {
    saveOrder.mockResolvedValue(false);
    await expect(createOrder(2)).rejects.toThrow('Failed to save order');
  });

  test('saveOrder вызывается с правильным orderId', async () => {
    saveOrder.mockResolvedValue(true);
    await createOrder(5);
    expect(saveOrder).toHaveBeenCalledWith(5);
  });
});