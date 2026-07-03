import cyberpunk2077 from "../assets/images/games/Cyberpunk_2077.png";
import eaSportsFC26 from "../assets/images/games/EA_Sports_FC_26.png";
import marioKart8Deluxe from "../assets/images/games/Mario_Kart_8_Deluxe.png";
import haloInfinite from "../assets/images/games/Halo_Infinite.png";
import theWitcher3 from "../assets/images/games/The_Witcher_3.png";
import minecraft from "../assets/images/games/Minecraft.png";
import callOfDuty from "../assets/images/games/Call_of_Duty.png";
import theLegendOfZelda from "../assets/images/games/The_Legend_of_Zelda.png";
import forzaHorizon5 from "../assets/images/games/Forza_Horizon_5.png";
import godOfWarRagnarok from "../assets/images/games/God_of_War_Ragnarök.png";
import eldenRing from "../assets/images/games/Elden_Ring.png";
import fortnite from "../assets/images/games/Fortnite.png";
import animalCrossing from "../assets/images/games/Animal_Crossing.png";
import residentEvil4 from "../assets/images/games/Resident_Evil_4.png";
import stardewValley from "../assets/images/games/Stardew_Valley.png";
import rocketLeague from "../assets/images/games/Rocket_League.png";
import hades from "../assets/images/games/Hades.png";
import splatoon3 from "../assets/images/games/Splatoon_3.png";
import theSims4 from "../assets/images/games/The_Sims_4.png";
import granTurismo7 from "../assets/images/games/Gran_Turismo_7.png";
import apexLegends from "../assets/images/games/Apex_Legends.png";
import hollowKnight from "../assets/images/games/Hollow_Knight.png";
import superSmashBrosUltimate from "../assets/images/games/Super_Smash_Bros_Ultimate.png";
import streetFighter6 from "../assets/images/games/Street_Fighter_6.png";
import assassinsCreedMirage from "../assets/images/games/Assassin's_Creed_Mirage.png";
import nba2k26 from "../assets/images/games/NBA_2K26.png";
import maddenNFL26 from "../assets/images/games/Madden_NFL_26.png";
import mlbTheShow25 from "../assets/images/games/MLB_The_Show_25.png";
import topSpin2K25 from "../assets/images/games/TopSpin_2K25.png";
import tekken8 from "../assets/images/games/Tekken_8.png";
import seaOfThieves from "../assets/images/games/Sea_of_Thieves.png";
import microsoftFlightSimulator from "../assets/images/games/Microsoft_Flight_Simulator.png";
import farmingSimulator25 from "../assets/images/games/Farming_Simulator_25.png";
import trainSimWorld5 from "../assets/images/games/Train_Sim_World_5.png";
import tetrisEffect from "../assets/images/games/Tetris_Effect.png";

