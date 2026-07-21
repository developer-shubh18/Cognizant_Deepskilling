using NUnit.Framework;
using LeapYearCalculatorLib;

namespace LeapYearCalculatorLib.Tests
{
    // Exercise 7 (7. NUnit-Handson): Parameterized test cases for leap year logic.

    [TestFixture]
    public class LeapYearCalculatorTests
    {
        private LeapYearCalculator _calculator;

        [SetUp]
        public void Setup()
        {
            _calculator = new LeapYearCalculator();
        }

        [TestCase(2000, 1)]   // divisible by 400 -> leap
        [TestCase(2024, 1)]   // divisible by 4, not by 100 -> leap
        [TestCase(1996, 1)]
        public void IsLeapYear_LeapYear_Returns1(int year, int expected)
        {
            int actual = _calculator.IsLeapYear(year);

            Assert.That(actual, Is.EqualTo(expected));
        }

        [TestCase(1900, 0)]   // divisible by 100 but not 400 -> not leap
        [TestCase(2023, 0)]
        [TestCase(1999, 0)]
        public void IsLeapYear_NotLeapYear_Returns0(int year, int expected)
        {
            int actual = _calculator.IsLeapYear(year);

            Assert.That(actual, Is.EqualTo(expected));
        }

        [TestCase(1752, -1)]  // below valid range
        [TestCase(10000, -1)] // above valid range
        [TestCase(0, -1)]
        public void IsLeapYear_YearOutsideValidRange_ReturnsMinusOne(int year, int expected)
        {
            int actual = _calculator.IsLeapYear(year);

            Assert.That(actual, Is.EqualTo(expected));
        }
    }
}
