import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Auto } from '../../interfaces/auto';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-search-bar',
  imports: [CurrencyPipe],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']  // corrige styleUrl → styleUrls
})
export class SearchBar implements OnInit {

  @Input() autos: Auto[] = [];
  @Output() onSelectAuto = new EventEmitter<Auto>();

  selectedAutos: Auto[] = [];
  sortDirection: 'asc' | 'desc' = 'asc';

  ngOnInit() {
    // Afficher toutes les voitures au démarrage
    this.selectedAutos = this.autos;
  }

  // Filtrer par marque
  selectAutoList(brand: string) {
    if (!brand) {
      // input vide → afficher toutes
      this.selectedAutos = this.autos;
      return;
    }

    this.selectedAutos = this.autos.filter(auto =>
      auto.brand.toLowerCase().startsWith(brand.toLowerCase())
    );

    console.table(this.selectedAutos);
  }

  // Émettre l'auto sélectionnée pour afficher détails
  ShowDetails(auto: Auto) {
    this.onSelectAuto.emit(auto);
  }

  // Tri par prix ou puissance
  sortBy(criteria: 'price' | 'power') {
    this.selectedAutos = [...this.selectedAutos].sort((a, b) => {
      const result = a[criteria] - b[criteria];
      return this.sortDirection === 'asc' ? result : -result;
    });

    // Alterner asc / desc
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  }
}
