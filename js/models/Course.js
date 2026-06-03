export class Course {
    constructor(id, name, instructor, credit) {
        if (!id || !name) throw new Error('Eksik bilgi: ID veya Ders Adı.');
        if (credit < 0) throw new Error('Kredi negatif olamaz.');
        this.id = id;
        this.name = name;
        this.instructor = instructor;
        this.credit = credit;
    }
}
