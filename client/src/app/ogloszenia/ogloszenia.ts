
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-ogloszenia',
  imports: [CommonModule],
  templateUrl: './ogloszenia.html',
  styleUrl: './ogloszenia.css',
})
export class Ogloszenia implements OnInit {
private readonly cdr = inject(ChangeDetectorRef);
kategoriaWybrana = 0; 
  ogloszenia: Array<{ id: number; tytul: string;tresc: string; telefon: string; kategoria: number }> = [];
  kategorie: Array<{ id: number; nazwa: string }> = [];

  ngOnInit() {
    this.kategorie_nazwy();
    this.loadOgloszenia(this.kategoriaWybrana);
  }

  setKategoria(value: number, checked: boolean) {
    if (checked) {
      if (this.kategoriaWybrana === value) return;
      this.kategoriaWybrana = value;
      this.loadOgloszenia(value);
      return;
    }

    if (this.kategoriaWybrana === value) {
      this.kategoriaWybrana = 0;
      this.ogloszenia = [];
      this.cdr.detectChanges();
    }
  }

  private loadOgloszenia(kategoriaId: number) {
    fetch(`http://localhost:3000/api/read_o/${kategoriaId}`)
      .then(res => res.json())
      .then(data => {
        this.ogloszenia = data;
        this.cdr.detectChanges();
      })
      .catch(err => {
        console.error('Failed to load ogloszenia', err);
      });
  }

  private kategorie_nazwy() {
    fetch('http://localhost:3000/api/read_k')
      .then(res => res.json())
      .then(data => {
        this.kategorie = data;
        this.cdr.detectChanges();
      })
      .catch(err => {
        console.error('Failed to load categories', err);
      });
  
}
}
