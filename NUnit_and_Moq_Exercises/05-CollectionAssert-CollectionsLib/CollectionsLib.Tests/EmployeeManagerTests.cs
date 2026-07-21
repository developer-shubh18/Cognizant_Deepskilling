using System.Linq;
using NUnit.Framework;
using CollectionsLib;

namespace CollectionsLib.Tests
{
    // Exercise 5 (5. NUnit-Handson): CollectionAssert, classic & constraint model.

    [TestFixture]
    public class EmployeeManagerTests
    {
        private EmployeeManager _employeeManager;

        [SetUp]
        public void Setup()
        {
            _employeeManager = new EmployeeManager();
        }

        // Scenario 1: no null values in the collection - classic model
        [Test]
        public void GetEmployees_ClassicModel_ContainsNoNulls()
        {
            var employees = _employeeManager.GetEmployees();

            CollectionAssert.DoesNotContain(employees, null);
        }

        // Scenario 1: no null values in the collection - constraint model
        [Test]
        public void GetEmployees_ConstraintModel_ContainsNoNulls()
        {
            var employees = _employeeManager.GetEmployees();

            Assert.That(employees, Has.No.Null);
        }

        // Scenario 2: employee with id 100 exists - classic model
        [Test]
        public void GetEmployees_ClassicModel_ContainsEmployeeWithId100()
        {
            var employees = _employeeManager.GetEmployees();

            bool exists = employees.Any(e => e.EmpId == 100);

            CollectionAssert.Contains(employees.Select(e => e.EmpId).ToList(), 100);
            Assert.That(exists, Is.True);
        }

        // Scenario 2: employee with id 100 exists - constraint model
        [Test]
        public void GetEmployees_ConstraintModel_ContainsEmployeeWithId100()
        {
            var employees = _employeeManager.GetEmployees();

            Assert.That(employees.Select(e => e.EmpId), Has.Member(100));
        }

        // Scenario 3: GetEmployees returns only unique employees (by EmpId) - classic model
        [Test]
        public void GetEmployees_ClassicModel_ReturnsOnlyUniqueEmployees()
        {
            var employees = _employeeManager.GetEmployees();

            CollectionAssert.AllItemsAreUnique(employees);
        }

        // Scenario 3: GetEmployees returns only unique employees (by EmpId) - constraint model
        [Test]
        public void GetEmployees_ConstraintModel_ReturnsOnlyUniqueEmployees()
        {
            var employees = _employeeManager.GetEmployees();

            Assert.That(employees, Is.Unique);
        }

        // Scenario 4: GetEmployees() and GetEmployeesWhoJoinedInPreviousYears() return
        // the same set of employees, since every seed employee joined in a previous year.
        [Test]
        public void GetEmployees_ClassicModel_MatchesEmployeesWhoJoinedInPreviousYears()
        {
            var allEmployees = _employeeManager.GetEmployees();
            var previousYearEmployees = _employeeManager.GetEmployeesWhoJoinedInPreviousYears();

            CollectionAssert.AreEquivalent(allEmployees, previousYearEmployees);
        }

        [Test]
        public void GetEmployees_ConstraintModel_MatchesEmployeesWhoJoinedInPreviousYears()
        {
            var allEmployees = _employeeManager.GetEmployees();
            var previousYearEmployees = _employeeManager.GetEmployeesWhoJoinedInPreviousYears();

            Assert.That(allEmployees, Is.EquivalentTo(previousYearEmployees));
        }
    }
}
