
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista.html',
  styleUrls: ['./lista.css'],
})


export class Lista implements OnInit {
private readonly cdr = inject(ChangeDetectorRef);

  kategorie: Array<{ id: number; nazwa: string }> = [];

  ngOnInit() {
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
