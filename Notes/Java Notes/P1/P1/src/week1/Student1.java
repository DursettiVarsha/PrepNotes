package week1;

public class Student1 {

	int id;
	String name;
	
	void insertRecord(int a, String b) {
		id = a;
		name = b;
	}
	
	void displayInfo() {
		System.out.println(id);
		System.out.println(name);
	}
	
}
