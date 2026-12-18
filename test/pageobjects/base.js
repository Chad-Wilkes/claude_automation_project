import { browser } from '@wdio/globals'

export default class BasePage {
    loginPage () {
        return browser.url(`https://app.thecasework.com/`);
    }
}
