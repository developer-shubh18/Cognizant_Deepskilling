using NUnit.Framework;
using CalcLibrary;

namespace CalcLibrary.Tests
{
    // Exercise 1 (1. NUnit-Handson):
    // TestFixture, SetUp, TearDown, Test, TestCase, Assert.That

    [TestFixture]
    public class CalculatorTests
    {
        private SimpleCalculator _calculator;

        [SetUp]
        public void Setup()
        {
            // Runs before every test - fresh calculator instance each time
            _calculator = new SimpleCalculator();
        }

        [TearDown]
        public void TearDown()
        {
            // Runs after every test - cleanup
            _calculator = null;
        }

        [TestCase(2, 3, 5)]
        [TestCase(-2, 3, 1)]
        [TestCase(0, 0, 0)]
        [TestCase(2.5, 2.5, 5)]
        public void Addition_TwoNumbers_ReturnsSum(double a, double b, double expected)
        {
            double actual = _calculator.Addition(a, b);

            Assert.That(actual, Is.EqualTo(expected));
        }
    }
}
