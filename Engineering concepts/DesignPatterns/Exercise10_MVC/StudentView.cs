namespace EngineeringConcepts.DesignPatterns.Exercise10_MVC;

// ---------- View ----------
public class StudentView
{
    public void DisplayStudentDetails(Student student)
    {
        Console.WriteLine("  ---- Student Record ----");
        Console.WriteLine($"  Id:    {student.Id}");
        Console.WriteLine($"  Name:  {student.Name}");
        Console.WriteLine($"  Grade: {student.Grade}");
        Console.WriteLine("  -------------------------");
    }
}
