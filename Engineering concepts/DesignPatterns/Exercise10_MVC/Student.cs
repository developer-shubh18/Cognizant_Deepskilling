namespace EngineeringConcepts.DesignPatterns.Exercise10_MVC;

/*
 * MVC (Model-View-Controller) Pattern
 * -------------------------------------
 * Separates an application into three concerns:
 *   Model      - the data and business state (Student)
 *   View       - how data is presented to the user (StudentView)
 *   Controller - mediates between Model and View, handling input and
 *                updating the Model / triggering the View (StudentController)
 * This separation lets each piece change independently (e.g. swap the
 * console view for a web view without touching the Model).
 */

// ---------- Model ----------
public class Student
{
    public string Name { get; set; } = string.Empty;
    public string Id { get; set; } = string.Empty;
    public string Grade { get; set; } = string.Empty;
}
