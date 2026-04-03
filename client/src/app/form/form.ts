import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-form',
  imports: [FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})

export class Form implements OnInit {
private readonly cdr = inject(ChangeDetectorRef);
 selectedUserId = 1;
 selectedCategoryId = 1;
 dodano = '';
 ngOnInit() {
    this.kategorie_nazwy();
    this.uzytkownicy_dane();
  }
  kategorie: Array<{ id: number; nazwa: string }> = [];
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
  uzytkownicy: Array<{ id: number; imie: string; nazwisko: string; telefon: string; email: string   }> = [];
  private uzytkownicy_dane() {
    fetch('http://localhost:3000/api/read_u')
      .then(res => res.json())
      .then(data => {
        this.uzytkownicy = data;
        this.cdr.detectChanges();
      })
      .catch(err => {
        console.error('Failed to load categories', err);
      });
 
}
dane = {};
  dodaj(formularz: any){

    const dane = {
      id: this.selectedUserId,
      kategoria: this.selectedCategoryId,
      tytul: formularz.value.tytul,
      tresc: formularz.value.tresc,
    };
    this.dane = dane;

    fetch('http://localhost:3000/api/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dane),
    })
      .then(res => res.json())
      .then(data => {
        console.log('Dodano ogloszenie', data);
        this.dodano = 'Dane DODANO';
        this.cdr.detectChanges();
      })
      .catch(err => {
        console.error('Failed to create ogloszenie', err);
        this.dodano = '';
        this.cdr.detectChanges();
      });

}


}

