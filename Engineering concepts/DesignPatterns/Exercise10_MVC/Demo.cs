namespace EngineeringConcepts.DesignPatterns.Exercise10_MVC;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 10: MVC Pattern ==");

        var student = new Student { Id = "S1001", Name = "Priya Sharma", Grade = "A" };
        var view = new StudentView();
        var controller = new StudentController(student, view);

        Console.WriteLine("Initial state:");
        controller.UpdateView();

        controller.SetStudentGrade("A+");
        Console.WriteLine("\nAfter updating grade via controller:");
        controller.UpdateView();

        Console.WriteLine();
    }
}
