import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import SideNav from '../pageobjects/sideNav.js'
import ClientsPage from '../pageobjects/clients.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

const CLIENT_NAME = 'Acme Corp'
const CLIENT_PARTIAL = 'acme'
const NO_MATCH_TEXT = 'zzqx-no-match-9999'
const SPECIAL_HTML = '<b>test</b>'
const SPECIAL_SYMBOLS = '@#$%&'

describe('Clients / 3rd Parties search', () => {
    it('should login with valid credentials and open the Clients page', async () => {
        await browser.maximizeWindow()
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await SideNav.clickClientsLink()
        await expect(ClientsPage.searchInput).toBeExisting()
    })

    it('MTQA-6720 should show the page title, buttons and table column headers', async () => {
        await expect(ClientsPage.pageTitle).toBeExisting()
        await expect(ClientsPage.searchInput).toBeExisting()
        await expect(ClientsPage.createButton).toBeExisting()
        await expect(ClientsPage.importButton).toBeExisting()
        await expect(ClientsPage.adminActionsButton).toBeExisting()
        await expect(ClientsPage.headerCell('Name')).toBeExisting()
        await expect(ClientsPage.headerCell('Address')).toBeExisting()
        await expect(ClientsPage.headerCell('Active Case Count')).toBeExisting()
    })

    it('MTQA-6721 should return a matching client when searching by full name', async () => {
        await ClientsPage.searchFor(CLIENT_NAME)
        await expect(ClientsPage.firstClientRow).toHaveText(
            expect.stringContaining(CLIENT_NAME))
        const rows = await ClientsPage.tableRows
        // Row 0 is the header row, so start at 1
        for (let i = 1; i < rows.length; i++) {
            await expect(rows[i]).toHaveText(
                expect.stringContaining(CLIENT_NAME))
        }
        await ClientsPage.clearSearch()
    })

    it('MTQA-6722 should return the client for a partial, lowercase search', async () => {
        await ClientsPage.searchFor(CLIENT_PARTIAL)
        await expect(ClientsPage.clientRow(CLIENT_NAME)).toBeExisting()
        await ClientsPage.clearSearch()
    })

    it('MTQA-6723 should show no client rows when nothing matches the search', async () => {
        await ClientsPage.searchFor(NO_MATCH_TEXT)
        await expect(ClientsPage.firstClientRow).not.toBeExisting()
        await expect(ClientsPage.errorExpect).not.toBeExisting()
        await ClientsPage.clearSearch()
    })

    it('MTQA-6724 should restore the full list when the search is cleared', async () => {
        await expect(ClientsPage.firstClientRow).toBeExisting()
        const rowsBefore = (await ClientsPage.tableRows).length
        await ClientsPage.searchFor(CLIENT_NAME)
        await expect(ClientsPage.firstClientRow).toHaveText(
            expect.stringContaining(CLIENT_NAME))
        const filteredRows = await ClientsPage.tableRows
        // Row 0 is the header row, so start at 1
        for (let i = 1; i < filteredRows.length; i++) {
            await expect(filteredRows[i]).toHaveText(
                expect.stringContaining(CLIENT_NAME))
        }
        await ClientsPage.clearSearch()
        await expect(ClientsPage.tableRows).toBeElementsArrayOfSize(rowsBefore)
    })

    it('MTQA-6737 should handle special characters in the search safely', async () => {
        await expect(ClientsPage.firstClientRow).toBeExisting()
        const rowsBefore = (await ClientsPage.tableRows).length
        await ClientsPage.searchFor(SPECIAL_HTML)
        await expect(ClientsPage.errorExpect).not.toBeExisting()
        await expect(ClientsPage.boldMarkupExpect).not.toBeExisting()
        await ClientsPage.clearSearch()
        await ClientsPage.searchFor(SPECIAL_SYMBOLS)
        await expect(ClientsPage.errorExpect).not.toBeExisting()
        await ClientsPage.clearSearch()
        await expect(ClientsPage.tableRows).toBeElementsArrayOfSize(rowsBefore)
        await expect(ClientsPage.searchInput).toHaveValue('')
    })

    it('MTQA-6738 should open and close the information help text', async () => {
        await expect(ClientsPage.firstClientRow).toBeExisting()
        const rowsBefore = (await ClientsPage.tableRows).length
        await ClientsPage.clickInformationButton()
        await expect(ClientsPage.informationTextExpect).toBeDisplayed()
        await expect(ClientsPage.informationTextExpect).toHaveText(
            expect.stringContaining('Search clients and 3rd parties by name.'))
        await browser.keys('Escape')
        await expect(ClientsPage.informationTextExpect).not.toBeExisting()
        await expect(ClientsPage.tableRows).toBeElementsArrayOfSize(rowsBefore)
    })
})
