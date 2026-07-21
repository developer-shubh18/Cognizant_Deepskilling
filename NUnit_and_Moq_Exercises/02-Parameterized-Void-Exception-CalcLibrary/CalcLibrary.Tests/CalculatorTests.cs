using System;
using NUnit.Framework;
using CalcLibrary;

namespace CalcLibrary.Tests
{
    // Exercise 2 (2. NUnit-Handson):
    // Parameterized tests, testing methods that return a value,
    // testing void methods, testing methods that throw an exception.

    [TestFixture]
    public class CalculatorTests
    {
        private SimpleCalculator _calculator;

        [SetUp]
        public void Setup()
        {
            _calculator = new SimpleCalculator();
        }

        [TearDown]
        public void TearDown()
        {
            _calculator = null;
        }

        [TestCase(5, 3, 2)]
        [TestCase(3, 5, -2)]
        [TestCase(0, 0, 0)]
        [TestCase(2.5, 0.5, 2)]
        public void Subtraction_TwoNumbers_ReturnsDifference(double a, double b, double expected)
        {
            double actual = _calculator.Subtraction(a, b);

            Assert.That(actual, Is.EqualTo(expected));
        }

        [TestCase(2, 3, 6)]
        [TestCase(-2, 3, -6)]
        [TestCase(0, 5, 0)]
        [TestCase(2.5, 2, 5)]
        public void Multiplication_TwoNumbers_ReturnsProduct(double a, double b, double expected)
        {
            double actual = _calculator.Multiplication(a, b);

            Assert.That(actual, Is.EqualTo(expected));
        }

        [TestCase(6, 3, 2)]
        [TestCase(9, 3, 3)]
        [TestCase(5, 2, 2.5)]
        public void Division_TwoNumbers_ReturnsQuotient(double a, double b, double expected)
        {
            double actual = _calculator.Division(a, b);

            Assert.That(actual, Is.EqualTo(expected));
        }

        [Test]
        public void Division_ByZero_FailsWithMessage()
        {
            try
            {
                _calculator.Division(10, 0);
                Assert.Fail("Division by zero");
            }
            catch (ArgumentException)
            {
                // Expected: dividing by zero throws ArgumentException from SimpleCalculator.
                Assert.Pass();
            }
        }

        [Test]
        public void TestAddAndClear()
        {
            double expected = _calculator.Addition(4, 6);

            Assert.That(_calculator.GetResult, Is.EqualTo(expected));

            _calculator.AllClear();

            Assert.That(_calculator.GetResult, Is.EqualTo(0));
        }
    }
}
