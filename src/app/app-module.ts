import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { CommonModule } from '@angular/common'; 

import { App } from './app';
import { Directives } from './components/directives/directives';
import { Button } from './components/button/button';

@NgModule({
  declarations: [App, Directives, Button],
  imports: [
    BrowserModule,
    CommonModule 
  ],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(withEventReplay())],
  bootstrap: [App],
})
export class AppModule {}