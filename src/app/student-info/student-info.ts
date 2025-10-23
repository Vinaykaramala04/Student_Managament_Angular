import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-info',
  templateUrl: './student-info.html',
  styleUrls: ['./student-info.css'],
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true
})
export class StudentInfoComponent implements OnInit {
  
  st: Student[] = [];
  filteredStudents: Student[] = [];
  studentForm: FormGroup;
  nextId = 6;
  selectedPerformance = 'All';

  constructor(private fb: FormBuilder) {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      roll: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
      subject: ['', Validators.required],
      marks: ['', [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  ngOnInit() {
    this.st = [
      this.add_stud(1, 'vinay', '0070', 'Math', 96),
      this.add_stud(2, 'kiran', '0071', 'Science', 85),
      this.add_stud(3, 'Ram', '0072', 'Programming', 78),
      this.add_stud(4, 'Ravi', '0073', 'English', 65),
      this.add_stud(5, 'Raju', '0074', 'History', 45)
    ];
    this.filteredStudents = this.st;
  }

  add_stud(id: number, name: string, roll: string, subject: string, marks: number): Student {
    return {
      id,
      name,
      roll,
      subject,
      marks,
      grade: this.calculateGrade(marks),
      average: marks,
      performance: this.getPerformance(marks)
    };
  }

  calculateGrade(marks: number): string {
    if (marks >= 90) return 'A';
    if (marks >= 80) return 'B';
    if (marks >= 70) return 'C';
    return 'D';
  }

  getPerformance(marks: number): string {
    if (marks >= 90) return 'Excellent';
    if (marks >= 80) return 'Good';
    if (marks >= 70) return 'Average';
    return 'Fail';
  }

  getPerformanceColor(marks: number): string {
    if (marks >= 90) return 'green';
    if (marks >= 80) return 'blue';
    if (marks >= 70) return 'orange';
    return 'red';
  }

  onSubmit() {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;
      const newStudent = this.add_stud(
        this.nextId++,
        formValue.name,
        formValue.roll,
        formValue.subject,
        formValue.marks
      );
      this.st.push(newStudent);
      this.filterStudents();
      this.studentForm.reset();
    }
  }

  filterStudents() {
    if (this.selectedPerformance === 'All') {
      this.filteredStudents = this.st;
    } else {
      this.filteredStudents = this.st.filter(student => 
        student.performance === this.selectedPerformance
      );
    }
  }

  onPerformanceChange(performance: string) {
    this.selectedPerformance = performance;
    this.filterStudents();
  }

  deleteStudent(id: number) {
    this.st = this.st.filter(student => student.id !== id);
    this.filterStudents();
  }
}