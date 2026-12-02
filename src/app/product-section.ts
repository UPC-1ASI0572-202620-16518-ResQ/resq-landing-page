import { LanguageService } from './language';
import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RESQ_LINKS } from './resq.config';
import { videoDestination } from './video';
@Component({
  selector: 'resq-product',
  templateUrl: './product-section.html',
  styleUrl: './product-section.scss',
})
export class ProductSection {
  language = inject(LanguageService);
  tr(value: string) {
    return this.language.text(value);
  }

  private readonly embedUrl = videoDestination(RESQ_LINKS.aboutProductVideo).embed;
  readonly videoSource = this.embedUrl
    ? inject(DomSanitizer).bypassSecurityTrustResourceUrl(this.embedUrl)
    : null;
}
