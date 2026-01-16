import React, { useState } from 'react';
import { Search, Plus, Trash2 } from 'lucide-react';

const PLAYER_DATA = [
  { name: "Nikola Jokic", darko: 6.81, actualSalary: 55.2 },
  { name: "Shai Gilgeous-Alexander", darko: 6.37, actualSalary: 38.3 },
  { name: "Giannis Antetokounmpo", darko: 6.12, actualSalary: 54.1 },
  { name: "Jayson Tatum", darko: 5.56, actualSalary: 54.1 },
  { name: "Luka Doncic", darko: 5.15, actualSalary: 46.0 },
  { name: "Kawhi Leonard", darko: 5.05, actualSalary: 50.0 },
  { name: "Anthony Edwards", darko: 4.69, actualSalary: 45.6 },
  { name: "Victor Wembanyama", darko: 4.66, actualSalary: 13.4 },
  { name: "Donovan Mitchell", darko: 4.47, actualSalary: 46.4 },
  { name: "Tyrese Haliburton", darko: 3.80, actualSalary: 45.6 },
  { name: "Evan Mobley", darko: 3.39, actualSalary: 46.4 },
  { name: "Jamal Murray", darko: 3.26, actualSalary: 46.4 },
  { name: "Stephen Curry", darko: 3.25, actualSalary: 59.6 },
  { name: "Rudy Gobert", darko: 3.16, actualSalary: 35.0 },
  { name: "Jarrett Allen", darko: 3.15, actualSalary: 20.0 },
  { name: "Aaron Gordon", darko: 3.02, actualSalary: 22.8 },
  { name: "James Harden", darko: 3.01, actualSalary: 39.2 },
  { name: "Anthony Davis", darko: 2.98, actualSalary: 54.1 },
  { name: "Chet Holmgren", darko: 2.96, actualSalary: 13.7 },
  { name: "Jimmy Butler", darko: 2.87, actualSalary: 54.1 },
  { name: "Jalen Brunson", darko: 2.85, actualSalary: 34.9 },
  { name: "OG Anunoby", darko: 2.83, actualSalary: 39.6 },
  { name: "Isaiah Hartenstein", darko: 2.82, actualSalary: 28.5 },
  { name: "Joel Embiid", darko: 2.81, actualSalary: 55.2 },
  { name: "Karl-Anthony Towns", darko: 2.71, actualSalary: 53.1 },
  { name: "Jaylen Brown", darko: 2.69, actualSalary: 53.1 },
  { name: "Kevin Durant", darko: 2.61, actualSalary: 54.7 },
  { name: "Ivica Zubac", darko: 2.57, actualSalary: 18.1 },
  { name: "Jakob Poeltl", darko: 2.39, actualSalary: 19.5 },
  { name: "Tari Eason", darko: 2.31, actualSalary: 5.7 },
  { name: "Alex Caruso", darko: 2.31, actualSalary: 18.1 },
  { name: "Jalen Williams", darko: 2.29, actualSalary: 6.6 },
  { name: "Bam Adebayo", darko: 2.21, actualSalary: 37.1 },
  { name: "Austin Reaves", darko: 2.18, actualSalary: 13.9 },
  { name: "Pascal Siakam", darko: 2.16, actualSalary: 45.6 },
  { name: "Jalen Suggs", darko: 2.12, actualSalary: 35.0 },
  { name: "Scottie Barnes", darko: 2.11, actualSalary: 38.7 },
  { name: "Alperen Sengun", darko: 2.11, actualSalary: 33.9 },
  { name: "Mitchell Robinson", darko: 2.03, actualSalary: 13.0 },
  { name: "Devin Booker", darko: 2.00, actualSalary: 53.1 },
  { name: "Jalen Johnson", darko: 1.94, actualSalary: 30.0 },
  { name: "Fred VanVleet", darko: 1.93, actualSalary: 25.0 },
  { name: "Steven Adams", darko: 1.93, actualSalary: 14.1 },
  { name: "Kyrie Irving", darko: 1.91, actualSalary: 36.6 },
  { name: "Derrick White", darko: 1.89, actualSalary: 28.1 },
  { name: "Draymond Green", darko: 1.83, actualSalary: 25.9 },
  { name: "Deni Avdija", darko: 1.82, actualSalary: 14.4 },
  { name: "LeBron James", darko: 1.81, actualSalary: 52.6 },
  { name: "Paul Reed", darko: 1.81, actualSalary: 5.3 },
  { name: "Aaron Wiggins", darko: 1.81, actualSalary: 10.1 },
  { name: "Brandon Clarke", darko: 1.78, actualSalary: 12.5 },
  { name: "Franz Wagner", darko: 1.73, actualSalary: 38.7 },
  { name: "Cade Cunningham", darko: 1.73, actualSalary: 46.4 },
  { name: "Payton Pritchard", darko: 1.67, actualSalary: 7.2 },
  { name: "Tyler Herro", darko: 1.59, actualSalary: 31.0 },
  { name: "Jonathan Isaac", darko: 1.56, actualSalary: 15.0 },
  { name: "Aaron Nesmith", darko: 1.52, actualSalary: 11.0 },
  { name: "Zion Williamson", darko: 1.52, actualSalary: 39.4 },
  { name: "Tyrese Maxey", darko: 1.52, actualSalary: 38.0 },
  { name: "Josh Minott", darko: 1.47, actualSalary: 2.4 },
  { name: "Jaden McDaniels", darko: 1.43, actualSalary: 24.4 },
  { name: "Amen Thompson", darko: 1.41, actualSalary: 9.7 },
  { name: "Darius Garland", darko: 1.39, actualSalary: 39.4 },
  { name: "Jaren Jackson Jr.", darko: 1.38, actualSalary: 35.0 },
  { name: "Kevin Porter Jr.", darko: 1.36, actualSalary: 5.1 },
  { name: "Jordan Walsh", darko: 1.35, actualSalary: 2.2 },
  { name: "Michael Porter Jr.", darko: 1.35, actualSalary: 38.3 },
  { name: "Robert Williams III", darko: 1.35, actualSalary: 13.3 },
  { name: "Dwight Powell", darko: 1.34, actualSalary: 4.0 },
  { name: "Ja Morant", darko: 1.33, actualSalary: 39.4 },
  { name: "Paul George", darko: 1.28, actualSalary: 51.7 },
  { name: "Collin Gillespie", darko: 1.25, actualSalary: 2.3 },
  { name: "Goga Bitadze", darko: 1.25, actualSalary: 8.3 },
  { name: "Jalen Duren", darko: 1.24, actualSalary: 6.5 },
  { name: "Kenrich Williams", darko: 1.23, actualSalary: 7.2 },
  { name: "Josh Okogie", darko: 1.12, actualSalary: 2.3 },
  { name: "Josh Hart", darko: 1.11, actualSalary: 19.5 },
  { name: "Ty Jerome", darko: 1.11, actualSalary: 8.8 },
  { name: "Trae Young", darko: 1.10, actualSalary: 46.0 },
  { name: "Myles Turner", darko: 1.08, actualSalary: 25.3 },
  { name: "Donte DiVincenzo", darko: 1.08, actualSalary: 12.0 },
  { name: "Reed Sheppard", darko: 1.04, actualSalary: 10.6 },
  { name: "Derrick Jones Jr.", darko: 1.04, actualSalary: 10.0 },
  { name: "Onyeka Okongwu", darko: 1.03, actualSalary: 15.0 },
  { name: "Julius Randle", darko: 1.00, actualSalary: 30.9 },
  { name: "Christian Braun", darko: 0.98, actualSalary: 4.9 },
  { name: "LaMelo Ball", darko: 0.96, actualSalary: 38.0 },
  { name: "Luke Kornet", darko: 0.96, actualSalary: 11.0 },
  { name: "Lauri Markkanen", darko: 0.95, actualSalary: 46.4 },
  { name: "Herbert Jones", darko: 0.93, actualSalary: 13.9 },
  { name: "Kristaps Porzingis", darko: 0.90, actualSalary: 30.7 },
  { name: "De'Aaron Fox", darko: 0.89, actualSalary: 37.1 },
  { name: "Damian Lillard", darko: 0.89, actualSalary: 14.1 },
  { name: "Jalen Smith", darko: 0.89, actualSalary: 9.0 },
  { name: "Day'Ron Sharpe", darko: 0.89, actualSalary: 6.3 },
  { name: "Luguentz Dort", darko: 0.89, actualSalary: 18.2 },
  { name: "Jarred Vanderbilt", darko: 0.88, actualSalary: 11.6 },
  { name: "Jaylon Tyson", darko: 0.87, actualSalary: 3.5 },
  { name: "Isaiah Joe", darko: 0.85, actualSalary: 12.4 },
  { name: "Cason Wallace", darko: 0.83, actualSalary: 5.8 },
  { name: "Dereck Lively II", darko: 0.82, actualSalary: 5.3 },
  { name: "Norman Powell", darko: 0.81, actualSalary: 20.5 },
  { name: "Josh Giddey", darko: 0.81, actualSalary: 25.0 },
  { name: "Scotty Pippen Jr.", darko: 0.81, actualSalary: 2.3 },
  { name: "Sandro Mamukelashvili", darko: 0.74, actualSalary: 2.5 },
  { name: "Moussa Diabate", darko: 0.73, actualSalary: 2.3 },
  { name: "Jordan McLaughlin", darko: 0.72, actualSalary: 2.3 },
  { name: "Toumani Camara", darko: 0.70, actualSalary: 2.2 },
  { name: "Immanuel Quickley", darko: 0.69, actualSalary: 32.5 },
  { name: "Grayson Allen", darko: 0.68, actualSalary: 16.9 },
  { name: "Mikal Bridges", darko: 0.67, actualSalary: 24.9 },
  { name: "Walker Kessler", darko: 0.67, actualSalary: 4.9 },
  { name: "Ausar Thompson", darko: 0.67, actualSalary: 8.8 },
  { name: "Matisse Thybulle", darko: 0.62, actualSalary: 11.6 },
  { name: "Neemias Queta", darko: 0.61, actualSalary: 2.3 },
  { name: "Ryan Rollins", darko: 0.57, actualSalary: 4.0 },
  { name: "Zach Edey", darko: 0.56, actualSalary: 6.0 },
  { name: "Kris Dunn", darko: 0.55, actualSalary: 5.4 },
  { name: "Keon Ellis", darko: 0.54, actualSalary: 2.3 },
  { name: "Javonte Green", darko: 0.50, actualSalary: 2.3 },
  { name: "Dean Wade", darko: 0.50, actualSalary: 6.6 },
  { name: "Shaedon Sharpe", darko: 0.50, actualSalary: 8.4 },
  { name: "Wendell Carter Jr.", darko: 0.46, actualSalary: 10.9 },
  { name: "Lonzo Ball", darko: 0.45, actualSalary: 10.0 },
  { name: "Moses Moody", darko: 0.43, actualSalary: 11.6 },
  { name: "Max Strus", darko: 0.42, actualSalary: 15.9 },
  { name: "Brandin Podziemski", darko: 0.41, actualSalary: 3.7 },
  { name: "Anthony Black", darko: 0.40, actualSalary: 8.0 },
  { name: "Moritz Wagner", darko: 0.40, actualSalary: 5.0 },
  { name: "Sam Hauser", darko: 0.38, actualSalary: 10.0 },
  { name: "Desmond Bane", darko: 0.38, actualSalary: 36.7 },
  { name: "Miles McBride", darko: 0.38, actualSalary: 4.3 },
  { name: "Donovan Clingan", darko: 0.31, actualSalary: 7.2 },
  { name: "Jusuf Nurkic", darko: 0.31, actualSalary: 19.4 },
  { name: "Gary Payton II", darko: 0.29, actualSalary: 2.3 },
  { name: "Dorian Finney-Smith", darko: 0.29, actualSalary: 12.7 },
  { name: "Naz Reid", darko: 0.28, actualSalary: 21.6 },
  { name: "Jabari Smith Jr.", darko: 0.28, actualSalary: 12.4 },
  { name: "Keegan Murray", darko: 0.28, actualSalary: 11.1 },
  { name: "Mason Plumlee", darko: 0.20, actualSalary: 2.3 },
  { name: "Daniel Gafford", darko: 0.19, actualSalary: 14.4 },
  { name: "Sam Merrill", darko: 0.16, actualSalary: 8.5 },
  { name: "De'Andre Hunter", darko: 0.14, actualSalary: 23.3 },
  { name: "Tobias Harris", darko: 0.14, actualSalary: 26.6 },
  { name: "A.J. Green", darko: 0.14, actualSalary: 2.3 },
  { name: "Coby White", darko: 0.13, actualSalary: 12.9 },
  { name: "John Konchar", darko: 0.12, actualSalary: 6.2 },
  { name: "Jalen Green", darko: 0.12, actualSalary: 33.6 },
  { name: "Deandre Ayton", darko: 0.11, actualSalary: 8.1 },
  { name: "Nickeil Alexander-Walker", darko: 0.11, actualSalary: 15.2 },
  { name: "Paolo Banchero", darko: 0.10, actualSalary: 15.3 },
  { name: "Santi Aldama", darko: 0.09, actualSalary: 18.5 },
  { name: "Bogdan Bogdanovic", darko: 0.09, actualSalary: 16.0 },
  { name: "Dru Smith", darko: 0.08, actualSalary: 2.4 },
  { name: "Chris Boucher", darko: 0.08, actualSalary: 2.3 },
  { name: "Oso Ighodaro", darko: 0.05, actualSalary: 2.0 },
  { name: "Marcus Smart", darko: 0.05, actualSalary: 5.1 },
  { name: "Julian Champagnie", darko: 0.02, actualSalary: 3.0 },
  { name: "Adem Bona", darko: 0.02, actualSalary: 2.0 },
  { name: "Davion Mitchell", darko: 0.00, actualSalary: 11.6 },
  { name: "Cameron Johnson", darko: -0.01, actualSalary: 21.1 },
  { name: "Mark Williams", darko: -0.02, actualSalary: 6.3 },
  { name: "De'Anthony Melton", darko: -0.05, actualSalary: 3.1 },
  { name: "Grant Williams", darko: -0.06, actualSalary: 13.6 },
  { name: "Dillon Brooks", darko: -0.06, actualSalary: 21.1 },
  { name: "Tony Bradley", darko: -0.07, actualSalary: 2.9 },
  { name: "Kyle Filipowski", darko: -0.07, actualSalary: 3.0 },
  { name: "Clint Capela", darko: -0.09, actualSalary: 6.7 },
  { name: "Jaylin Williams", darko: -0.10, actualSalary: 8.5 },
  { name: "Kevin Huerter", darko: -0.10, actualSalary: 18.0 },
  { name: "Domantas Sabonis", darko: -0.10, actualSalary: 42.3 },
  { name: "John Collins", darko: -0.11, actualSalary: 26.6 },
  { name: "Jevon Carter", darko: -0.11, actualSalary: 6.8 },
  { name: "Collin Sexton", darko: -0.13, actualSalary: 19.0 },
  { name: "Bobby Portis", darko: -0.15, actualSalary: 13.4 },
  { name: "Jrue Holiday", darko: -0.16, actualSalary: 32.4 },
  { name: "Kentavious Caldwell-Pope", darko: -0.16, actualSalary: 21.6 },
  { name: "Kevon Looney", darko: -0.19, actualSalary: 8.0 },
  { name: "Stephon Castle", darko: -0.19, actualSalary: 9.6 },
  { name: "Jae'Sean Tate", darko: -0.20, actualSalary: 2.3 },
  { name: "Jose Alvarado", darko: -0.21, actualSalary: 4.5 },
  { name: "Dante Exum", darko: -0.22, actualSalary: 2.3 },
  { name: "Jaxson Hayes", darko: -0.22, actualSalary: 3.4 },
  { name: "Jay Huff", darko: -0.22, actualSalary: 2.3 },
  { name: "Dyson Daniels", darko: -0.24, actualSalary: 7.7 },
  { name: "Landry Shamet", darko: -0.27, actualSalary: 2.3 },
  { name: "Isaiah Jackson", darko: -0.28, actualSalary: 7.6 },
  { name: "Mouhamed Gueye", darko: -0.28, actualSalary: 2.2 },
  { name: "Tre Jones", darko: -0.28, actualSalary: 8.0 },
  { name: "Brandon Ingram", darko: -0.29, actualSalary: 38.1 },
  { name: "Julian Phillips", darko: -0.29, actualSalary: 2.2 },
  { name: "Jaime Jaquez Jr.", darko: -0.29, actualSalary: 3.9 },
  { name: "P.J. Washington", darko: -0.30, actualSalary: 14.2 },
  { name: "Luka Garza", darko: -0.31, actualSalary: 2.5 },
  { name: "Harrison Barnes", darko: -0.31, actualSalary: 19.0 },
  { name: "Andrew Nembhard", darko: -0.32, actualSalary: 18.1 },
  { name: "Noah Clowney", darko: -0.33, actualSalary: 3.4 },
  { name: "Kel'el Ware", darko: -0.33, actualSalary: 4.4 },
  { name: "Kelly Olynyk", darko: -0.33, actualSalary: 13.4 },
  { name: "Isaac Okoro", darko: -0.34, actualSalary: 11.0 },
  { name: "Justin Champagnie", darko: -0.36, actualSalary: 2.3 },
  { name: "Quinten Post", darko: -0.37, actualSalary: 2.0 },
  { name: "Kelly Oubre Jr.", darko: -0.37, actualSalary: 8.4 },
  { name: "Jamal Shead", darko: -0.37, actualSalary: 2.0 },
  { name: "Haywood Highsmith", darko: -0.37, actualSalary: 5.6 },
  { name: "Ryan Kalkbrenner", darko: -0.38, actualSalary: 2.3 },
  { name: "T.J. McConnell", darko: -0.40, actualSalary: 10.2 },
  { name: "Aaron Holiday", darko: -0.42, actualSalary: 2.3 },
  { name: "Devin Vassell", darko: -0.42, actualSalary: 27.0 },
  { name: "Nicolas Claxton", darko: -0.43, actualSalary: 25.4 },
  { name: "Vince Williams Jr.", darko: -0.46, actualSalary: 2.3 },
  { name: "Cam Spencer", darko: -0.48, actualSalary: 2.5 },
  { name: "Vit Krejci", darko: -0.48, actualSalary: 2.3 },
  { name: "Brook Lopez", darko: -0.49, actualSalary: 8.8 },
  { name: "Royce O'Neale", darko: -0.49, actualSalary: 10.1 },
  { name: "Malik Monk", darko: -0.50, actualSalary: 18.8 },
  { name: "Rui Hachimura", darko: -0.50, actualSalary: 18.3 },
  { name: "Peyton Watson", darko: -0.51, actualSalary: 4.4 },
  { name: "Duncan Robinson", darko: -0.51, actualSalary: 26.7 },
  { name: "Ajay Mitchell", darko: -0.53, actualSalary: 3.0 },
  { name: "Jeremiah Fears", darko: -0.58, actualSalary: 7.5 },
  { name: "Jordan Goodwin", darko: -0.59, actualSalary: 2.3 },
  { name: "RJ Barrett", darko: -0.59, actualSalary: 27.7 },
  { name: "Quentin Grimes", darko: -0.59, actualSalary: 8.7 },
  { name: "Ryan Dunn", darko: -0.60, actualSalary: 2.7 },
  { name: "CJ McCollum", darko: -0.61, actualSalary: 30.7 },
  { name: "Miles Bridges", darko: -0.63, actualSalary: 25.0 },
  { name: "Obi Toppin", darko: -0.63, actualSalary: 14.0 },
  { name: "Kris Murray", darko: -0.64, actualSalary: 3.1 },
  { name: "Marcus Sasser", darko: -0.67, actualSalary: 2.9 },
  { name: "Gary Harris", darko: -0.68, actualSalary: 3.6 },
  { name: "Max Christie", darko: -0.69, actualSalary: 7.7 },
  { name: "Johnny Furphy", darko: -0.70, actualSalary: 2.0 },
  { name: "Keldon Johnson", darko: -0.70, actualSalary: 17.5 },
  { name: "Xavier Tillman", darko: -0.71, actualSalary: 2.5 },
  { name: "Luke Kennard", darko: -0.72, actualSalary: 11.0 },
  { name: "Gui Santos", darko: -0.73, actualSalary: 2.2 },
  { name: "Derik Queen", darko: -0.73, actualSalary: 5.2 },
  { name: "D'Angelo Russell", darko: -0.73, actualSalary: 5.7 },
  { name: "Zach Collins", darko: -0.74, actualSalary: 18.1 },
  { name: "Nikola Topic", darko: -0.74, actualSalary: 5.2 },
  { name: "Trey Murphy III", darko: -0.75, actualSalary: 25.0 },
  { name: "Ace Bailey", darko: -0.76, actualSalary: 9.1 },
  { name: "Andre Drummond", darko: -0.77, actualSalary: 5.0 },
  { name: "Khris Middleton", darko: -0.79, actualSalary: 33.3 },
  { name: "Will Richard", darko: -0.80, actualSalary: 1.3 },
  { name: "Simone Fontecchio", darko: -0.81, actualSalary: 8.3 },
  { name: "Trayce Jackson-Davis", darko: -0.81, actualSalary: 2.2 },
  { name: "Jaylen Clark", darko: -0.81, actualSalary: 2.2 },
  { name: "Ayo Dosunmu", darko: -0.82, actualSalary: 7.5 },
  { name: "Garrison Mathews", darko: -0.82, actualSalary: 0.1 },
  { name: "Brandon Miller", darko: -0.82, actualSalary: 12.0 },
  { name: "Marvin Bagley III", darko: -0.83, actualSalary: 2.3 },
  { name: "Josh Green", darko: -0.84, actualSalary: 13.7 },
  { name: "Matas Buzelis", darko: -0.85, actualSalary: 5.5 },
  { name: "Jaylen Wells", darko: -0.85, actualSalary: 2.0 },
  { name: "Sion James", darko: -0.85, actualSalary: 2.3 },
  { name: "Kon Knueppel", darko: -0.87, actualSalary: 10.0 },
  { name: "Georges Niang", darko: -0.89, actualSalary: 8.2 },
  { name: "Cam Thomas", darko: -0.89, actualSalary: 6.0 },
  { name: "Mike Conley", darko: -0.89, actualSalary: 10.8 },
  { name: "Guerschon Yabusele", darko: -0.89, actualSalary: 5.5 },
  { name: "Brandon Williams", darko: -0.90, actualSalary: 2.3 },
  { name: "Ja'Kobe Walter", darko: -0.91, actualSalary: 3.6 },
  { name: "Craig Porter", darko: -0.92, actualSalary: 2.2 },
  { name: "Gradey Dick", darko: -0.93, actualSalary: 5.0 },
  { name: "Dejounte Murray", darko: -0.93, actualSalary: 30.8 },
  { name: "Duop Reath", darko: -0.95, actualSalary: 2.2 },
  { name: "Gary Trent Jr.", darko: -0.97, actualSalary: 3.7 },
  { name: "Dalen Terry", darko: -0.97, actualSalary: 5.4 },
  { name: "Zaccharie Risacher", darko: -0.97, actualSalary: 13.2 },
  { name: "Anfernee Simons", darko: -0.99, actualSalary: 27.7 },
  { name: "Nikola Jovic", darko: -1.00, actualSalary: 4.4 },
  { name: "Dylan Harper", darko: -1.01, actualSalary: 12.4 },
  { name: "Tristan da Silva", darko: -1.02, actualSalary: 3.8 },
  { name: "Klay Thompson", darko: -1.03, actualSalary: 16.7 },
  { name: "Andrew Wiggins", darko: -1.06, actualSalary: 28.2 },
  { name: "Isaiah Stewart", darko: -1.06, actualSalary: 15.0 },
  { name: "Pelle Larsson", darko: -1.07, actualSalary: 2.0 },
  { name: "Zach LaVine", darko: -1.08, actualSalary: 47.5 },
  { name: "Precious Achiuwa", darko: -1.09, actualSalary: 2.1 },
  { name: "Saddiq Bey", darko: -1.10, actualSalary: 6.1 },
  { name: "DeMar DeRozan", darko: -1.11, actualSalary: 24.6 },
  { name: "Corey Kispert", darko: -1.12, actualSalary: 14.0 },
  { name: "JD Davison", darko: -1.14, actualSalary: 2.3 },
  { name: "Jonathan Kuminga", darko: -1.14, actualSalary: 22.5 },
  { name: "Cooper Flagg", darko: -1.15, actualSalary: 13.8 },
  { name: "Brice Sensabaugh", darko: -1.15, actualSalary: 2.7 },
  { name: "Taurean Prince", darko: -1.18, actualSalary: 3.3 },
  { name: "Trendon Watford", darko: -1.18, actualSalary: 2.5 },
  { name: "Naji Marshall", darko: -1.20, actualSalary: 9.0 },
  { name: "Tyler Kolek", darko: -1.23, actualSalary: 2.2 },
  { name: "Dalton Knecht", darko: -1.24, actualSalary: 4.0 },
  { name: "Jonas Valanciunas", darko: -1.24, actualSalary: 10.4 },
  { name: "Jaden Ivey", darko: -1.24, actualSalary: 10.1 },
  { name: "Devin Carter", darko: -1.24, actualSalary: 4.9 },
  { name: "Scoot Henderson", darko: -1.25, actualSalary: 10.7 },
  { name: "Kyle Anderson", darko: -1.25, actualSalary: 9.2 },
  { name: "Pat Connaughton", darko: -1.27, actualSalary: 9.4 },
  { name: "Karlo Matkovic", darko: -1.29, actualSalary: 2.0 },
  { name: "Nicolas Batum", darko: -1.30, actualSalary: 5.6 },
  { name: "Taylor Hendricks", darko: -1.30, actualSalary: 6.1 },
  { name: "Svi Mykhailiuk", darko: -1.31, actualSalary: 3.7 },
  { name: "Cam Christie", darko: -1.32, actualSalary: 2.0 },
  { name: "Thomas Bryant", darko: -1.34, actualSalary: 2.3 },
  { name: "Kobe Brown", darko: -1.36, actualSalary: 2.7 },
  { name: "Tim Hardaway Jr.", darko: -1.36, actualSalary: 2.3 },
  { name: "Baylor Scheierman", darko: -1.37, actualSalary: 2.6 },
  { name: "Jake LaRavia", darko: -1.39, actualSalary: 6.0 },
  { name: "Yang Hansen", darko: -1.39, actualSalary: 4.4 },
  { name: "Buddy Hield", darko: -1.39, actualSalary: 9.2 },
  { name: "Ousmane Dieng", darko: -1.43, actualSalary: 6.7 },
  { name: "Leonard Miller", darko: -1.43, actualSalary: 2.2 },
  { name: "Jeremy Sochan", darko: -1.44, actualSalary: 7.1 },
  { name: "Hugo González", darko: -1.44, actualSalary: 2.8 },
  { name: "Drew Eubanks", darko: -1.47, actualSalary: 2.3 },
  { name: "Caris LeVert", darko: -1.48, actualSalary: 14.1 },
  { name: "Tyus Jones", darko: -1.48, actualSalary: 7.0 },
  { name: "Alexandre Sarr", darko: -1.50, actualSalary: 11.8 },
  { name: "Jaden Hardy", darko: -1.53, actualSalary: 6.0 },
  { name: "Bradley Beal", darko: -1.53, actualSalary: 5.4 },
  { name: "Jordan Poole", darko: -1.54, actualSalary: 31.8 },
  { name: "Ronald Holland II", darko: -1.55, actualSalary: 8.7 },
  { name: "E.J. Liddell", darko: -1.57, actualSalary: 0.7 },
  { name: "Jalen Wilson", darko: -1.59, actualSalary: 2.2 },
  { name: "Patrick Williams", darko: -1.62, actualSalary: 18.0 },
  { name: "Chris Paul", darko: -1.62, actualSalary: 2.3 },
  { name: "Lindy Waters III", darko: -1.65, actualSalary: 2.3 },
  { name: "Ben Sheppard", darko: -1.65, actualSalary: 2.8 },
  { name: "Maxi Kleber", darko: -1.66, actualSalary: 11.0 },
  { name: "Jonathan Mogbo", darko: -1.67, actualSalary: 2.0 },
  { name: "Ziaire Williams", darko: -1.67, actualSalary: 6.3 },
  { name: "Blake Wesley", darko: -1.69, actualSalary: 7.0 },
  { name: "Al Horford", darko: -1.69, actualSalary: 5.7 },
  { name: "Keshad Johnson", darko: -1.69, actualSalary: 2.0 },
  { name: "Bennedict Mathurin", darko: -1.70, actualSalary: 9.2 },
  { name: "Tyler Smith", darko: -1.71, actualSalary: 2.0 },
  { name: "Kyshawn George", darko: -1.71, actualSalary: 3.0 },
  { name: "Chris Livingston", darko: -1.71, actualSalary: 2.3 },
  { name: "Zeke Nnaji", darko: -1.73, actualSalary: 8.2 },
  { name: "Gabe Vincent", darko: -1.73, actualSalary: 11.5 },
  { name: "Cole Anthony", darko: -1.74, actualSalary: 15.4 },
  { name: "VJ Edgecombe", darko: -1.75, actualSalary: 11.1 },
  { name: "Andre Jackson Jr.", darko: -1.76, actualSalary: 2.2 },
  { name: "Eric Gordon", darko: -1.77, actualSalary: 2.3 },
  { name: "Russell Westbrook", darko: -1.77, actualSalary: 2.3 },
  { name: "Doug McDermott", darko: -1.81, actualSalary: 2.3 },
  { name: "Nigel Hayes", darko: -1.82, actualSalary: 2.0 },
  { name: "Jerami Grant", darko: -1.84, actualSalary: 32.0 },
  { name: "Asa Newell", darko: -1.84, actualSalary: 3.2 },
  { name: "Thanasis Antetokounmpo", darko: -1.84, actualSalary: 2.3 },
  { name: "Danny Wolf", darko: -1.85, actualSalary: 2.8 },
  { name: "Larry Nance Jr.", darko: -1.85, actualSalary: 2.3 },
  { name: "Kevin Love", darko: -1.87, actualSalary: 4.2 },
  { name: "Dario Saric", darko: -1.89, actualSalary: 5.4 },
  { name: "DaRon Holmes II", darko: -1.89, actualSalary: 3.2 },
  { name: "Nick Richards", darko: -1.89, actualSalary: 5.0 },
  { name: "Isaiah Collier", darko: -1.90, actualSalary: 2.6 },
  { name: "Jase Richardson", darko: -1.90, actualSalary: 3.0 },
  { name: "Bilal Coulibaly", darko: -1.90, actualSalary: 7.3 },
  { name: "Cedric Coward", darko: -1.91, actualSalary: 5.7 },
  { name: "Liam McNeeley", darko: -1.94, actualSalary: 2.8 },
  { name: "Cam Whitmore", darko: -1.95, actualSalary: 3.5 },
  { name: "Noah Penda", darko: -1.97, actualSalary: 1.3 },
  { name: "Tyrese Martin", darko: -1.97, actualSalary: 2.2 },
  { name: "Collin Murray-Boyles", darko: -1.97, actualSalary: 6.3 },
  { name: "Nikola Vucevic", darko: -1.98, actualSalary: 21.5 },
  { name: "Thomas Sorber", darko: -1.99, actualSalary: 4.7 },
  { name: "Malaki Branham", darko: -1.99, actualSalary: 5.0 },
  { name: "Caleb Martin", darko: -2.00, actualSalary: 9.6 },
  { name: "Luke Travers", darko: -2.00, actualSalary: 0.0 },
  { name: "Nikola Đurišić", darko: -2.02, actualSalary: 1.3 },
  { name: "Anthony Gill", darko: -2.02, actualSalary: 2.3 },
  { name: "Drew Peterson", darko: -2.03, actualSalary: 0.0 },
  { name: "David Jones", darko: -2.04, actualSalary: 0.0 },
  { name: "Terance Mann", darko: -2.04, actualSalary: 15.5 },
  { name: "Khaman Maluach", darko: -2.09, actualSalary: 6.0 },
  { name: "Spencer Jones", darko: -2.10, actualSalary: 0.0 },
  { name: "Mark Sears", darko: -2.11, actualSalary: 0.0 },
  { name: "Jamison Battle", darko: -2.11, actualSalary: 2.0 },
  { name: "Jacob Toppin", darko: -2.13, actualSalary: 0.0 },
  { name: "Tosan Evbuomwan", darko: -2.14, actualSalary: 0.0 },
  { name: "Kasparas Jakučionis", darko: -2.15, actualSalary: 3.7 },
  { name: "Bobi Klintman", darko: -2.16, actualSalary: 2.0 },
  { name: "Jock Landale", darko: -2.16, actualSalary: 10.3 },
  { name: "Walter Clayton Jr.", darko: -2.17, actualSalary: 4.0 },
  { name: "Isaac Jones", darko: -2.19, actualSalary: 2.0 },
  { name: "Jordan Clarkson", darko: -2.20, actualSalary: 16.6 },
  { name: "Tidjane Salaün", darko: -2.20, actualSalary: 7.9 },
  { name: "Ochai Agbaji", darko: -2.22, actualSalary: 6.4 },
  { name: "Yves Missi", darko: -2.25, actualSalary: 3.4 },
  { name: "Keyonte George", darko: -2.27, actualSalary: 4.3 },
  { name: "Bronny James", darko: -2.29, actualSalary: 2.0 },
  { name: "Jalen Pickett", darko: -2.30, actualSalary: 2.2 },
  { name: "Jared McCain", darko: -2.32, actualSalary: 4.2 },
  { name: "Maxime Raynaud", darko: -2.33, actualSalary: 1.3 },
  { name: "DeAndre Jordan", darko: -2.37, actualSalary: 2.3 },
  { name: "Tre Johnson", darko: -2.39, actualSalary: 8.2 },
  { name: "Egor Dёmin", darko: -2.43, actualSalary: 6.9 },
  { name: "Jett Howard", darko: -2.45, actualSalary: 5.5 },
  { name: "Terrence Shannon Jr.", darko: -2.46, actualSalary: 2.7 },
  { name: "Bruce Brown", darko: -2.47, actualSalary: 2.3 },
  { name: "Moussa Cisse", darko: -2.47, actualSalary: 0.0 },
  { name: "Hunter Sallis", darko: -2.47, actualSalary: 0.0 },
  { name: "Nolan Traore", darko: -2.48, actualSalary: 3.8 },
  { name: "Olivier-Maxence Prosper", darko: -2.53, actualSalary: 1.0 },
  { name: "Jarace Walker", darko: -2.55, actualSalary: 6.7 },
  { name: "Chucky Hepburn", darko: -2.59, actualSalary: 0.0 },
  { name: "Miles Kelly", darko: -2.66, actualSalary: 0.0 },
  { name: "Noa Essengue", darko: -2.66, actualSalary: 5.4 },
  { name: "KJ Simpson", darko: -2.73, actualSalary: 0.0 },
  { name: "Tre Mann", darko: -2.76, actualSalary: 8.0 },
  { name: "Dennis Schroder", darko: -2.78, actualSalary: 14.1 },
  { name: "Pacôme Dadiet", darko: -2.79, actualSalary: 2.8 },
  { name: "Hunter Dickinson", darko: -2.79, actualSalary: 0.0 },
  { name: "Enrique Freeman", darko: -2.80, actualSalary: 0.0 },
  { name: "Caleb Love", darko: -2.82, actualSalary: 0.0 },
  { name: "Drew Timme", darko: -2.84, actualSalary: 2.0 },
  { name: "Adou Thiero", darko: -2.85, actualSalary: 1.3 },
  { name: "Rayan Rupert", darko: -2.87, actualSalary: 2.2 },
  { name: "Amir Coffey", darko: -2.88, actualSalary: 2.3 },
  { name: "Terry Rozier", darko: -2.89, actualSalary: 26.6 },
  { name: "Justin Edwards", darko: -2.93, actualSalary: 2.0 },
  { name: "Kyle Lowry", darko: -2.94, actualSalary: 2.3 },
  { name: "Hunter Tyson", darko: -2.99, actualSalary: 2.2 },
  { name: "Chaz Lanier", darko: -3.00, actualSalary: 1.4 },
  { name: "Ariel Hukporti", darko: -3.00, actualSalary: 2.0 },
  { name: "Joe Ingles", darko: -3.02, actualSalary: 2.3 },
  { name: "Bismack Biyombo", darko: -3.06, actualSalary: 2.3 },
  { name: "Jordan Hawkins", darko: -3.06, actualSalary: 4.7 },
  { name: "Colin Castleton", darko: -3.07, actualSalary: 0.0 },
  { name: "Cody Williams", darko: -3.19, actualSalary: 5.7 },
  { name: "Orlando Robinson", darko: -3.25, actualSalary: 0.0 },
  { name: "Garrett Temple", darko: -3.27, actualSalary: 2.3 },
  { name: "Julian Strawther", darko: -3.30, actualSalary: 2.7 },
  { name: "Rob Dillingham", darko: -3.37, actualSalary: 6.6 },
  { name: "Kyle Kuzma", darko: -3.39, actualSalary: 22.4 },
  { name: "Trey Jemison", darko: -3.71, actualSalary: 0.0 },
  { name: "AJ Johnson", darko: -3.72, actualSalary: 3.1 },
  { name: "Johni Broome", darko: -3.72, actualSalary: 1.3 },
  { name: "GG Jackson", darko: -3.78, actualSalary: 2.2 },
  { name: "Nick Smith Jr.", darko: -3.80, actualSalary: 2.7 },
  { name: "Carlton Carrington", darko: -4.11, actualSalary: 4.7 },
  { name: "Jeff Green", darko: -4.26, actualSalary: 2.3 }
];

