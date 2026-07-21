using System.Collections.Generic;
using Moq;
using NUnit.Framework;
using MagicFilesLib;

namespace MagicFilesLib.Tests
{
    // Exercise 11 (1. Moq-Handson, Task 2): Mock the file system by mocking
    // IDirectoryExplorer with hard coded file names.

    [TestFixture]
    public class DirectoryExplorerTests
    {
        private readonly string _file1 = "file.txt";
        private readonly string _file2 = "file2.txt";

        private Mock<IDirectoryExplorer> _mockDirectoryExplorer;

        [SetUp]
        public void Setup()
        {
            _mockDirectoryExplorer = new Mock<IDirectoryExplorer>();

            _mockDirectoryExplorer
                .Setup(explorer => explorer.GetFiles(It.IsAny<string>()))
                .Returns(new List<string> { _file1, _file2 });
        }

        [Test]
        public void GetFiles_MockedPath_ReturnsNonNullCollection()
        {
            var files = _mockDirectoryExplorer.Object.GetFiles(@"C:\SomePath");

            Assert.That(files, Is.Not.Null);
        }

        [Test]
        public void GetFiles_MockedPath_ReturnsCollectionOfCountTwo()
        {
            var files = _mockDirectoryExplorer.Object.GetFiles(@"C:\SomePath");

            Assert.That(files.Count, Is.EqualTo(2));
        }

        [Test]
        public void GetFiles_MockedPath_ContainsFile1()
        {
            var files = _mockDirectoryExplorer.Object.GetFiles(@"C:\SomePath");

            Assert.That(files, Does.Contain(_file1));
        }
    }
}
