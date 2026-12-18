import { $, browser } from '@wdio/globals'
import BasePage from './base.js';

class LoginPage extends BasePage {

    get inputUsername () {
        return $('[name="username"]');
    }

    get inputPassword () {
        return $('[name="password"]');
    }

    get btnSubmit () {
        return $('[data-testid="login-submit"]');
    }

    get dashboardExpect () {
        return $('[data-testid="vert-nav-dashboard"]');
    }

    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();

        // If the dashboard has not loaded in time, refresh the page once
        if (!(await this.dashboardExpect.waitForExist().catch(() => false))) {
            await browser.refresh();
        }
    }

    homePage () {
        return super.loginPage();
    }
}

export default new LoginPage();
