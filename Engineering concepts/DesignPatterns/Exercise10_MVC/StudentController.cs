namespace EngineeringConcepts.DesignPatterns.Exercise10_MVC;

// ---------- Controller ----------
// Mediates between the Model (Student) and the View (StudentView).
public class StudentController
{
    private readonly Student _student;
    private readonly StudentView _view;

    public StudentController(Student student, StudentView view)
    {
        _student = student;
        _view = view;
    }

    public void SetStudentName(string name) => _student.Name = name;
    public void SetStudentId(string id) => _student.Id = id;
    public void SetStudentGrade(string grade) => _student.Grade = grade;

    public string GetStudentName() => _student.Name;

    public void UpdateView() => _view.DisplayStudentDetails(_student);
}
