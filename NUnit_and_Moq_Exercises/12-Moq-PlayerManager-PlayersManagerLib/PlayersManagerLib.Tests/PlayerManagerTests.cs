using System;
using Moq;
using NUnit.Framework;
using PlayersManagerLib;

namespace PlayersManagerLib.Tests
{
    // Exercise 12 (1. Moq-Handson, Task 3): Mock database access via
    // IPlayerMapper so player registration can be unit tested.

    [TestFixture]
    public class PlayerManagerTests
    {
        private Mock<IPlayerMapper> _mockPlayerMapper;

        [SetUp]
        public void Setup()
        {
            _mockPlayerMapper = new Mock<IPlayerMapper>();
        }

        [Test]
        public void RegisterNewPlayer_NameDoesNotExist_ReturnsPlayerWithExpectedAttributes()
        {
            // Make sure IsPlayerNameExistsInDb returns false, so registration proceeds.
            _mockPlayerMapper.Setup(mapper => mapper.IsPlayerNameExistsInDb(It.IsAny<string>())).Returns(false);

            Player player = Player.RegisterNewPlayer("Virat", _mockPlayerMapper.Object);

            Assert.That(player.Name, Is.EqualTo("Virat"));
            Assert.That(player.Age, Is.EqualTo(23));
            Assert.That(player.Country, Is.EqualTo("India"));
            Assert.That(player.NoOfMatches, Is.EqualTo(30));
        }

        [Test]
        public void RegisterNewPlayer_NameDoesNotExist_AddsPlayerToDb()
        {
            _mockPlayerMapper.Setup(mapper => mapper.IsPlayerNameExistsInDb(It.IsAny<string>())).Returns(false);

            Player.RegisterNewPlayer("Rohit", _mockPlayerMapper.Object);

            _mockPlayerMapper.Verify(mapper => mapper.AddNewPlayerIntoDb("Rohit"), Times.Once);
        }

        [Test]
        public void RegisterNewPlayer_NameAlreadyExists_ThrowsArgumentException()
        {
            _mockPlayerMapper.Setup(mapper => mapper.IsPlayerNameExistsInDb(It.IsAny<string>())).Returns(true);

            Assert.That(
                () => Player.RegisterNewPlayer("Rohit", _mockPlayerMapper.Object),
                Throws.TypeOf<ArgumentException>());
        }

        [TestCase(null)]
        [TestCase("")]
        [TestCase("   ")]
        public void RegisterNewPlayer_EmptyOrWhitespaceName_ThrowsArgumentException(string name)
        {
            Assert.That(
                () => Player.RegisterNewPlayer(name, _mockPlayerMapper.Object),
                Throws.TypeOf<ArgumentException>());
        }
    }
}