const NBASalaryCalculator = () => {
  const [comparisons, setComparisons] = useState([{
    id: 1,
    selectedPlayer: null,
    games: 70,
    minutes: 30,
    improvement: 0,
    searchTerm: '',
    showDropdown: false
  }]);

  const getDarkoLabel = (darko) => {
    if (darko >= 6.0) return "MVP Level";
    if (darko >= 4.0) return "All-NBA";
    if (darko >= 2.0) return "All-Star";
    if (darko >= 1.0) return "Quality Starter";
    if (darko >= -0.9) return "Average Player";
    if (darko >= -2.0) return "Bench";
    return "Replacement Level";
  };

  const calculateSalary = (games, minutes, darko, adjustment) => {
    const adjustedDarko = darko + adjustment;
    const salary = (games * minutes / 1475 * (adjustedDarko + 3.0)) * 4.32;
    
    if (salary < 3.0) {
      return "Minimum Salary";
    }
    
    return salary.toFixed(1);
  };

  const addComparison = () => {
    setComparisons([...comparisons, {
      id: Date.now(),
      selectedPlayer: null,
      games: 70,
      minutes: 30,
      improvement: 0,
      searchTerm: '',
      showDropdown: false
    }]);
  };

  const removeComparison = (id) => {
    if (comparisons.length > 1) {
      setComparisons(comparisons.filter(c => c.id !== id));
    }
  };

  const updateComparison = (id, field, value) => {
    setComparisons(comparisons.map(c => 
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const selectPlayer = (id, player) => {
    setComparisons(comparisons.map(c => 
      c.id === id ? { 
        ...c, 
        selectedPlayer: player,
        searchTerm: player.name,
        showDropdown: false
      } : c
    ));
  };

  const getFilteredPlayers = (searchTerm) => {
    if (!searchTerm) return [];
    return PLAYER_DATA.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 10);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">NBA Salary Calculator</h1>
        <p className="text-gray-600">Calculate contract value based on DARKO score, minutes projection and improvement/decline from current level of play</p>
        <p className="text-sm text-gray-500 mt-2">
          Created by <a href="https://x.com/stephnoh" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline">Steph Noh</a>
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {comparisons.map((comp, index) => (
          <div key={comp.id} className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-700">Player {index + 1}</h2>
              {comparisons.length > 1 && (
                <button 
                  onClick={() => removeComparison(comp.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={20} />
                </button>
              )}
            </div>

            <div className="mb-4 relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Player Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={comp.searchTerm}
                  onChange={(e) => {
                    setComparisons(comparisons.map(c => 
                      c.id === comp.id ? { 
                        ...c, 
                        searchTerm: e.target.value,
                        showDropdown: true,
                        selectedPlayer: null
                      } : c
                    ));
                  }}
                  onFocus={() => updateComparison(comp.id, 'showDropdown', true)}
                  placeholder="Start typing player name..."
                  className="w-full p-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
              </div>
              
              {comp.showDropdown && comp.searchTerm && !comp.selectedPlayer && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {getFilteredPlayers(comp.searchTerm).map(player => (
                    <button
                      key={player.name}
                      onClick={() => selectPlayer(comp.id, player)}
                      className="w-full text-left px-4 py-2 hover:bg-blue-50 border-b border-gray-100"
                    >
                      <div className="font-medium">{player.name}</div>
                      <div className="text-sm text-gray-500">DARKO: {player.darko}</div>
                    </button>
                  ))}
                  {getFilteredPlayers(comp.searchTerm).length === 0 && (
                    <div className="px-4 py-2 text-gray-500">No players found</div>
                  )}
                </div>
              )}
            </div>

            {comp.selectedPlayer && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimate games played (1-82): {comp.games}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="82"
                    value={comp.games}
                    onChange={(e) => updateComparison(comp.id, 'games', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1</span>
                    <span>82</span>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimate minutes per game (0-48): {comp.minutes}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="48"
                    value={comp.minutes}
                    onChange={(e) => updateComparison(comp.id, 'minutes', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0</span>
                    <span>48</span>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Manual DARKO adjustment: {comp.improvement > 0 ? '+' : ''}{comp.improvement}
                  </label>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={comp.improvement}
                    onChange={(e) => updateComparison(comp.id, 'improvement', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>-5</span>
                    <span>0</span>
                    <span>+5</span>
                  </div>
                  <div className="mt-3 p-2 bg-gray-100 rounded text-sm">
                    <div className="text-gray-700">Actual DARKO: <span className="font-semibold">{comp.selectedPlayer.darko}</span> <span className="text-gray-500">({getDarkoLabel(comp.selectedPlayer.darko)})</span></div>
                    <div className="text-gray-700">Adjusted DARKO: <span className="font-semibold">{(comp.selectedPlayer.darko + comp.improvement).toFixed(2)}</span> <span className="text-gray-500">({getDarkoLabel(comp.selectedPlayer.darko + comp.improvement)})</span></div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                  <div className="text-sm text-gray-600 mb-1">Projected Salary Value for 2025-26 season</div>
                  <div className="text-3xl font-bold text-blue-600">
                    {calculateSalary(comp.games, comp.minutes, comp.selectedPlayer.darko, comp.improvement) === "Minimum Salary" 
                      ? "Minimum Salary"
                      : `${calculateSalary(comp.games, comp.minutes, comp.selectedPlayer.darko, comp.improvement)}M`
                    }
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    DARKO: {comp.selectedPlayer.darko}
                  </div>
                  {comp.selectedPlayer.actualSalary && comp.selectedPlayer.actualSalary > 0 && (
                    <div className="mt-3 pt-3 border-t border-blue-200">
                      <div className="text-sm text-gray-600">Actual 2025-26 Salary</div>
                      <div className="text-2xl font-bold text-gray-700">${comp.selectedPlayer.actualSalary}M</div>
                      {(() => {
                        const projected = calculateSalary(comp.games, comp.minutes, comp.selectedPlayer.darko, comp.improvement);
                        if (projected === "Minimum Salary") return null;
                        const diff = parseFloat(projected) - comp.selectedPlayer.actualSalary;
                        const diffPercent = ((diff / comp.selectedPlayer.actualSalary) * 100).toFixed(1);
                        return (
                          <div className={`text-sm font-medium mt-1 ${diff > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {diff > 0 ? '+' : ''}{diff.toFixed(1)}M ({diff > 0 ? '+' : ''}{diffPercent}%)
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              </>
            )}

            {!comp.selectedPlayer && comp.searchTerm === '' && (
              <div className="text-center py-8 text-gray-400">
                Search and select a player to calculate salary
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={addComparison}
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium shadow-lg"
        >
          <Plus size={20} />
          Add Player Comparison
        </button>
      </div>
    </div>
  );
};

export default NBASalaryCalculator;
