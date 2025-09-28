class Student {
  constructor(name, matricNo) {
    this.name = name;
    this.matricNo = matricNo;
  }

  displayInfo() {
    console.log(`Name: ${this.name}, Matric No: ${this.matricNo}`);
  }
}

const student1 = new Student("David Oniovosa", "24/030");
student1.displayInfo();