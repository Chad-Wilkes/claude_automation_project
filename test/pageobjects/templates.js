import { $ } from '@wdio/globals'
import BasePage from './base.js'

class TemplatesPage extends BasePage {

    get pageTitle () {
        return $('span=Templates');
    }

    get caseDataTypesTab () {
        return $('[data-testid="tab-templates-caseData"]');
    }

    get caseTemplatesTab () {
        return $('[data-testid="tab-templates-caseTemplates"]');
    }
}

export default new TemplatesPage();
