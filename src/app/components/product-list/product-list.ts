import { Component } from '@angular/core';
import * as data from './product_data.json';
import { Charonly } from '../../custom-directives/charonly';
import { AlphaNumeric } from '../../custom-directives/alpha-numeric';
import { DisableCopyPaste } from '../../custom-directives/disable-copy-paste';
import { ZoomIn } from '../../custom-directives/zoomin';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-product-list',
  imports: [Charonly,AlphaNumeric,
    DisableCopyPaste,
    ZoomIn, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
 productArr = (data as any).default;  // inside the class
}