const games = [
    { id: 1, title: "Cyberpunk 2077", platform: "PC", genre: "RPG", mode: "Single Player", rating: 4.5, price: 49.99, image: cyberpunk2077 },
    { id: 2, title: "EA Sports FC 26", platform: "PlayStation", genre: "Sports", mode: "Multiplayer", rating: 4.7, price: 69.99, image: eaSportsFC26 },
    { id: 3, title: "Mario Kart 8 Deluxe", platform: "Nintendo Switch", genre: "Racing", mode: "Multiplayer", rating: 4.9, price: 59.99, image: marioKart8Deluxe },
    { id: 4, title: "Halo Infinite", platform: "Xbox", genre: "Shooter", mode: "Multiplayer", rating: 4.3, price: 39.99, image: haloInfinite },
    { id: 5, title: "The Witcher 3", platform: "PC", genre: "RPG", mode: "Single Player", rating: 5.0, price: 29.99, image: theWitcher3 },
    { id: 6, title: "Minecraft", platform: "PC", genre: "Sandbox", mode: "Multiplayer", rating: 4.8, price: 26.99, image: minecraft },
    { id: 7, title: "Call of Duty", platform: "PlayStation", genre: "Shooter", mode: "Multiplayer", rating: 4.4, price: 79.99, image: callOfDuty },
    { id: 8, title: "The Legend of Zelda", platform: "Nintendo Switch", genre: "Adventure", mode: "Single Player", rating: 5.0, price: 69.99, image: theLegendOfZelda },
    { id: 9, title: "Forza Horizon 5", platform: "Xbox", genre: "Racing", mode: "Multiplayer", rating: 4.8, price: 59.99, image: forzaHorizon5 },
    { id: 10, title: "God of War Ragnarök", platform: "PlayStation", genre: "Action", mode: "Single Player", rating: 4.9, price: 69.99, image: godOfWarRagnarok },
    { id: 11, title: "Elden Ring", platform: "PC", genre: "RPG", mode: "Multiplayer", rating: 4.9, price: 59.99, image: eldenRing },
    { id: 12, title: "Fortnite", platform: "PC", genre: "Battle Royale", mode: "Multiplayer", rating: 4.2, price: 0.00, image: fortnite },
    { id: 13, title: "Animal Crossing", platform: "Nintendo Switch", genre: "Simulation", mode: "Single Player", rating: 4.7, price: 59.99, image: animalCrossing },
    { id: 14, title: "Resident Evil 4", platform: "PlayStation", genre: "Horror", mode: "Single Player", rating: 4.6, price: 39.99, image: residentEvil4 },
    { id: 15, title: "Stardew Valley", platform: "PC", genre: "Simulation", mode: "Co-op", rating: 4.9, price: 14.99, image: stardewValley },
    { id: 16, title: "Rocket League", platform: "Xbox", genre: "Sports", mode: "Multiplayer", rating: 4.5, price: 0.00, image: rocketLeague },
    { id: 17, title: "Hades", platform: "PC", genre: "Action", mode: "Single Player", rating: 4.8, price: 24.99, image: hades },
    { id: 18, title: "Splatoon 3", platform: "Nintendo Switch", genre: "Shooter", mode: "Multiplayer", rating: 4.4, price: 59.99, image: splatoon3 },
    { id: 19, title: "The Sims 4", platform: "PC", genre: "Simulation", mode: "Single Player", rating: 4.3, price: 0.00, image: theSims4 },
    { id: 20, title: "Gran Turismo 7", platform: "PlayStation", genre: "Racing", mode: "Multiplayer", rating: 4.5, price: 69.99, image: granTurismo7 },
    { id: 21, title: "Apex Legends", platform: "Xbox", genre: "Battle Royale", mode: "Multiplayer", rating: 4.4, price: 0.00, image: apexLegends },
    { id: 22, title: "Hollow Knight", platform: "PC", genre: "Adventure", mode: "Single Player", rating: 4.8, price: 14.99, image: hollowKnight },
    { id: 23, title: "Super Smash Bros Ultimate", platform: "Nintendo Switch", genre: "Fighting", mode: "Multiplayer", rating: 4.9, price: 59.99, image: superSmashBrosUltimate },
    { id: 24, title: "Street Fighter 6", platform: "PlayStation", genre: "Fighting", mode: "Multiplayer", rating: 4.6, price: 49.99, image: streetFighter6 },
    { id: 25, title: "Assassin's Creed Mirage", platform: "Xbox", genre: "Adventure", mode: "Single Player", rating: 4.2, price: 49.99, image: assassinsCreedMirage },
    { id: 26, title: "NBA 2K26", platform: "PlayStation", genre: "Sports", mode: "Multiplayer", rating: 4.6, price: 69.99, image: nba2k26 },
    { id: 27, title: "Madden NFL 26", platform: "PlayStation", genre: "Sports", mode: "Multiplayer", rating: 4.5, price: 69.99, image: maddenNFL26 },
    { id: 28, title: "MLB The Show 25", platform: "PlayStation", genre: "Sports", mode: "Multiplayer", rating: 4.6, price: 59.99, image: mlbTheShow25 },
    { id: 29, title: "TopSpin 2K25", platform: "Xbox", genre: "Sports", mode: "Multiplayer", rating: 4.3, price: 49.99, image: topSpin2K25 },
    { id: 30, title: "Tekken 8", platform: "PC", genre: "Fighting", mode: "Multiplayer", rating: 4.8, price: 59.99, image: tekken8 },
    { id: 31, title: "Sea of Thieves", platform: "Xbox", genre: "Adventure", mode: "Co-op", rating: 4.6, price: 39.99, image: seaOfThieves },
    { id: 32, title: "Microsoft Flight Simulator", platform: "PC", genre: "Simulation", mode: "Single Player", rating: 4.9, price: 69.99, image: microsoftFlightSimulator },
    { id: 33, title: "Farming Simulator 25", platform: "PC", genre: "Simulation", mode: "Single Player", rating: 4.4, price: 49.99, image: farmingSimulator25 },
    { id: 34, title: "Train Sim World 5", platform: "PC", genre: "Simulation", mode: "Single Player", rating: 4.2, price: 39.99, image: trainSimWorld5 },
    { id: 35, title: "Tetris Effect", platform: "Nintendo Switch", genre: "Puzzle", mode: "Single Player", rating: 4.8, price: 29.99, image: tetrisEffect }
];

export default games;