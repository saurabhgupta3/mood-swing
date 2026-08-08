import { Component, OnInit, signal } from '@angular/core';
import { Suvichar } from '../../models/suvichar';
import { SuvicharService } from '../../services/suvichar';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-suvichar',
  imports: [FormsModule],
  templateUrl: './suvichar.html',
  styleUrl: './suvichar.css',
})
export class SuvicharComponent implements OnInit {

  suvichars = signal<Suvichar[]>([]);
  newSuvichar: Suvichar = {
    text: '',
    author: ''
  };
  editingId: number | null = null;

  constructor(private suvicharService: SuvicharService) {}

  ngOnInit(): void {
    this.getSuvichars();
  }

  getSuvichars(): void {
    this.suvicharService.getAllSuvichars().subscribe({
      next: (data) => {
        this.suvichars.set(data);
        console.log(data);
      },
      error: (error) => {
        console.error('error in fetching suvichars:', error);
      }
    });
  }
  updateSuvichar(): void {
    if (this.editingId === null) {
      return;
    }

    this.suvicharService.updateSuvichar(
      this.editingId,
      this.newSuvichar
    ).subscribe({
      next: (updatedSuvichar) => {

        this.suvichars.update(suvichars =>
          suvichars.map(suvichar =>
            suvichar.id === this.editingId
              ? updatedSuvichar
              : suvichar
          )
        );

        this.newSuvichar = {
          text: '',
          author: ''
        };

        this.editingId = null;
      },

      error: (error) => {
        console.error('Error updating suvichar:', error);
      }
    });
  }
  editSuvichar(suvichar: Suvichar): void {
    this.editingId = suvichar.id!;

    this.newSuvichar = {
      text: suvichar.text,
      author: suvichar.author
    };
  }
  addSuvichar(): void {
    this.suvicharService.createSuvichar(this.newSuvichar).subscribe({
      next: (data) => {
        this.suvichars.update(suvichars => [...suvichars, data]);

        this.newSuvichar = {
          text: '',
          author: ''
        };
      },
      error: (error) => {
        console.error('Error creating suvichar:', error);
      }
    });
  }
  deleteSuvichar(id: number): void {
    this.suvicharService.deleteSuvichar(id).subscribe({
      next: () => {
        this.suvichars.update(suvichars =>
          suvichars.filter(suvichar => suvichar.id !== id)
        );
      },
      error: (error) => {
        console.error('Error deleting suvichar:', error);
      }
    });
  }
}