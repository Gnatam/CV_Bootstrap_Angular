import { Component } from '@angular/core';
import { DarkZone } from "../dark-zone/dark-zone";
import { LightSection } from "../light-section/light-section";

@Component({
  selector: 'main-content',
  imports: [DarkZone, LightSection],
  templateUrl: './main-content.html',
  styleUrl: './main-content.scss',
})
export class MainContent {

}
