import { expect, test } from '@grafana/plugin-e2e';

test('sets the dashboard time range to a whole day', async ({ gotoDashboardPage, readProvisionedDashboard, page }) => {
  const dashboard = await readProvisionedDashboard({ fileName: 'dashboard.json' });
  await gotoDashboardPage(dashboard);

  const panel = page.getByTestId('single-date-panel');
  await expect(panel.getByTestId('single-date-input')).not.toHaveValue('');

  await panel.getByRole('button', { name: 'Día anterior' }).click();

  await expect(page).toHaveURL(/from=\d+/);
  const url = new URL(page.url());
  const from = Number(url.searchParams.get('from'));
  const to = Number(url.searchParams.get('to'));
  expect(to - from).toBe(24 * 3600 * 1000 - 1);
});

test('disables "Día siguiente" on today', async ({ gotoDashboardPage, readProvisionedDashboard, page }) => {
  const dashboard = await readProvisionedDashboard({ fileName: 'dashboard.json' });
  await gotoDashboardPage(dashboard);

  await expect(page.getByTestId('single-date-panel').getByRole('button', { name: 'Día siguiente' })).toBeDisabled();
});
