import { Component, NgModule } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { PageService } from './services/page.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'app';
  public options = {
    timeout: 4000,
    pauseOnHover: true,
    clickToClose: true
  };

  constructor(private translate: TranslateService, private page: PageService) {
    this.configureTranslate();
  }

  private configureTranslate() {
    this.translate.setDefaultLang('fa');
    this.page.changeLang('fa');
  }
}
