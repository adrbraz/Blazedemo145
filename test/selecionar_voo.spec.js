
const { test, expect } = require('@playwright/test')


test('Selecionar voo', async ({page}) => {
    await page.goto('https://www.blazedemo.com') // abre o browser no site alvo
    await expect(page).toHaveURL('https://www.blazedemo.com')            // verifica se está na página raiz

    const departureCity = page.locator('select[name="fromPort"]');
    const destinationCity = page.locator('select[name="toPort"]');
    const findFlightsButton = page.locator('text="Find Flights"');
    await departureCity.selectOption('São Paolo')
    await destinationCity.selectOption('Dublin')
    await findFlightsButton.click()
    const trajeto = page.locator("div.container:nth-child(2) > h3:nth-child(1)")
    await expect(trajeto).toHaveText('Flights from São Paolo to Dublin:');




}) // final do teste