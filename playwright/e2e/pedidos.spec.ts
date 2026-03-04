import { test, expect } from '@playwright/test';

//AAA - Arrange, Act, Assert
//PAV - Preparar, Agir, Verificar


test('deve consultar um pedido aprovado', async ({ page }) => {
  //Arrange - Preparar o teste
  await page.goto('http://localhost:5173/');
  await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint');

  //preparação, pode ser reaproveitado Act - Executar a ação
  await page.getByRole('link', { name: 'Consultar Pedido' }).click();
  await expect(page.getByRole('heading')).toContainText('Consultar Pedido');

  //Act - Executar a ação
  await page.getByTestId('search-order-id').fill('VLO-2HSZ7I'); 
  await page.getByTestId('search-order-button').click();

  //Assert - Verificar o resultado
  await expect(page.getByTestId('order-result-id')).toBeVisible();
  await expect(page.getByTestId('order-result-id')).toContainText('VLO-2HSZ7I');
  await expect(page.getByTestId('order-result-status')).toBeVisible();
  await expect(page.getByTestId('order-result-status')).toContainText('APROVADO');


});