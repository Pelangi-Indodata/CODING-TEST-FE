const { manipulateStudentRecord } = require('./index'); // Pastikan path ini benar

describe('manipulateStudentRecord', () => {
  let obj;

  beforeEach(() => {
    // Inisialisasi objek sebelum setiap test
    obj = {
      name: 'John',
      age: '25',
      city: 'New York'
    };
  });

  test('should delete an existing property', () => {
    const result = manipulateStudentRecord(obj, 'delete', 'age');
    expect(result).not.toHaveProperty('age');
    expect(result).toHaveProperty('name', 'John');
    expect(result).toHaveProperty('city', 'New York');
  });

  test('should not delete a non-existing property and return the same object', () => {
    const result = manipulateStudentRecord(obj, 'delete', 'height');
    expect(result).toEqual(obj); // Tidak ada yang berubah
  });

  test('should edit an existing property', () => {
    const result = manipulateStudentRecord(obj, 'edit', 'age', '30');
    expect(result).toHaveProperty('age', '30');
    expect(result).toHaveProperty('name', 'John');
    expect(result).toHaveProperty('city', 'New York');
  });

  test('should not edit a non-existing property and return the same object', () => {
    const result = manipulateStudentRecord(obj, 'edit', 'height', '180cm');
    expect(result).toEqual(obj); // Tidak ada yang berubah
  });

  test('should return a new object and not mutate the original object', () => {
    const originalObj = { ...obj };
    manipulateStudentRecord(obj, 'edit', 'age', '30');
    expect(obj).toEqual(originalObj); // Memastikan objek asli tidak berubah
  });
});
