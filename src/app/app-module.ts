import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HttpClientModule } from '@angular/common/http';
import { CharacterListComponent } from './components/character-list/character-list';
import { CharacterDetailComponent } from './components/character-detail/character-detail';
import { ErrorMessage } from './shared/error-message/error-message';

@NgModule({
  declarations: [App, ErrorMessage],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, CharacterDetailComponent, CharacterListComponent],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}