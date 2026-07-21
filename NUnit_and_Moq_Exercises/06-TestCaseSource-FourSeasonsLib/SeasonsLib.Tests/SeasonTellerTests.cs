using System.Collections;
using System.Collections.Generic;
using NUnit.Framework;
using SeasonsLib;

namespace SeasonsLib.Tests
{
    // Exercise 6 (6. NUnit-Handson): TestCaseSource, straightforward and alternate approaches.

    [TestFixture]
    public class SeasonTellerTests
    {
        private SeasonTeller _seasonTeller;

        [OneTimeSetUp]
        public void OneTimeSetup()
        {
            _seasonTeller = new SeasonTeller();
        }

        // --- Straightforward approach: a static property/field of object[] ---
        private static readonly object[] SeasonCases =
        {
            new object[] { "February", "Spring" },
            new object[] { "March", "Spring" },
            new object[] { "April", "Summer" },
            new object[] { "May", "Summer" },
            new object[] { "June", "Summer" },
            new object[] { "July", "Monsoon" },
            new object[] { "August", "Monsoon" },
            new object[] { "September", "Monsoon" },
            new object[] { "October", "Autumn" },
            new object[] { "November", "Autumn" },
            new object[] { "December", "Winter" },
            new object[] { "January", "Winter" },
        };

        [TestCaseSource(nameof(SeasonCases))]
        public void DisplaySeasonBy_GivenMonth_ReturnsExpectedSeason(string month, string expectedSeason)
        {
            string actual = _seasonTeller.DisplaySeasonBy(month);

            Assert.That(actual, Is.EqualTo(expectedSeason));
        }

        // --- Alternate approach: an IEnumerable<TestCaseData> method with .Returns() ---
        private static IEnumerable SeasonTestCaseData()
        {
            yield return new TestCaseData("February").Returns("Spring");
            yield return new TestCaseData("March").Returns("Spring");
            yield return new TestCaseData("April").Returns("Summer");
            yield return new TestCaseData("May").Returns("Summer");
            yield return new TestCaseData("June").Returns("Summer");
            yield return new TestCaseData("July").Returns("Monsoon");
            yield return new TestCaseData("August").Returns("Monsoon");
            yield return new TestCaseData("September").Returns("Monsoon");
            yield return new TestCaseData("October").Returns("Autumn");
            yield return new TestCaseData("November").Returns("Autumn");
            yield return new TestCaseData("December").Returns("Winter");
            yield return new TestCaseData("January").Returns("Winter");
            yield return new TestCaseData("Someday").Returns("Invalid Season");
        }

        [TestCaseSource(nameof(SeasonTestCaseData))]
        public string DisplaySeasonBy_GivenMonth_ReturnsValueViaTestCaseData(string month)
        {
            return _seasonTeller.DisplaySeasonBy(month);
        }
    }
}
