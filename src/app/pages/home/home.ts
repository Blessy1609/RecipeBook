import { Component } from '@angular/core';
import { Carousal } from "../../component/carousal/carousal";
import { Card } from "../../component/card/card";

@Component({
  selector: 'app-home',
  imports: [Carousal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
