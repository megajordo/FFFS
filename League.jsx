import React, { useState, useEffect, useMemo, useRef } from "react";
import { Trophy, Users, Zap, ChevronRight, ChevronLeft, Play, RotateCcw, Shuffle, Mic, Radio, Calendar, ListOrdered, ArrowLeftRight, Settings, Download, Upload, Search, Check, X, Crown, Swords, FastForward, RefreshCw, Save, UserPlus, Undo2, Volume2, VolumeX, Star, BookOpen } from "lucide-react";

const TEAMS = [{name:"Egypt",division:"Classic Division",conference:"Penned Conference",players:[{n:"Scorpion King",hi:75,hf:"6.3",w:225,st:12,co:16,dx:12,wi:12,it:12,ch:14,at:16,rg:8,rn:8,lk:8,tt:118,star:false},{n:"Osiris",hi:90,hf:"7.5",w:350,st:20,co:18,dx:10,wi:20,it:20,ch:18,at:16,rg:16,rn:20,lk:14,tt:172,star:false},{n:"Anubis",hi:96,hf:"8.0",w:380,st:20,co:18,dx:14,wi:20,it:18,ch:16,at:18,rg:16,rn:18,lk:14,tt:172,star:false},{n:"Imhotep",hi:68,hf:"5.7",w:150,st:6,co:10,dx:10,wi:20,it:20,ch:14,at:10,rg:18,rn:16,lk:18,tt:142,star:false},{n:"The Sphinx",hi:240,hf:"20.0",w:25000,st:18,co:20,dx:6,wi:18,it:20,ch:16,at:16,rg:20,rn:16,lk:14,tt:164,star:false},{n:"Cleopatra",hi:64,hf:"5.3",w:120,st:4,co:8,dx:10,wi:18,it:20,ch:20,at:6,rg:10,rn:4,lk:16,tt:116,star:false},{n:"King Tut",hi:66,hf:"5.5",w:135,st:4,co:8,dx:10,wi:12,it:14,ch:14,at:6,rg:6,rn:4,lk:12,tt:90,star:false},{n:"Pharaoh Ramses II",hi:68,hf:"5.7",w:175,st:10,co:16,dx:10,wi:18,it:16,ch:20,at:14,rg:12,rn:12,lk:14,tt:142,star:false},{n:"Ra",hi:96,hf:"8.0",w:450,st:20,co:20,dx:16,wi:20,it:20,ch:20,at:20,rg:20,rn:20,lk:20,tt:196,star:true},{n:"Horus",hi:84,hf:"7.0",w:350,st:20,co:18,dx:18,wi:18,it:18,ch:18,at:20,rg:20,rn:18,lk:18,tt:186,star:false},{n:"Set",hi:102,hf:"8.5",w:500,st:20,co:20,dx:18,wi:16,it:16,ch:18,at:20,rg:20,rn:18,lk:16,tt:182,star:false}]},{name:"Ancient Greek",division:"Classic Division",conference:"Penned Conference",players:[{n:"Hercules",hi:77,hf:"6.4",w:325,st:18,co:18,dx:12,wi:12,it:12,ch:14,at:20,rg:8,rn:14,lk:12,tt:140,star:false},{n:"Zeus",hi:108,hf:"9.0",w:500,st:20,co:20,dx:16,wi:20,it:20,ch:20,at:20,rg:20,rn:20,lk:18,tt:194,star:true},{n:"Hades",hi:84,hf:"7.0",w:420,st:20,co:20,dx:12,wi:18,it:18,ch:14,at:18,rg:16,rn:18,lk:14,tt:168,star:false},{n:"Achilles",hi:74,hf:"6.2",w:220,st:14,co:16,dx:18,wi:14,it:14,ch:18,at:20,rg:12,rn:14,lk:12,tt:152,star:false},{n:"Odysseus",hi:71,hf:"5.9",w:195,st:10,co:16,dx:14,wi:20,it:20,ch:18,at:16,rg:14,rn:10,lk:18,tt:156,star:false},{n:"Perseus",hi:73,hf:"6.1",w:205,st:14,co:16,dx:16,wi:16,it:14,ch:16,at:18,rg:12,rn:12,lk:16,tt:150,star:false},{n:"Atlas",hi:600,hf:"50.0",w:200000,st:18,co:20,dx:8,wi:14,it:12,ch:10,at:18,rg:10,rn:14,lk:10,tt:134,star:false},{n:"Apollo",hi:74,hf:"6.2",w:190,st:16,co:18,dx:16,wi:20,it:20,ch:20,at:18,rg:20,rn:18,lk:18,tt:184,star:false},{n:"Athena",hi:72,hf:"6.0",w:180,st:16,co:18,dx:18,wi:20,it:20,ch:20,at:18,rg:18,rn:18,lk:16,tt:182,star:false},{n:"Ares",hi:77,hf:"6.4",w:500,st:20,co:18,dx:12,wi:10,it:12,ch:14,at:20,rg:12,rn:16,lk:10,tt:144,star:false},{n:"Poseidon",hi:88,hf:"7.3",w:460,st:20,co:20,dx:14,wi:18,it:18,ch:16,at:20,rg:20,rn:18,lk:14,tt:178,star:false}]},{name:"Mythical Creatures",division:"Classic Division",conference:"Penned Conference",players:[{n:"Medusa",hi:66,hf:"5.5",w:140,st:8,co:14,dx:16,wi:14,it:12,ch:10,at:18,rg:16,rn:8,lk:12,tt:128,star:true},{n:"Golem",hi:96,hf:"8.0",w:2000,st:20,co:20,dx:4,wi:8,it:6,ch:4,at:20,rg:6,rn:18,lk:6,tt:112,star:false},{n:"Kraken",hi:2400,hf:"200.0",w:10000000,st:18,co:20,dx:6,wi:4,it:4,ch:2,at:20,rg:12,rn:10,lk:10,tt:106,star:false},{n:"Oni",hi:84,hf:"7.0",w:500,st:18,co:18,dx:12,wi:14,it:10,ch:10,at:20,rg:12,rn:14,lk:10,tt:138,star:false},{n:"Centaur",hi:84,hf:"7.0",w:700,st:16,co:18,dx:18,wi:16,it:12,ch:14,at:18,rg:18,rn:8,lk:14,tt:152,star:false},{n:"Minotaur",hi:96,hf:"8.0",w:900,st:14,co:16,dx:10,wi:6,it:6,ch:4,at:18,rg:4,rn:8,lk:6,tt:92,star:false},{n:"Cyclopes",hi:180,hf:"15.0",w:5000,st:16,co:16,dx:8,wi:6,it:6,ch:4,at:18,rg:8,rn:8,lk:6,tt:96,star:false},{n:"Yeti",hi:108,hf:"9.0",w:900,st:16,co:20,dx:10,wi:12,it:8,ch:6,at:18,rg:8,rn:14,lk:10,tt:122,star:false},{n:"Sasquatch",hi:96,hf:"8.0",w:800,st:10,co:14,dx:12,wi:8,it:6,ch:4,at:14,rg:4,rn:8,lk:8,tt:88,star:false},{n:"Loch Ness Monster",hi:2160,hf:"180.0",w:2200000,st:16,co:18,dx:10,wi:8,it:6,ch:6,at:18,rg:8,rn:14,lk:20,tt:124,star:false},{n:"Mothman",hi:78,hf:"6.5",w:160,st:8,co:14,dx:20,wi:18,it:14,ch:8,at:16,rg:20,rn:10,lk:18,tt:146,star:false}]},{name:"Folk Heroes",division:"Classic Division",conference:"Penned Conference",players:[{n:"Paul Bunyan",hi:756,hf:"63.0",w:100000,st:20,co:16,dx:10,wi:10,it:10,ch:14,at:18,rg:10,rn:8,lk:12,tt:128,star:false},{n:"Pecos Bill",hi:84,hf:"7.0",w:350,st:18,co:16,dx:18,wi:10,it:8,ch:16,at:18,rg:14,rn:10,lk:18,tt:146,star:false},{n:"John Henry",hi:76,hf:"6.3",w:250,st:10,co:14,dx:14,wi:12,it:10,ch:16,at:20,rg:6,rn:12,lk:16,tt:130,star:false},{n:"Johnny Appleseed",hi:70,hf:"5.8",w:165,st:6,co:10,dx:12,wi:18,it:16,ch:18,at:8,rg:8,rn:8,lk:20,tt:124,star:false},{n:"Annie Oakley",hi:65,hf:"5.4",w:110,st:4,co:10,dx:20,wi:16,it:14,ch:18,at:16,rg:20,rn:6,lk:18,tt:142,star:false},{n:"Davy Crockett",hi:68,hf:"5.7",w:190,st:10,co:14,dx:16,wi:16,it:12,ch:18,at:16,rg:18,rn:8,lk:14,tt:142,star:false},{n:"Calamity Jane",hi:69,hf:"5.8",w:150,st:8,co:14,dx:16,wi:14,it:10,ch:18,at:16,rg:18,rn:8,lk:14,tt:136,star:false},{n:"Wyatt Earp",hi:74,hf:"6.2",w:180,st:10,co:14,dx:16,wi:18,it:14,ch:18,at:18,rg:20,rn:8,lk:12,tt:148,star:false},{n:"Buffalo Bill Cody",hi:72,hf:"6.0",w:190,st:8,co:14,dx:16,wi:16,it:14,ch:20,at:16,rg:20,rn:8,lk:14,tt:146,star:false},{n:"Uncle Sam",hi:78,hf:"6.5",w:240,st:14,co:18,dx:10,wi:14,it:14,ch:20,at:16,rg:16,rn:10,lk:16,tt:148,star:true},{n:"Rip Van Winkle",hi:72,hf:"6.0",w:170,st:6,co:12,dx:8,wi:16,it:12,ch:14,at:6,rg:6,rn:20,lk:18,tt:118,star:false}]},{name:"Middle Earth",division:"Lit Division",conference:"Penned Conference",players:[{n:"Gandalf the White",hi:71,hf:"5.9",w:185,st:20,co:16,dx:10,wi:20,it:20,ch:20,at:14,rg:16,rn:10,lk:18,tt:164,star:true},{n:"Aragorn",hi:74,hf:"6.2",w:210,st:8,co:16,dx:12,wi:16,it:14,ch:18,at:16,rg:10,rn:8,lk:16,tt:134,star:false},{n:"Gimli",hi:54,hf:"4.5",w:310,st:16,co:20,dx:10,wi:14,it:12,ch:14,at:18,rg:8,rn:10,lk:14,tt:136,star:false},{n:"Legolas",hi:72,hf:"6.0",w:165,st:8,co:14,dx:16,wi:16,it:16,ch:16,at:16,rg:20,rn:8,lk:14,tt:144,star:false},{n:"Sauron",hi:108,hf:"9.0",w:2000,st:20,co:20,dx:8,wi:16,it:20,ch:14,at:18,rg:16,rn:14,lk:10,tt:156,star:false},{n:"Durin's Bane",hi:180,hf:"15.0",w:2813,st:18,co:18,dx:6,wi:8,it:6,ch:4,at:20,rg:10,rn:10,lk:8,tt:108,star:false},{n:"Smaug",hi:720,hf:"60.0",w:175000,st:18,co:20,dx:14,wi:14,it:16,ch:12,at:20,rg:18,rn:12,lk:14,tt:158,star:false},{n:"Tom Bombadil",hi:60,hf:"5.0",w:180,st:10,co:18,dx:12,wi:20,it:20,ch:20,at:20,rg:20,rn:20,lk:20,tt:180,star:false},{n:"Treebeard (Ent)",hi:840,hf:"70.0",w:100000,st:16,co:20,dx:4,wi:18,it:16,ch:14,at:16,rg:10,rn:14,lk:10,tt:138,star:false},{n:"Boromir",hi:74,hf:"6.2",w:240,st:12,co:18,dx:14,wi:14,it:12,ch:16,at:18,rg:8,rn:8,lk:12,tt:132,star:false},{n:"Elrond",hi:72,hf:"6.0",w:180,st:10,co:16,dx:12,wi:20,it:20,ch:20,at:14,rg:18,rn:10,lk:16,tt:156,star:false}]},{name:"Protagonists",division:"Lit Division",conference:"Penned Conference",players:[{n:"King Arthur",hi:72,hf:"6.0",w:200,st:12,co:18,dx:12,wi:18,it:16,ch:20,at:16,rg:10,rn:10,lk:18,tt:150,star:true},{n:"Merlin",hi:70,hf:"5.8",w:160,st:12,co:14,dx:8,wi:20,it:20,ch:18,at:12,rg:18,rn:10,lk:14,tt:146,star:false},{n:"Mr Hyde",hi:78,hf:"6.5",w:350,st:20,co:16,dx:10,wi:4,it:6,ch:4,at:16,rg:4,rn:10,lk:6,tt:96,star:false},{n:"Gilgamesh",hi:76,hf:"6.3",w:240,st:16,co:18,dx:14,wi:16,it:16,ch:18,at:20,rg:10,rn:16,lk:16,tt:160,star:false},{n:"Dorian Gray",hi:72,hf:"6.0",w:165,st:6,co:18,dx:14,wi:16,it:18,ch:20,at:10,rg:8,rn:20,lk:18,tt:148,star:false},{n:"Robin Hood",hi:70,hf:"5.8",w:165,st:10,co:14,dx:18,wi:16,it:14,ch:18,at:16,rg:20,rn:6,lk:16,tt:148,star:false},{n:"Don Quixote",hi:72,hf:"6.0",w:155,st:2,co:8,dx:8,wi:4,it:12,ch:14,at:8,rg:6,rn:4,lk:18,tt:84,star:false},{n:"Sherlock Holmes",hi:73,hf:"6.1",w:165,st:4,co:10,dx:10,wi:18,it:20,ch:14,at:10,rg:8,rn:4,lk:12,tt:110,star:false},{n:"James Bond",hi:72,hf:"6.0",w:185,st:12,co:16,dx:18,wi:16,it:16,ch:20,at:18,rg:16,rn:8,lk:18,tt:158,star:false},{n:"Beowulf",hi:78,hf:"6.5",w:240,st:20,co:20,dx:14,wi:14,it:10,ch:14,at:20,rg:8,rn:16,lk:16,tt:152,star:false},{n:"Van Helsing",hi:74,hf:"6.2",w:190,st:14,co:16,dx:16,wi:18,it:18,ch:14,at:18,rg:16,rn:8,lk:14,tt:152,star:false}]},{name:"Hogwarts",division:"Lit Division",conference:"Penned Conference",players:[{n:"Harry Potter",hi:69,hf:"5.8",w:155,st:12,co:14,dx:10,wi:14,it:16,ch:16,at:10,rg:16,rn:6,lk:16,tt:130,star:false},{n:"Hermione Granger",hi:65,hf:"5.4",w:125,st:8,co:12,dx:10,wi:18,it:20,ch:16,at:12,rg:18,rn:6,lk:12,tt:132,star:false},{n:"Rubeus Hagrid",hi:102,hf:"8.5",w:289,st:12,co:14,dx:8,wi:10,it:10,ch:14,at:12,rg:6,rn:8,lk:10,tt:104,star:false},{n:"Albus Dumbledore",hi:72,hf:"6.0",w:170,st:12,co:16,dx:12,wi:20,it:20,ch:20,at:18,rg:20,rn:10,lk:14,tt:162,star:true},{n:"Sirius Black",hi:72,hf:"6.0",w:180,st:12,co:14,dx:14,wi:16,it:16,ch:18,at:16,rg:16,rn:8,lk:12,tt:142,star:false},{n:"Ron Weasley",hi:75,hf:"6.3",w:190,st:10,co:12,dx:10,wi:12,it:10,ch:16,at:10,rg:14,rn:6,lk:16,tt:116,star:false},{n:"Severus Snape",hi:75,hf:"6.3",w:175,st:10,co:14,dx:12,wi:18,it:20,ch:12,at:16,rg:20,rn:8,lk:10,tt:140,star:false},{n:"Dobby",hi:36,hf:"3.0",w:28,st:10,co:8,dx:12,wi:14,it:12,ch:16,at:8,rg:12,rn:6,lk:14,tt:112,star:false},{n:"Mad-Eye Moody",hi:75,hf:"6.3",w:210,st:14,co:18,dx:12,wi:20,it:16,ch:10,at:18,rg:18,rn:8,lk:8,tt:142,star:false},{n:"Newt Scamander",hi:72,hf:"6.0",w:165,st:8,co:12,dx:12,wi:18,it:18,ch:16,at:10,rg:18,rn:8,lk:14,tt:134,star:false},{n:"Lord Voldemort",hi:74,hf:"6.2",w:185,st:14,co:18,dx:16,wi:18,it:20,ch:14,at:20,rg:20,rn:20,lk:8,tt:168,star:false}]},{name:"Far Far Away",division:"Lit Division",conference:"Penned Conference",players:[{n:"Big Bad Wolf",hi:72,hf:"6.0",w:250,st:16,co:16,dx:18,wi:10,it:10,ch:14,at:18,rg:10,rn:10,lk:14,tt:136,star:false},{n:"Shrek",hi:84,hf:"7.0",w:450,st:18,co:16,dx:8,wi:12,it:10,ch:12,at:14,rg:4,rn:8,lk:16,tt:118,star:true},{n:"Pied Piper",hi:68,hf:"5.7",w:150,st:6,co:10,dx:14,wi:18,it:16,ch:20,at:10,rg:20,rn:8,lk:16,tt:138,star:false},{n:"Puss in Boots",hi:36,hf:"3.0",w:25,st:8,co:10,dx:20,wi:14,it:12,ch:20,at:18,rg:12,rn:6,lk:18,tt:138,star:false},{n:"Rumpelstiltskin",hi:48,hf:"4.0",w:60,st:6,co:8,dx:14,wi:20,it:20,ch:18,at:12,rg:18,rn:14,lk:20,tt:150,star:false},{n:"Jack Frost",hi:66,hf:"5.5",w:140,st:10,co:16,dx:18,wi:14,it:14,ch:16,at:16,rg:20,rn:18,lk:16,tt:158,star:false},{n:"Mother Goose",hi:66,hf:"5.5",w:145,st:4,co:10,dx:8,wi:20,it:18,ch:20,at:8,rg:18,rn:12,lk:20,tt:138,star:false},{n:"Pinocchio",hi:54,hf:"4.5",w:100,st:6,co:12,dx:14,wi:12,it:10,ch:18,at:10,rg:8,rn:10,lk:20,tt:120,star:false},{n:"Thumbelina",hi:4,hf:"0.3",w:1,st:2,co:6,dx:20,wi:18,it:16,ch:16,at:8,rg:18,rn:8,lk:18,tt:130,star:false},{n:"The Ugly Duckling",hi:30,hf:"2.5",w:20,st:4,co:8,dx:12,wi:14,it:10,ch:16,at:6,rg:8,rn:16,lk:20,tt:114,star:false},{n:"The Gingerbread Man",hi:36,hf:"3.0",w:15,st:4,co:8,dx:20,wi:10,it:8,ch:16,at:10,rg:6,rn:12,lk:20,tt:114,star:false}]},{name:"Justice League",division:"DC Division",conference:"Penned Conference",players:[{n:"Batman",hi:74,hf:"6.2",w:210,st:10,co:18,dx:14,wi:18,it:20,ch:14,at:16,rg:14,rn:8,lk:14,tt:146,star:false},{n:"Superman",hi:75,hf:"6.3",w:235,st:20,co:20,dx:20,wi:18,it:16,ch:18,at:20,rg:18,rn:18,lk:16,tt:184,star:true},{n:"Wonder woman",hi:72,hf:"6.0",w:165,st:18,co:18,dx:16,wi:14,it:14,ch:20,at:18,rg:16,rn:16,lk:16,tt:166,star:false},{n:"Green Lantern",hi:74,hf:"6.2",w:200,st:18,co:18,dx:16,wi:14,it:16,ch:16,at:16,rg:20,rn:10,lk:12,tt:156,star:false},{n:"Aquaman",hi:73,hf:"6.1",w:325,st:14,co:18,dx:16,wi:14,it:14,ch:16,at:16,rg:12,rn:12,lk:12,tt:144,star:false},{n:"Martian Manhunter",hi:79,hf:"6.6",w:300,st:20,co:18,dx:16,wi:18,it:20,ch:14,at:18,rg:16,rn:16,lk:12,tt:168,star:false},{n:"Apache Chief",hi:600,hf:"50.0",w:85000,st:14,co:16,dx:10,wi:12,it:10,ch:12,at:16,rg:10,rn:8,lk:12,tt:120,star:false},{n:"Plastic Man",hi:73,hf:"6.1",w:178,st:12,co:16,dx:14,wi:12,it:12,ch:16,at:12,rg:10,rn:14,lk:14,tt:132,star:false},{n:"Cyborg",hi:77,hf:"6.4",w:385,st:14,co:18,dx:14,wi:14,it:18,ch:12,at:16,rg:16,rn:10,lk:10,tt:142,star:false},{n:"The Flash",hi:72,hf:"6.0",w:195,st:16,co:14,dx:20,wi:14,it:16,ch:16,at:16,rg:10,rn:14,lk:14,tt:150,star:false},{n:"Shazaam",hi:72,hf:"6.0",w:215,st:18,co:18,dx:18,wi:16,it:14,ch:16,at:18,rg:14,rn:12,lk:14,tt:158,star:false}]},{name:"Batman Villains",division:"DC Division",conference:"Penned Conference",players:[{n:"Joker",hi:72,hf:"6.0",w:160,st:10,co:10,dx:10,wi:8,it:16,ch:20,at:12,rg:10,rn:8,lk:20,tt:124,star:true},{n:"Bane",hi:80,hf:"6.7",w:350,st:20,co:18,dx:10,wi:14,it:16,ch:10,at:16,rg:6,rn:8,lk:8,tt:126,star:false},{n:"Penguin",hi:65,hf:"5.4",w:175,st:8,co:12,dx:10,wi:14,it:18,ch:16,at:12,rg:10,rn:8,lk:16,tt:124,star:false},{n:"Catwoman",hi:67,hf:"5.6",w:125,st:10,co:12,dx:20,wi:16,it:14,ch:18,at:16,rg:10,rn:8,lk:18,tt:142,star:false},{n:"Riddler",hi:72,hf:"6.0",w:180,st:6,co:10,dx:10,wi:16,it:20,ch:14,at:10,rg:14,rn:6,lk:12,tt:118,star:false},{n:"Poison Ivy",hi:68,hf:"5.7",w:130,st:8,co:16,dx:14,wi:16,it:16,ch:18,at:16,rg:20,rn:18,lk:14,tt:156,star:false},{n:"Mr. Freeze",hi:70,hf:"5.8",w:200,st:14,co:18,dx:10,wi:14,it:20,ch:10,at:18,rg:20,rn:12,lk:8,tt:144,star:false},{n:"Scarecrow",hi:75,hf:"6.3",w:165,st:6,co:10,dx:12,wi:20,it:18,ch:12,at:14,rg:18,rn:6,lk:10,tt:126,star:false},{n:"Two-Face",hi:72,hf:"6.0",w:190,st:10,co:14,dx:12,wi:12,it:14,ch:14,at:16,rg:12,rn:8,lk:20,tt:132,star:false},{n:"Harley Quinn",hi:65,hf:"5.4",w:125,st:12,co:14,dx:18,wi:14,it:12,ch:18,at:16,rg:12,rn:10,lk:20,tt:146,star:false},{n:"Clayface",hi:96,hf:"8.0",w:1000,st:20,co:20,dx:14,wi:12,it:12,ch:10,at:20,rg:18,rn:20,lk:10,tt:156,star:false}]},{name:"DC Villains",division:"DC Division",conference:"Penned Conference",players:[{n:"Lex Luthor",hi:74,hf:"6.2",w:210,st:14,co:14,dx:8,wi:18,it:20,ch:16,at:12,rg:14,rn:4,lk:10,tt:130,star:true},{n:"Brainiac",hi:79,hf:"6.6",w:300,st:16,co:16,dx:12,wi:20,it:20,ch:10,at:18,rg:20,rn:16,lk:8,tt:156,star:false},{n:"Darkseid",hi:105,hf:"8.8",w:1815,st:20,co:20,dx:8,wi:18,it:18,ch:10,at:20,rg:18,rn:14,lk:12,tt:158,star:false},{n:"Deathstroke",hi:77,hf:"6.4",w:235,st:16,co:18,dx:18,wi:14,it:16,ch:10,at:18,rg:10,rn:12,lk:14,tt:146,star:false},{n:"Sinestro",hi:79,hf:"6.6",w:180,st:14,co:16,dx:14,wi:18,it:18,ch:16,at:18,rg:20,rn:12,lk:10,tt:156,star:false},{n:"Killer Croc",hi:89,hf:"7.4",w:686,st:10,co:18,dx:12,wi:6,it:6,ch:4,at:16,rg:4,rn:10,lk:6,tt:92,star:false},{n:"Doomsday",hi:101,hf:"8.4",w:900,st:18,co:20,dx:12,wi:4,it:4,ch:2,at:20,rg:8,rn:20,lk:8,tt:116,star:false},{n:"Lobo",hi:90,hf:"7.5",w:315,st:16,co:18,dx:12,wi:8,it:10,ch:8,at:18,rg:10,rn:18,lk:8,tt:126,star:false},{n:"Gorilla Grodd",hi:84,hf:"7.0",w:600,st:18,co:18,dx:10,wi:18,it:20,ch:12,at:18,rg:16,rn:10,lk:8,tt:148,star:false},{n:"Professor Zoom",hi:72,hf:"6.0",w:180,st:12,co:14,dx:20,wi:18,it:18,ch:12,at:18,rg:14,rn:18,lk:10,tt:154,star:false},{n:"General Zod",hi:76,hf:"6.3",w:250,st:20,co:20,dx:18,wi:14,it:14,ch:14,at:20,rg:18,rn:18,lk:10,tt:166,star:false}]},{name:"DC Heroes",division:"DC Division",conference:"Penned Conference",players:[{n:"Green Arrow",hi:73,hf:"6.1",w:195,st:8,co:14,dx:12,wi:16,it:14,ch:14,at:16,rg:20,rn:6,lk:10,tt:130,star:false},{n:"The Atom",hi:6,hf:"0.5",w:3,st:4,co:6,dx:18,wi:16,it:18,ch:12,at:12,rg:16,rn:4,lk:14,tt:120,star:false},{n:"Constantine",hi:74,hf:"6.2",w:180,st:6,co:10,dx:12,wi:18,it:18,ch:20,at:12,rg:18,rn:6,lk:16,tt:136,star:false},{n:"Deadshot",hi:73,hf:"6.1",w:195,st:8,co:14,dx:12,wi:14,it:14,ch:10,at:18,rg:20,rn:4,lk:8,tt:122,star:false},{n:"Doctor Fate",hi:75,hf:"6.3",w:210,st:18,co:18,dx:12,wi:20,it:20,ch:18,at:18,rg:20,rn:18,lk:14,tt:176,star:false},{n:"Black Adam",hi:75,hf:"6.3",w:250,st:20,co:20,dx:18,wi:16,it:14,ch:16,at:20,rg:18,rn:18,lk:12,tt:172,star:false},{n:"Hawkman",hi:73,hf:"6.1",w:195,st:10,co:16,dx:16,wi:14,it:14,ch:12,at:16,rg:12,rn:8,lk:8,tt:126,star:false},{n:"Swamp Thing",hi:84,hf:"7.0",w:500,st:16,co:18,dx:6,wi:16,it:14,ch:8,at:14,rg:10,rn:20,lk:10,tt:132,star:false},{n:"Nightwing",hi:71,hf:"5.9",w:175,st:8,co:14,dx:18,wi:16,it:16,ch:18,at:18,rg:14,rn:6,lk:12,tt:140,star:true},{n:"Supergirl",hi:66,hf:"5.5",w:125,st:20,co:20,dx:18,wi:14,it:12,ch:18,at:20,rg:20,rn:20,lk:14,tt:176,star:false},{n:"King Shark",hi:89,hf:"7.4",w:550,st:10,co:18,dx:14,wi:6,it:6,ch:4,at:16,rg:4,rn:10,lk:8,tt:96,star:false}]},{name:"Avengers",division:"Marvel Division",conference:"Penned Conference",players:[{n:"Captain America",hi:74,hf:"6.2",w:240,st:12,co:18,dx:16,wi:18,it:14,ch:20,at:16,rg:12,rn:12,lk:18,tt:156,star:true},{n:"Ironman",hi:73,hf:"6.1",w:225,st:16,co:18,dx:16,wi:16,it:20,ch:18,at:16,rg:18,rn:8,lk:14,tt:160,star:false},{n:"Thor",hi:78,hf:"6.5",w:640,st:20,co:20,dx:14,wi:14,it:14,ch:16,at:20,rg:16,rn:16,lk:14,tt:164,star:false},{n:"Black Widow",hi:65,hf:"5.4",w:132,st:12,co:14,dx:20,wi:16,it:16,ch:18,at:18,rg:14,rn:8,lk:16,tt:152,star:false},{n:"Hawkeye",hi:75,hf:"6.3",w:230,st:6,co:12,dx:12,wi:16,it:14,ch:14,at:16,rg:18,rn:4,lk:10,tt:122,star:false},{n:"The Incredible Hulk",hi:96,hf:"8.0",w:1400,st:18,co:20,dx:12,wi:6,it:8,ch:6,at:20,rg:8,rn:18,lk:16,tt:132,star:false},{n:"Spiderman",hi:70,hf:"5.8",w:167,st:14,co:16,dx:18,wi:16,it:18,ch:16,at:18,rg:14,rn:10,lk:16,tt:156,star:false},{n:"Dr. Strange",hi:74,hf:"6.2",w:185,st:20,co:16,dx:10,wi:20,it:20,ch:16,at:14,rg:18,rn:10,lk:14,tt:158,star:false},{n:"Black Panther",hi:72,hf:"6.0",w:200,st:12,co:18,dx:16,wi:16,it:16,ch:16,at:18,rg:12,rn:10,lk:12,tt:146,star:false},{n:"Ant-man",hi:72,hf:"6.0",w:190,st:10,co:12,dx:12,wi:12,it:16,ch:14,at:12,rg:10,rn:6,lk:10,tt:114,star:false},{n:"Vision",hi:75,hf:"6.3",w:300,st:18,co:18,dx:16,wi:18,it:18,ch:14,at:16,rg:16,rn:12,lk:10,tt:156,star:false}]},{name:"X-men",division:"Marvel Division",conference:"Penned Conference",players:[{n:"Professor Xavier",hi:68,hf:"5.7",w:190,st:6,co:12,dx:8,wi:20,it:20,ch:16,at:18,rg:20,rn:6,lk:10,tt:136,star:true},{n:"Wolverine",hi:63,hf:"5.3",w:300,st:14,co:20,dx:14,wi:14,it:12,ch:10,at:18,rg:4,rn:20,lk:14,tt:140,star:false},{n:"Beast (Hank McCoy)",hi:71,hf:"5.9",w:355,st:12,co:16,dx:14,wi:16,it:20,ch:14,at:16,rg:6,rn:10,lk:10,tt:134,star:false},{n:"Cyclops",hi:75,hf:"6.3",w:195,st:12,co:14,dx:14,wi:16,it:14,ch:14,at:18,rg:20,rn:6,lk:12,tt:140,star:false},{n:"Jean Grey",hi:67,hf:"5.6",w:115,st:8,co:12,dx:12,wi:18,it:20,ch:16,at:20,rg:20,rn:8,lk:12,tt:146,star:false},{n:"Storm",hi:70,hf:"5.8",w:127,st:10,co:14,dx:16,wi:18,it:16,ch:18,at:18,rg:20,rn:8,lk:12,tt:150,star:false},{n:"Colossus",hi:78,hf:"6.5",w:500,st:14,co:20,dx:8,wi:12,it:12,ch:12,at:18,rg:6,rn:10,lk:8,tt:120,star:false},{n:"Rogue",hi:68,hf:"5.7",w:120,st:18,co:18,dx:14,wi:14,it:12,ch:14,at:18,rg:10,rn:10,lk:14,tt:142,star:false},{n:"Nightcrawler",hi:69,hf:"5.8",w:161,st:12,co:14,dx:18,wi:14,it:14,ch:16,at:14,rg:10,rn:8,lk:12,tt:132,star:false},{n:"Gambit",hi:74,hf:"6.2",w:185,st:12,co:12,dx:14,wi:14,it:14,ch:18,at:16,rg:14,rn:6,lk:10,tt:130,star:false},{n:"Deadpool",hi:74,hf:"6.2",w:210,st:12,co:16,dx:14,wi:8,it:10,ch:18,at:18,rg:10,rn:20,lk:20,tt:146,star:false}]},{name:"Marvel Heroes",division:"Marvel Division",conference:"Penned Conference",players:[{n:"Ghost Rider",hi:74,hf:"6.2",w:220,st:18,co:18,dx:14,wi:10,it:10,ch:12,at:18,rg:12,rn:18,lk:12,tt:142,star:false},{n:"Daredevil",hi:72,hf:"6.0",w:200,st:8,co:14,dx:16,wi:16,it:14,ch:14,at:16,rg:6,rn:8,lk:12,tt:124,star:false},{n:"Silver Surfer",hi:74,hf:"6.2",w:225,st:20,co:20,dx:20,wi:18,it:18,ch:16,at:20,rg:20,rn:18,lk:10,tt:180,star:false},{n:"Punisher",hi:73,hf:"6.1",w:200,st:8,co:14,dx:12,wi:14,it:14,ch:10,at:16,rg:16,rn:6,lk:10,tt:120,star:false},{n:"Star-Lord",hi:74,hf:"6.2",w:185,st:10,co:12,dx:16,wi:14,it:16,ch:18,at:14,rg:18,rn:6,lk:14,tt:138,star:false},{n:"Groot",hi:276,hf:"23.0",w:8200,st:14,co:18,dx:6,wi:10,it:6,ch:12,at:14,rg:8,rn:18,lk:12,tt:118,star:false},{n:"Rocket Raccoon",hi:37,hf:"3.1",w:55,st:8,co:12,dx:14,wi:12,it:18,ch:14,at:14,rg:18,rn:6,lk:12,tt:128,star:false},{n:"Mr. Fantastic",hi:73,hf:"6.1",w:185,st:12,co:12,dx:10,wi:16,it:20,ch:14,at:12,rg:12,rn:8,lk:10,tt:126,star:true},{n:"Human Torch",hi:70,hf:"5.8",w:175,st:12,co:14,dx:16,wi:14,it:14,ch:16,at:18,rg:20,rn:10,lk:12,tt:146,star:false},{n:"Thing (Ben Grimm)",hi:72,hf:"6.0",w:500,st:14,co:20,dx:8,wi:12,it:12,ch:10,at:18,rg:6,rn:10,lk:10,tt:120,star:false},{n:"Invisible Woman",hi:68,hf:"5.7",w:125,st:8,co:14,dx:14,wi:18,it:16,ch:18,at:18,rg:20,rn:12,lk:12,tt:150,star:false}]},{name:"Marvel Villains",division:"Marvel Division",conference:"Penned Conference",players:[{n:"Dr. Doom",hi:74,hf:"6.2",w:225,st:18,co:18,dx:10,wi:16,it:20,ch:14,at:16,rg:16,rn:10,lk:12,tt:150,star:false},{n:"Thanos",hi:79,hf:"6.6",w:985,st:20,co:20,dx:10,wi:18,it:18,ch:12,at:20,rg:18,rn:14,lk:12,tt:162,star:true},{n:"Ultron",hi:72,hf:"6.0",w:575,st:18,co:20,dx:14,wi:14,it:20,ch:10,at:18,rg:16,rn:14,lk:10,tt:154,star:false},{n:"Magneto",hi:74,hf:"6.2",w:190,st:20,co:18,dx:12,wi:18,it:20,ch:16,at:16,rg:18,rn:8,lk:12,tt:158,star:false},{n:"Venom",hi:75,hf:"6.3",w:580,st:14,co:18,dx:14,wi:8,it:10,ch:8,at:18,rg:8,rn:16,lk:10,tt:124,star:false},{n:"Loki",hi:76,hf:"6.3",w:525,st:18,co:14,dx:12,wi:14,it:20,ch:18,at:16,rg:14,rn:10,lk:12,tt:148,star:false},{n:"Apocalypse",hi:84,hf:"7.0",w:700,st:20,co:20,dx:10,wi:14,it:16,ch:12,at:20,rg:16,rn:16,lk:10,tt:154,star:false},{n:"Juggernaut",hi:113,hf:"9.4",w:1900,st:16,co:20,dx:10,wi:6,it:8,ch:6,at:20,rg:6,rn:12,lk:10,tt:114,star:false},{n:"Dr. Octopus",hi:69,hf:"5.8",w:245,st:12,co:14,dx:10,wi:12,it:20,ch:10,at:14,rg:12,rn:6,lk:10,tt:120,star:false},{n:"Winter Soldier",hi:73,hf:"6.1",w:260,st:10,co:16,dx:14,wi:12,it:14,ch:10,at:16,rg:16,rn:8,lk:10,tt:126,star:false},{n:"Scarlet Witch",hi:65,hf:"5.4",w:132,st:8,co:14,dx:14,wi:18,it:18,ch:16,at:20,rg:20,rn:10,lk:16,tt:154,star:false}]},{name:"Disney Characters",division:"Animated Division",conference:"Filmed Conference",players:[{n:"Mickey Mouse",hi:27,hf:"2.3",w:23,st:6,co:8,dx:10,wi:12,it:12,ch:20,at:6,rg:6,rn:6,lk:18,tt:104,star:true},{n:"The Genie",hi:144,hf:"12.0",w:1000,st:20,co:16,dx:16,wi:14,it:16,ch:20,at:16,rg:20,rn:20,lk:18,tt:176,star:false},{n:"Elsa",hi:67,hf:"5.6",w:120,st:6,co:12,dx:10,wi:18,it:16,ch:18,at:18,rg:20,rn:10,lk:14,tt:142,star:false},{n:"Maui",hi:84,hf:"7.0",w:450,st:14,co:16,dx:12,wi:14,it:14,ch:18,at:16,rg:10,rn:10,lk:14,tt:138,star:false},{n:"Simba",hi:108,hf:"9.0",w:643,st:8,co:16,dx:8,wi:12,it:10,ch:14,at:16,rg:4,rn:8,lk:14,tt:110,star:false},{n:"Stitch",hi:36,hf:"3.0",w:22,st:14,co:18,dx:18,wi:12,it:14,ch:16,at:18,rg:12,rn:14,lk:16,tt:152,star:false},{n:"Mulan",hi:65,hf:"5.4",w:125,st:10,co:14,dx:18,wi:16,it:14,ch:16,at:18,rg:12,rn:6,lk:14,tt:138,star:false},{n:"Wreck-it Ralph",hi:108,hf:"9.0",w:643,st:8,co:16,dx:8,wi:12,it:10,ch:14,at:16,rg:4,rn:8,lk:14,tt:110,star:false},{n:"Peter Pan",hi:63,hf:"5.3",w:90,st:10,co:8,dx:18,wi:14,it:12,ch:20,at:10,rg:10,rn:8,lk:16,tt:126,star:false},{n:"Beast",hi:96,hf:"8.0",w:600,st:8,co:16,dx:10,wi:12,it:12,ch:10,at:14,rg:4,rn:10,lk:14,tt:110,star:false},{n:"Tarzan",hi:74,hf:"6.2",w:190,st:18,co:18,dx:18,wi:16,it:12,ch:16,at:18,rg:8,rn:10,lk:18,tt:152,star:false}]},{name:"Dragonball",division:"Animated Division",conference:"Filmed Conference",players:[{n:"Goku",hi:69,hf:"5.8",w:137,st:20,co:18,dx:20,wi:12,it:10,ch:14,at:20,rg:14,rn:16,lk:14,tt:158,star:true},{n:"Vegeta",hi:65,hf:"5.4",w:123,st:20,co:18,dx:20,wi:12,it:12,ch:10,at:20,rg:14,rn:14,lk:12,tt:152,star:false},{n:"Gohan",hi:69,hf:"5.8",w:145,st:18,co:18,dx:18,wi:16,it:16,ch:16,at:20,rg:16,rn:14,lk:14,tt:166,star:false},{n:"Piccolo",hi:74,hf:"6.2",w:220,st:18,co:20,dx:16,wi:18,it:16,ch:12,at:18,rg:18,rn:18,lk:10,tt:164,star:false},{n:"Frieza",hi:60,hf:"5.0",w:55,st:20,co:18,dx:20,wi:18,it:20,ch:14,at:20,rg:20,rn:20,lk:12,tt:182,star:false},{n:"Trunks",hi:67,hf:"5.6",w:132,st:18,co:16,dx:18,wi:14,it:16,ch:16,at:18,rg:16,rn:10,lk:14,tt:156,star:false},{n:"Krillin",hi:60,hf:"5.0",w:115,st:14,co:14,dx:18,wi:16,it:16,ch:14,at:16,rg:16,rn:8,lk:16,tt:148,star:false},{n:"Majin Buu",hi:57,hf:"4.8",w:120,st:20,co:20,dx:16,wi:10,it:8,ch:12,at:20,rg:18,rn:20,lk:16,tt:160,star:false},{n:"Cell",hi:84,hf:"7.0",w:260,st:20,co:20,dx:18,wi:16,it:20,ch:14,at:20,rg:20,rn:20,lk:10,tt:178,star:false},{n:"Android 18",hi:67,hf:"5.6",w:132,st:16,co:18,dx:20,wi:16,it:16,ch:16,at:18,rg:18,rn:14,lk:12,tt:164,star:false},{n:"Tien Shinhan",hi:73,hf:"6.1",w:165,st:16,co:16,dx:18,wi:18,it:14,ch:10,at:18,rg:18,rn:8,lk:12,tt:148,star:false}]},{name:"Looney Tunes",division:"Animated Division",conference:"Filmed Conference",players:[{n:"Bugs Bunny",hi:44,hf:"3.7",w:35,st:14,co:10,dx:16,wi:18,it:16,ch:20,at:10,rg:10,rn:10,lk:20,tt:144,star:true},{n:"Daffy Duck",hi:30,hf:"2.5",w:8,st:6,co:12,dx:16,wi:6,it:14,ch:18,at:16,rg:20,rn:8,lk:20,tt:136,star:false},{n:"Porky Pig",hi:36,hf:"3.0",w:80,st:6,co:12,dx:10,wi:12,it:10,ch:18,at:6,rg:4,rn:10,lk:18,tt:106,star:false},{n:"Foghorn Leghorn",hi:60,hf:"5.0",w:180,st:14,co:16,dx:10,wi:8,it:6,ch:18,at:16,rg:4,rn:10,lk:16,tt:118,star:false},{n:"Wile E. Coyote",hi:46,hf:"3.8",w:35,st:8,co:6,dx:14,wi:4,it:14,ch:8,at:6,rg:12,rn:20,lk:20,tt:112,star:false},{n:"Roadrunner",hi:24,hf:"2.0",w:8,st:6,co:6,dx:20,wi:10,it:8,ch:12,at:4,rg:4,rn:10,lk:20,tt:100,star:false},{n:"Yosemite Sam",hi:48,hf:"4.0",w:75,st:12,co:10,dx:14,wi:6,it:8,ch:18,at:12,rg:16,rn:8,lk:18,tt:122,star:false},{n:"Marvin the Martian",hi:36,hf:"3.0",w:30,st:16,co:14,dx:12,wi:12,it:18,ch:10,at:12,rg:20,rn:6,lk:14,tt:134,star:false},{n:"Tasmanian Devil",hi:44,hf:"3.7",w:130,st:18,co:14,dx:16,wi:4,it:4,ch:8,at:14,rg:4,rn:8,lk:10,tt:100,star:false},{n:"Elmer Fudd",hi:42,hf:"3.5",w:70,st:10,co:10,dx:10,wi:8,it:8,ch:12,at:10,rg:16,rn:8,lk:16,tt:108,star:false},{n:"Speedy Gonzales",hi:24,hf:"2.0",w:20,st:6,co:6,dx:20,wi:12,it:12,ch:16,at:6,rg:6,rn:6,lk:16,tt:106,star:false}]},{name:"Cartoons",division:"Animated Division",conference:"Filmed Conference",players:[{n:"Kung Fu Panda (Po)",hi:75,hf:"6.3",w:260,st:18,co:20,dx:14,wi:16,it:12,ch:20,at:20,rg:8,rn:16,lk:18,tt:162,star:false},{n:"Popeye",hi:66,hf:"5.5",w:158,st:14,co:16,dx:12,wi:10,it:10,ch:12,at:18,rg:8,rn:12,lk:16,tt:128,star:false},{n:"He-Man",hi:72,hf:"6.0",w:220,st:20,co:20,dx:18,wi:16,it:12,ch:18,at:20,rg:8,rn:16,lk:16,tt:164,star:false},{n:"Inspector Gadget",hi:72,hf:"6.0",w:200,st:10,co:12,dx:10,wi:6,it:8,ch:12,at:10,rg:12,rn:6,lk:14,tt:100,star:false},{n:"Mighty Mouse",hi:6,hf:"0.5",w:1,st:16,co:14,dx:18,wi:10,it:10,ch:14,at:16,rg:8,rn:10,lk:14,tt:130,star:false},{n:"Kim Possible",hi:64,hf:"5.3",w:115,st:8,co:12,dx:20,wi:16,it:16,ch:18,at:14,rg:8,rn:8,lk:16,tt:136,star:false},{n:"Leonardo",hi:62,hf:"5.2",w:180,st:8,co:16,dx:16,wi:16,it:14,ch:14,at:16,rg:8,rn:8,lk:12,tt:128,star:false},{n:"Michelangelo",hi:62,hf:"5.2",w:180,st:8,co:16,dx:16,wi:10,it:10,ch:18,at:14,rg:8,rn:8,lk:12,tt:120,star:false},{n:"Donatello",hi:62,hf:"5.2",w:180,st:8,co:16,dx:14,wi:14,it:20,ch:12,at:14,rg:10,rn:8,lk:10,tt:126,star:false},{n:"Raphael",hi:62,hf:"5.2",w:180,st:8,co:16,dx:16,wi:10,it:10,ch:12,at:16,rg:8,rn:8,lk:10,tt:114,star:false},{n:"Captain Planet",hi:76,hf:"6.3",w:210,st:20,co:16,dx:18,wi:16,it:14,ch:18,at:16,rg:18,rn:16,lk:16,tt:168,star:true}]},{name:"Movie Monsters",division:"Entertainment Division",conference:"Filmed Conference",players:[{n:"Count Dracula",hi:74,hf:"6.2",w:190,st:16,co:16,dx:14,wi:16,it:18,ch:18,at:16,rg:10,rn:14,lk:12,tt:150,star:true},{n:"Frankenstein's Monster",hi:96,hf:"8.0",w:500,st:8,co:16,dx:6,wi:6,it:6,ch:4,at:14,rg:4,rn:14,lk:8,tt:86,star:false},{n:"The Headless Horseman",hi:78,hf:"6.5",w:220,st:14,co:16,dx:16,wi:8,it:6,ch:4,at:16,rg:10,rn:14,lk:14,tt:118,star:false},{n:"Stay Puft Marshmallow Man",hi:1344,hf:"112.0",w:3870000,st:14,co:16,dx:4,wi:2,it:2,ch:6,at:16,rg:8,rn:8,lk:12,tt:88,star:false},{n:"Pennywise",hi:78,hf:"6.5",w:180,st:10,co:14,dx:14,wi:18,it:18,ch:20,at:20,rg:20,rn:20,lk:18,tt:172,star:false},{n:"Freddy Krueger",hi:69,hf:"5.8",w:175,st:16,co:16,dx:10,wi:14,it:14,ch:14,at:14,rg:8,rn:18,lk:14,tt:138,star:false},{n:"Jason Voorhees",hi:77,hf:"6.4",w:260,st:12,co:18,dx:8,wi:4,it:4,ch:2,at:16,rg:4,rn:18,lk:14,tt:100,star:false},{n:"Godzilla",hi:4728,hf:"394.0",w:99000000,st:20,co:20,dx:6,wi:6,it:6,ch:6,at:20,rg:14,rn:20,lk:14,tt:132,star:false},{n:"King Kong",hi:720,hf:"60.0",w:100000,st:14,co:18,dx:10,wi:8,it:8,ch:8,at:18,rg:8,rn:10,lk:14,tt:116,star:false},{n:"Wolf-man",hi:84,hf:"7.0",w:400,st:10,co:16,dx:16,wi:8,it:6,ch:4,at:16,rg:4,rn:14,lk:8,tt:102,star:false},{n:"Beetlejuice",hi:69,hf:"5.8",w:160,st:14,co:14,dx:10,wi:6,it:12,ch:18,at:10,rg:10,rn:12,lk:14,tt:120,star:false}]},{name:"WWE",division:"Entertainment Division",conference:"Filmed Conference",players:[{n:"The Undertaker",hi:82,hf:"6.8",w:309,st:18,co:20,dx:10,wi:16,it:14,ch:20,at:20,rg:8,rn:16,lk:18,tt:160,star:false},{n:"John Cena",hi:73,hf:"6.1",w:251,st:18,co:18,dx:16,wi:14,it:14,ch:20,at:18,rg:6,rn:12,lk:18,tt:154,star:false},{n:"Hulk Hogan",hi:76,hf:"6.3",w:302,st:18,co:18,dx:10,wi:14,it:12,ch:20,at:18,rg:4,rn:14,lk:18,tt:146,star:true},{n:"Andre the Giant",hi:86,hf:"7.2",w:500,st:6,co:16,dx:8,wi:10,it:8,ch:16,at:14,rg:4,rn:8,lk:12,tt:102,star:false},{n:"The Ultimate Warrior",hi:74,hf:"6.2",w:280,st:20,co:18,dx:14,wi:8,it:8,ch:18,at:20,rg:4,rn:12,lk:14,tt:136,star:false},{n:"Ric Flair",hi:73,hf:"6.1",w:243,st:10,co:14,dx:12,wi:18,it:16,ch:20,at:14,rg:4,rn:12,lk:20,tt:140,star:false},{n:"Stone Cold Steve Austin",hi:74,hf:"6.2",w:252,st:18,co:20,dx:12,wi:16,it:14,ch:20,at:20,rg:4,rn:16,lk:16,tt:156,star:false},{n:"The Rock",hi:77,hf:"6.4",w:260,st:18,co:18,dx:14,wi:16,it:16,ch:20,at:18,rg:6,rn:12,lk:18,tt:156,star:false},{n:"Macho Man Randy Savage",hi:71,hf:"5.9",w:237,st:16,co:16,dx:16,wi:12,it:10,ch:20,at:18,rg:6,rn:12,lk:18,tt:144,star:false},{n:"Triple H",hi:76,hf:"6.3",w:255,st:18,co:18,dx:12,wi:18,it:16,ch:18,at:20,rg:4,rn:14,lk:14,tt:152,star:false},{n:"Kane",hi:81,hf:"6.8",w:323,st:20,co:20,dx:8,wi:12,it:10,ch:16,at:20,rg:4,rn:16,lk:12,tt:138,star:false}]},{name:"Movie Heroes",division:"Entertainment Division",conference:"Filmed Conference",players:[{n:"Indiana Jones",hi:73,hf:"6.1",w:185,st:4,co:14,dx:12,wi:16,it:18,ch:16,at:14,rg:12,rn:8,lk:20,tt:134,star:false},{n:"Neo",hi:73,hf:"6.1",w:185,st:16,co:18,dx:18,wi:16,it:18,ch:14,at:16,rg:12,rn:10,lk:16,tt:154,star:false},{n:"Leonidas",hi:74,hf:"6.2",w:220,st:16,co:20,dx:14,wi:16,it:12,ch:14,at:18,rg:14,rn:18,lk:8,tt:150,star:true},{n:"Falcor",hi:720,hf:"60.0",w:20000,st:16,co:14,dx:16,wi:18,it:16,ch:20,at:12,rg:14,rn:12,lk:16,tt:154,star:false},{n:"Rocky Balboa",hi:71,hf:"5.9",w:220,st:6,co:12,dx:10,wi:12,it:10,ch:16,at:12,rg:4,rn:12,lk:16,tt:110,star:false},{n:"Rambo",hi:70,hf:"5.8",w:200,st:8,co:14,dx:12,wi:12,it:12,ch:10,at:16,rg:16,rn:8,lk:14,tt:122,star:false},{n:"Zorro",hi:72,hf:"6.0",w:185,st:6,co:14,dx:14,wi:16,it:14,ch:18,at:14,rg:10,rn:6,lk:10,tt:122,star:false},{n:"Forrest Gump",hi:73,hf:"6.1",w:190,st:8,co:18,dx:10,wi:12,it:8,ch:16,at:18,rg:8,rn:10,lk:6,tt:114,star:false},{n:"Beatrix Kiddo",hi:66,hf:"5.5",w:115,st:8,co:14,dx:18,wi:14,it:12,ch:12,at:18,rg:14,rn:18,lk:6,tt:134,star:false},{n:"John Wick",hi:73,hf:"6.1",w:185,st:8,co:16,dx:14,wi:16,it:14,ch:12,at:18,rg:16,rn:8,lk:18,tt:140,star:false},{n:"William Wallace",hi:78,hf:"6.5",w:230,st:16,co:20,dx:12,wi:16,it:10,ch:18,at:16,rg:14,rn:18,lk:8,tt:148,star:false}]},{name:"Commercial Mascots",division:"Entertainment Division",conference:"Filmed Conference",players:[{n:"Ronald McDonald",hi:72,hf:"6.0",w:190,st:8,co:12,dx:14,wi:12,it:14,ch:20,at:10,rg:14,rn:8,lk:18,tt:130,star:true},{n:"Burger King",hi:78,hf:"6.5",w:250,st:12,co:16,dx:10,wi:10,it:12,ch:18,at:14,rg:10,rn:10,lk:16,tt:128,star:false},{n:"Energizer Bunny",hi:48,hf:"4.0",w:70,st:8,co:20,dx:20,wi:8,it:6,ch:16,at:12,rg:8,rn:20,lk:20,tt:138,star:false},{n:"Jolly Green Giant",hi:336,hf:"28.0",w:2500,st:20,co:20,dx:6,wi:12,it:10,ch:18,at:18,rg:12,rn:14,lk:14,tt:144,star:false},{n:"Kool-Aid Man",hi:78,hf:"6.5",w:880,st:8,co:18,dx:8,wi:6,it:4,ch:18,at:14,rg:6,rn:10,lk:20,tt:112,star:false},{n:"Lucky the Leprechaun",hi:36,hf:"3.0",w:65,st:4,co:8,dx:18,wi:16,it:14,ch:18,at:8,rg:16,rn:10,lk:20,tt:132,star:false},{n:"Tony the Tiger",hi:84,hf:"7.0",w:350,st:18,co:18,dx:16,wi:10,it:10,ch:20,at:18,rg:8,rn:12,lk:14,tt:144,star:false},{n:"Mr. Clean",hi:72,hf:"6.0",w:210,st:18,co:20,dx:10,wi:12,it:12,ch:18,at:16,rg:10,rn:18,lk:14,tt:148,star:false},{n:"GEICO Gecko",hi:24,hf:"2.0",w:12,st:4,co:8,dx:18,wi:14,it:16,ch:20,at:6,rg:14,rn:8,lk:18,tt:126,star:false},{n:"Mr. Peanut",hi:60,hf:"5.0",w:140,st:6,co:12,dx:12,wi:16,it:18,ch:20,at:8,rg:14,rn:8,lk:20,tt:134,star:false},{n:"Chester Cheetah",hi:72,hf:"6.0",w:180,st:10,co:12,dx:20,wi:10,it:12,ch:20,at:12,rg:10,rn:8,lk:10,tt:124,star:false}]},{name:"Aliens",division:"Space Division",conference:"Filmed Conference",players:[{n:"Xenomorph",hi:84,hf:"7.0",w:350,st:16,co:18,dx:18,wi:8,it:10,ch:4,at:18,rg:8,rn:14,lk:12,tt:126,star:false},{n:"Predator",hi:87,hf:"7.3",w:440,st:12,co:18,dx:14,wi:14,it:14,ch:6,at:18,rg:16,rn:10,lk:8,tt:130,star:false},{n:"E.T.",hi:42,hf:"3.5",w:70,st:4,co:2,dx:10,wi:18,it:16,ch:18,at:4,rg:14,rn:8,lk:16,tt:110,star:false},{n:"Dalek",hi:72,hf:"6.0",w:350,st:18,co:20,dx:4,wi:18,it:20,ch:6,at:20,rg:20,rn:10,lk:10,tt:146,star:false},{n:"Alf",hi:40,hf:"3.3",w:45,st:6,co:10,dx:12,wi:10,it:14,ch:20,at:6,rg:4,rn:8,lk:18,tt:108,star:false},{n:"Na'vi",hi:108,hf:"9.0",w:250,st:14,co:16,dx:14,wi:14,it:10,ch:14,at:14,rg:8,rn:10,lk:12,tt:126,star:false},{n:"Zoidberg",hi:60,hf:"5.0",w:130,st:8,co:12,dx:14,wi:8,it:8,ch:14,at:10,rg:6,rn:12,lk:18,tt:110,star:false},{n:"Invader Zim",hi:48,hf:"4.0",w:70,st:6,co:10,dx:16,wi:14,it:18,ch:12,at:8,rg:14,rn:8,lk:16,tt:122,star:false},{n:"Ben 10",hi:60,hf:"5.0",w:110,st:12,co:14,dx:16,wi:14,it:16,ch:18,at:20,rg:20,rn:14,lk:16,tt:160,star:false},{n:"Cthulhu",hi:1200,hf:"100.0",w:10000000,st:20,co:20,dx:12,wi:20,it:20,ch:18,at:20,rg:20,rn:20,lk:16,tt:186,star:true},{n:"Blue Meanie",hi:72,hf:"6.0",w:180,st:10,co:14,dx:14,wi:8,it:10,ch:16,at:14,rg:12,rn:10,lk:16,tt:124,star:false}]},{name:"Star Wars",division:"Space Division",conference:"Filmed Conference",players:[{n:"Darth Vader",hi:79,hf:"6.6",w:330,st:16,co:18,dx:10,wi:14,it:18,ch:14,at:18,rg:16,rn:8,lk:12,tt:144,star:false},{n:"Yoda",hi:26,hf:"2.2",w:38,st:20,co:18,dx:12,wi:20,it:20,ch:18,at:16,rg:14,rn:12,lk:16,tt:166,star:true},{n:"Luke Skywalker",hi:70,hf:"5.8",w:170,st:10,co:14,dx:16,wi:18,it:16,ch:18,at:18,rg:18,rn:8,lk:16,tt:152,star:false},{n:"Han Solo",hi:72,hf:"6.0",w:176,st:8,co:14,dx:14,wi:14,it:16,ch:20,at:14,rg:16,rn:6,lk:18,tt:140,star:false},{n:"Chewbacca",hi:87,hf:"7.3",w:440,st:6,co:14,dx:10,wi:12,it:12,ch:10,at:14,rg:12,rn:8,lk:12,tt:110,star:false},{n:"Obi-Wan Kenobi",hi:71,hf:"5.9",w:181,st:10,co:16,dx:16,wi:20,it:18,ch:18,at:18,rg:16,rn:10,lk:14,tt:156,star:false},{n:"Mace Windu",hi:75,hf:"6.3",w:185,st:12,co:18,dx:18,wi:18,it:16,ch:16,at:20,rg:16,rn:10,lk:12,tt:156,star:false},{n:"Boba Fett",hi:72,hf:"6.0",w:200,st:8,co:16,dx:14,wi:14,it:14,ch:10,at:14,rg:18,rn:6,lk:12,tt:126,star:false},{n:"Jar Jar Binks",hi:77,hf:"6.4",w:190,st:6,co:10,dx:8,wi:6,it:6,ch:14,at:6,rg:4,rn:4,lk:20,tt:84,star:false},{n:"General Grievous",hi:85,hf:"7.1",w:1590,st:18,co:18,dx:18,wi:8,it:10,ch:6,at:20,rg:10,rn:12,lk:8,tt:128,star:false},{n:"Kylo Ren",hi:74,hf:"6.2",w:190,st:14,co:16,dx:16,wi:14,it:14,ch:16,at:18,rg:16,rn:8,lk:10,tt:142,star:false}]},{name:"Star Trek",division:"Space Division",conference:"Filmed Conference",players:[{n:"Captain Jean-Luc Picard",hi:70,hf:"5.8",w:175,st:6,co:10,dx:8,wi:20,it:18,ch:20,at:8,rg:10,rn:4,lk:18,tt:122,star:false},{n:"Spock",hi:72,hf:"6.0",w:180,st:8,co:12,dx:10,wi:20,it:20,ch:10,at:10,rg:16,rn:8,lk:16,tt:130,star:false},{n:"Benjamin Sisko",hi:74,hf:"6.2",w:200,st:12,co:16,dx:12,wi:18,it:16,ch:20,at:14,rg:14,rn:8,lk:16,tt:146,star:false},{n:"Captain James T. Kirk",hi:69,hf:"5.8",w:170,st:10,co:14,dx:16,wi:16,it:14,ch:20,at:14,rg:10,rn:6,lk:18,tt:138,star:true},{n:"Worf",hi:78,hf:"6.5",w:230,st:18,co:20,dx:14,wi:12,it:10,ch:12,at:18,rg:8,rn:10,lk:10,tt:132,star:false},{n:"Data",hi:74,hf:"6.2",w:190,st:20,co:20,dx:18,wi:16,it:20,ch:8,at:18,rg:14,rn:20,lk:12,tt:166,star:false},{n:"Odo",hi:74,hf:"6.2",w:190,st:16,co:18,dx:16,wi:18,it:18,ch:12,at:16,rg:12,rn:20,lk:14,tt:160,star:false},{n:"Seven of Nine",hi:71,hf:"5.9",w:170,st:16,co:18,dx:16,wi:18,it:20,ch:12,at:18,rg:14,rn:16,lk:10,tt:158,star:false},{n:"Leonard \"Bones\" McCoy",hi:70,hf:"5.8",w:165,st:6,co:10,dx:8,wi:18,it:20,ch:14,at:6,rg:8,rn:8,lk:16,tt:114,star:false},{n:"Montgomery \"Scotty\" Scott",hi:68,hf:"5.7",w:180,st:8,co:12,dx:8,wi:16,it:20,ch:16,at:8,rg:18,rn:6,lk:14,tt:126,star:false},{n:"Kang",hi:78,hf:"6.5",w:240,st:18,co:20,dx:14,wi:14,it:12,ch:16,at:18,rg:10,rn:10,lk:12,tt:144,star:false}]},{name:"Robots",division:"Space Division",conference:"Filmed Conference",players:[{n:"T-800",hi:76,hf:"6.3",w:400,st:18,co:20,dx:10,wi:14,it:16,ch:6,at:18,rg:18,rn:10,lk:10,tt:140,star:false},{n:"Iron Giant",hi:600,hf:"50.0",w:50000,st:16,co:20,dx:8,wi:12,it:10,ch:12,at:18,rg:16,rn:10,lk:16,tt:138,star:false},{n:"T-1000",hi:73,hf:"6.1",w:350,st:14,co:20,dx:14,wi:10,it:12,ch:8,at:16,rg:8,rn:20,lk:10,tt:132,star:false},{n:"Robo-Cop",hi:76,hf:"6.3",w:800,st:10,co:20,dx:8,wi:14,it:14,ch:8,at:16,rg:16,rn:8,lk:14,tt:128,star:false},{n:"Megazord",hi:1560,hf:"130.0",w:172000,st:18,co:20,dx:6,wi:10,it:10,ch:10,at:18,rg:14,rn:6,lk:14,tt:126,star:false},{n:"Megatron",hi:264,hf:"22.0",w:90000,st:18,co:20,dx:12,wi:14,it:18,ch:12,at:20,rg:18,rn:10,lk:12,tt:154,star:false},{n:"Optimus Prime",hi:264,hf:"22.0",w:50000,st:18,co:20,dx:12,wi:18,it:18,ch:18,at:18,rg:16,rn:12,lk:18,tt:168,star:true},{n:"Bender Bending Rodriguez",hi:72,hf:"6.0",w:500,st:8,co:16,dx:10,wi:4,it:12,ch:14,at:12,rg:8,rn:10,lk:16,tt:110,star:false},{n:"Voltron",hi:2400,hf:"200.0",w:9000000,st:20,co:20,dx:8,wi:12,it:12,ch:12,at:20,rg:18,rn:8,lk:12,tt:142,star:false},{n:"Baymax",hi:72,hf:"6.0",w:1100,st:12,co:20,dx:6,wi:18,it:16,ch:18,at:8,rg:6,rn:18,lk:14,tt:136,star:false},{n:"Mega Man",hi:52,hf:"4.3",w:230,st:14,co:16,dx:14,wi:12,it:16,ch:12,at:16,rg:16,rn:8,lk:12,tt:136,star:false}]},{name:"Video Games",division:"Console Division",conference:"Filmed Conference",players:[{n:"Link",hi:67,hf:"5.6",w:150,st:12,co:16,dx:14,wi:16,it:14,ch:14,at:16,rg:14,rn:10,lk:14,tt:140,star:false},{n:"Princess Zelda",hi:65,hf:"5.4",w:115,st:8,co:12,dx:10,wi:20,it:18,ch:18,at:14,rg:20,rn:14,lk:16,tt:150,star:true},{n:"Donkey Kong",hi:61,hf:"5.1",w:800,st:16,co:16,dx:10,wi:8,it:8,ch:12,at:16,rg:6,rn:8,lk:12,tt:112,star:false},{n:"Diddy Kong",hi:48,hf:"4.0",w:61,st:10,co:10,dx:18,wi:10,it:10,ch:14,at:10,rg:8,rn:6,lk:12,tt:108,star:false},{n:"Star Fox",hi:68,hf:"5.7",w:140,st:10,co:12,dx:20,wi:16,it:18,ch:16,at:14,rg:20,rn:8,lk:14,tt:148,star:false},{n:"Little Mac",hi:67,hf:"5.6",w:107,st:8,co:12,dx:18,wi:12,it:10,ch:12,at:16,rg:4,rn:8,lk:14,tt:114,star:false},{n:"Laura Croft",hi:67,hf:"5.6",w:121,st:12,co:16,dx:20,wi:18,it:18,ch:16,at:18,rg:20,rn:8,lk:16,tt:130,star:false},{n:"Earthworm Jim",hi:60,hf:"5.0",w:40,st:10,co:12,dx:12,wi:8,it:8,ch:10,at:14,rg:16,rn:8,lk:16,tt:114,star:false},{n:"Master Chief",hi:86,hf:"7.2",w:450,st:10,co:20,dx:14,wi:16,it:16,ch:12,at:18,rg:18,rn:12,lk:18,tt:154,star:false},{n:"Kratos",hi:76,hf:"6.3",w:284,st:16,co:20,dx:12,wi:14,it:12,ch:10,at:20,rg:10,rn:14,lk:12,tt:140,star:false},{n:"Crash Bandicoot",hi:60,hf:"5.0",w:138,st:6,co:12,dx:16,wi:8,it:8,ch:14,at:12,rg:8,rn:8,lk:14,tt:106,star:false}]},{name:"Mushroom Kingdom",division:"Console Division",conference:"Filmed Conference",players:[{n:"Mario Mario",hi:61,hf:"5.1",w:198,st:10,co:12,dx:14,wi:12,it:12,ch:16,at:12,rg:8,rn:8,lk:16,tt:120,star:false},{n:"Luigi Mario",hi:69,hf:"5.8",w:170,st:8,co:10,dx:14,wi:12,it:12,ch:14,at:10,rg:8,rn:6,lk:14,tt:108,star:false},{n:"Captain Toad",hi:30,hf:"2.5",w:55,st:4,co:10,dx:6,wi:14,it:12,ch:14,at:6,rg:6,rn:4,lk:12,tt:88,star:false},{n:"Princess Peach",hi:65,hf:"5.4",w:110,st:8,co:12,dx:14,wi:16,it:14,ch:20,at:12,rg:14,rn:10,lk:18,tt:138,star:true},{n:"Daisy",hi:65,hf:"5.4",w:112,st:10,co:14,dx:16,wi:12,it:10,ch:18,at:14,rg:12,rn:10,lk:16,tt:132,star:false},{n:"Yoshi",hi:42,hf:"3.5",w:130,st:8,co:12,dx:16,wi:10,it:8,ch:16,at:10,rg:8,rn:8,lk:14,tt:110,star:false},{n:"Bowser",hi:104,hf:"8.7",w:1400,st:14,co:20,dx:8,wi:8,it:10,ch:10,at:18,rg:10,rn:12,lk:14,tt:124,star:false},{n:"Bowser Jr.",hi:55,hf:"4.6",w:130,st:10,co:14,dx:14,wi:10,it:16,ch:12,at:14,rg:14,rn:10,lk:14,tt:128,star:false},{n:"Wario",hi:67,hf:"5.6",w:308,st:6,co:14,dx:8,wi:6,it:6,ch:6,at:14,rg:4,rn:8,lk:10,tt:82,star:false},{n:"Waluigi",hi:91,hf:"7.6",w:152,st:4,co:8,dx:14,wi:6,it:6,ch:8,at:8,rg:6,rn:4,lk:10,tt:74,star:false},{n:"Rosalina",hi:75,hf:"6.3",w:150,st:10,co:16,dx:12,wi:20,it:20,ch:18,at:16,rg:20,rn:18,lk:18,tt:168,star:false}]},{name:"Pokemon",division:"Console Division",conference:"Filmed Conference",players:[{n:"Pikachu",hi:16,hf:"1.3",w:13,st:12,co:10,dx:16,wi:10,it:10,ch:18,at:12,rg:12,rn:6,lk:14,tt:120,star:false},{n:"Charizard",hi:67,hf:"5.6",w:199,st:16,co:16,dx:14,wi:10,it:10,ch:14,at:18,rg:18,rn:10,lk:12,tt:138,star:false},{n:"Mewtwo",hi:79,hf:"6.6",w:269,st:18,co:18,dx:18,wi:20,it:20,ch:12,at:20,rg:20,rn:18,lk:10,tt:174,star:true},{n:"Greninja",hi:59,hf:"4.9",w:88,st:12,co:12,dx:20,wi:14,it:14,ch:12,at:18,rg:16,rn:8,lk:14,tt:140,star:false},{n:"Squirtle",hi:20,hf:"1.7",w:20,st:6,co:10,dx:12,wi:12,it:10,ch:16,at:10,rg:14,rn:8,lk:14,tt:112,star:false},{n:"Mr. Mime",hi:51,hf:"4.3",w:120,st:10,co:14,dx:10,wi:12,it:14,ch:14,at:8,rg:12,rn:4,lk:6,tt:104,star:false},{n:"Jigglypuff",hi:20,hf:"1.7",w:12,st:4,co:10,dx:12,wi:14,it:12,ch:20,at:8,rg:14,rn:8,lk:16,tt:118,star:false},{n:"Lucario",hi:47,hf:"3.9",w:119,st:16,co:14,dx:18,wi:16,it:16,ch:14,at:18,rg:16,rn:10,lk:12,tt:150,star:false},{n:"Hawlucha",hi:31,hf:"2.6",w:47,st:10,co:12,dx:20,wi:12,it:8,ch:16,at:16,rg:10,rn:8,lk:14,tt:126,star:false},{n:"Eevee",hi:12,hf:"1.0",w:14,st:6,co:10,dx:14,wi:12,it:10,ch:18,at:8,rg:10,rn:6,lk:18,tt:112,star:false},{n:"Machamp",hi:63,hf:"5.3",w:287,st:10,co:14,dx:10,wi:8,it:8,ch:8,at:18,rg:6,rn:8,lk:6,tt:96,star:false}]},{name:"Super Smash Bros",division:"Console Division",conference:"Filmed Conference",players:[{n:"Kirby",hi:8,hf:"0.7",w:9,st:14,co:14,dx:12,wi:10,it:10,ch:18,at:14,rg:10,rn:12,lk:14,tt:128,star:false},{n:"Banjo & Kazooie",hi:42,hf:"3.5",w:100,st:12,co:16,dx:14,wi:10,it:10,ch:18,at:16,rg:10,rn:8,lk:16,tt:130,star:false},{n:"Cloud Strife",hi:68,hf:"5.7",w:173,st:18,co:18,dx:16,wi:14,it:12,ch:14,at:20,rg:10,rn:10,lk:12,tt:144,star:false},{n:"Samus",hi:74,hf:"6.2",w:198,st:16,co:18,dx:16,wi:16,it:18,ch:14,at:18,rg:20,rn:14,lk:12,tt:162,star:false},{n:"Minecraft Steve",hi:72,hf:"6.0",w:180,st:16,co:20,dx:10,wi:10,it:14,ch:8,at:18,rg:14,rn:10,lk:16,tt:136,star:false},{n:"Ness",hi:54,hf:"4.5",w:85,st:8,co:12,dx:14,wi:18,it:18,ch:16,at:14,rg:20,rn:10,lk:14,tt:144,star:false},{n:"Pac-Man",hi:12,hf:"1.0",w:10,st:6,co:8,dx:14,wi:8,it:8,ch:14,at:8,rg:6,rn:6,lk:12,tt:90,star:false},{n:"Sora",hi:64,hf:"5.3",w:125,st:14,co:16,dx:18,wi:16,it:14,ch:18,at:18,rg:16,rn:12,lk:16,tt:158,star:false},{n:"Solid Snake",hi:73,hf:"6.1",w:185,st:6,co:16,dx:14,wi:18,it:18,ch:12,at:18,rg:18,rn:10,lk:18,tt:148,star:false},{n:"Captain Falcon",hi:74,hf:"6.2",w:198,st:16,co:18,dx:18,wi:12,it:12,ch:20,at:18,rg:8,rn:10,lk:14,tt:146,star:true},{n:"Sephiroth",hi:79,hf:"6.6",w:123,st:18,co:16,dx:18,wi:18,it:18,ch:16,at:20,rg:20,rn:16,lk:10,tt:170,star:false}]}];

const THEME = {
  bg: "#12151B", panel: "#1A1F28", panel2: "#20262F", border: "#2B3240", borderLight: "#394253",
  text: "#EDEFF3", textMuted: "#8B93A5", textFaint: "#5C6579",
  gold: "#D9A82B", goldDim: "#8A6E22", teal: "#39A896", red: "#C1554D", purple: "#9D7FE0",
};

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Anton&family=Oswald:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');`;

const EVENTS_DB = [{"name":"Alliance Island","category":"Social","competitors":5,"description":"A social-survival competition where contestants form alliances, complete challenges, negotiate votes, and attempt to survive weekly eliminations.","archetype":"round","primary":["ch","wi"],"secondary":["it","lk"],"actions":[{"l":"Alliance formed","p":2,"h":null},{"l":"challenge contribution","p":2,"h":10},{"l":"immunity win","p":15,"h":null},{"l":"successful vote prediction","p":5,"h":null},{"l":"eliminating target","p":8,"h":null},{"l":"surviving vote","p":3,"h":null}],"weights":{"str":5,"con":5,"dex":5,"wis":20,"int":15,"cha":40,"lck":10}},{"name":"Battle Bots","category":"Combat","competitors":4,"description":"Contestants control customized combat robots and attempt to damage, disable, immobilize, or destroy opposing machines.","archetype":"battlefield","primary":["at","rn"],"secondary":["dx","co"],"actions":[{"l":"Damage","p":1,"h":null},{"l":"weapon hit","p":3,"h":null},{"l":"component destroyed","p":5,"h":null},{"l":"immobilization","p":10,"h":null},{"l":"KO","p":15,"h":null},{"l":"match win","p":10,"h":null}],"weights":{"str":15,"con":10,"dex":15,"wis":15,"int":30,"cha":0,"lck":15}},{"name":"Charades","category":"Performance","competitors":4,"description":"Contestants silently act out clues while teammates attempt to identify them against a time limit.","archetype":"round","primary":["ch","it"],"secondary":["dx","lk"],"actions":[{"l":"Correct guess","p":5,"h":null},{"l":"consecutive guess","p":2,"h":null},{"l":"difficult clue","p":5,"h":null},{"l":"fastest solve","p":5,"h":null}],"weights":{"str":0,"con":0,"dex":15,"wis":20,"int":15,"cha":40,"lck":10}},{"name":"Chess Boxing","category":"Intellectual","competitors":4,"description":"Contestants alternate between chess rounds and boxing rounds, with victory possible through checkmate, knockout, or technical victory.","archetype":"duel","primary":["it","st"],"secondary":["wi","co"],"actions":[{"l":"Chess piece captured","p":1,"h":null},{"l":"check","p":3,"h":null},{"l":"tactical sequence","p":5,"h":null},{"l":"boxing strike","p":1,"h":null},{"l":"knockdown","p":8,"h":null},{"l":"checkmate/KO","p":20,"h":null}],"weights":{"str":15,"con":15,"dex":15,"wis":20,"int":20,"cha":0,"lck":15}},{"name":"Escape Room Gauntlet","category":"Intellectual","competitors":4,"description":"Teams race through multiple puzzle rooms, solving clues and unlocking doors before time expires.","archetype":"round","primary":["it","wi"],"secondary":["dx","lk"],"actions":[{"l":"Puzzle solved","p":5,"h":null},{"l":"difficult puzzle","p":8,"h":null},{"l":"clue discovered","p":2,"h":null},{"l":"room cleared","p":10,"h":null},{"l":"full escape","p":20,"h":null}],"weights":{"str":5,"con":5,"dex":10,"wis":20,"int":40,"cha":5,"lck":15}},{"name":"Fashion Runway Showdown","category":"Performance","competitors":4,"description":"Contestants design and present outfits based on a theme, with judges scoring creativity, style, construction, and presentation.","archetype":"round","primary":["ch","it"],"secondary":["dx","lk"],"actions":[{"l":"Category scores","p":1,"h":10},{"l":"theme match","p":5,"h":null},{"l":"runway performance","p":5,"h":null},{"l":"overall win","p":20,"h":null}],"weights":{"str":0,"con":0,"dex":10,"wis":15,"int":15,"cha":45,"lck":15}},{"name":"Giant Jenga","category":"Strength","competitors":4,"description":"Contestants remove giant blocks from an increasingly unstable tower and place them on top without causing collapse.","archetype":"duel","primary":["dx","co"],"secondary":["wi","lk"],"actions":[{"l":"Successful removal","p":2,"h":null},{"l":"difficult block","p":4,"h":null},{"l":"successful placement","p":3,"h":null},{"l":"tower height milestone","p":5,"h":null},{"l":"collapse","p":-10,"h":null}],"weights":{"str":5,"con":5,"dex":30,"wis":20,"int":15,"cha":0,"lck":25}},{"name":"Go-Kart Racing","category":"Racing","competitors":4,"description":"Drivers race around a closed circuit while managing speed, corners, overtaking, hazards, and vehicle control.","archetype":"race","primary":["dx","it"],"secondary":["at","lk"],"actions":[{"l":"Lap completed","p":2,"h":null},{"l":"clean overtake","p":3,"h":null},{"l":"fastest lap","p":10,"h":null},{"l":"position gained","p":3,"h":null},{"l":"race win","p":20,"h":null}],"weights":{"str":10,"con":10,"dex":35,"wis":15,"int":10,"cha":0,"lck":20}},{"name":"Hot Dog Eating Contest","category":"Performance","competitors":4,"description":"Ten minutes at a long table of Nathan's hot dogs and buns, counted as one unit. Four per team; all eight start at the pistol and eat at once, and team totals decide the match. Most dogs eaten wins a personal +10; a tie at the top goes to a five-dog eat-off, then sudden death. Team points are the total dogs each team eats. A tie in team points is settled by a one-on-one eat-off between each team's best eater. Partial dogs count toward totals but not fantasy points. Fantasy points come from pace, team dogs eaten, most dogs, team win and cards.","archetype":"hotdog_custom","primary":["co","rg"],"secondary":["st","lk"],"actions":[{"l":"Pace (whole dogs per minute)","p":1,"h":null},{"l":"Team dogs eaten","p":0.01,"h":null},{"l":"Most dogs eaten","p":10,"h":null},{"l":"Team win","p":5,"h":null},{"l":"Yellow card","p":-1,"h":null},{"l":"Red card (reversal of fortune)","p":-5,"h":null}],"weights":{"str":10,"con":40,"dex":5,"wis":5,"int":0,"cha":0,"lck":40}},{"name":"Ice Road Truckers","category":"Racing","competitors":7,"description":"Drivers transport valuable cargo across dangerous frozen roads while managing speed, vehicle stability, and hazards.","archetype":"race","primary":["dx","wi"],"secondary":["co","lk"],"actions":[{"l":"Distance","p":1,"h":null},{"l":"checkpoint","p":5,"h":null},{"l":"cargo delivered","p":15,"h":null},{"l":"hazard avoided","p":3,"h":null},{"l":"crash","p":-10,"h":null}],"weights":{"str":15,"con":25,"dex":15,"wis":20,"int":15,"cha":0,"lck":10}},{"name":"Iron Chef","category":"Performance","competitors":4,"description":"Teams prepare a multi-course meal using a secret ingredient while judges score taste, creativity, technique, and presentation.","archetype":"round","primary":["it","ch"],"secondary":["dx","lk"],"actions":[{"l":"Course completed","p":5,"h":null},{"l":"technique","p":1,"h":5},{"l":"presentation","p":1,"h":5},{"l":"best dish","p":10,"h":null},{"l":"overall win","p":20,"h":null}],"weights":{"str":5,"con":10,"dex":20,"wis":15,"int":25,"cha":15,"lck":10}},{"name":"Karaoke Showdown","category":"Performance","competitors":4,"description":"Contestants perform songs judged on vocal performance, entertainment value, stage presence, and audience reaction.","archetype":"round","primary":["ch","dx"],"secondary":["it","lk"],"actions":[{"l":"Vocal score","p":1,"h":10},{"l":"stage presence","p":1,"h":10},{"l":"crowd reaction","p":5,"h":null},{"l":"perfect performance","p":10,"h":null}],"weights":{"str":0,"con":5,"dex":10,"wis":10,"int":5,"cha":50,"lck":20}},{"name":"Lego Masters Challenge","category":"Performance","competitors":4,"description":"Contestants construct Lego creations under a themed prompt and time limit, judged on creativity, engineering, and presentation.","archetype":"round","primary":["it","dx"],"secondary":["wi","lk"],"actions":[{"l":"Build milestone","p":3,"h":null},{"l":"creative feature","p":5,"h":null},{"l":"functional feature","p":5,"h":null},{"l":"judging score","p":1,"h":10},{"l":"win","p":20,"h":null}],"weights":{"str":5,"con":5,"dex":20,"wis":15,"int":35,"cha":5,"lck":15}},{"name":"Master Builder Challenge","category":"Performance","competitors":4,"description":"Contestants construct a specified structure under a strict deadline while being judged on stability, accuracy, and design.","archetype":"round","primary":["it","dx"],"secondary":["wi","lk"],"actions":[{"l":"Component completed","p":2,"h":null},{"l":"stability","p":5,"h":null},{"l":"accuracy","p":5,"h":null},{"l":"design bonus","p":5,"h":null},{"l":"win","p":20,"h":null}],"weights":{"str":10,"con":10,"dex":15,"wis":15,"int":35,"cha":5,"lck":10}},{"name":"Mecha Arena","category":"Combat","competitors":4,"description":"Giant robots or vehicles fight in an arena using weapons, armor, movement, and special systems.","archetype":"battlefield","primary":["at","rn"],"secondary":["dx","co"],"actions":[{"l":"Damage","p":1,"h":null},{"l":"system disabled","p":5,"h":null},{"l":"critical hit","p":5,"h":null},{"l":"KO","p":15,"h":null},{"l":"victory","p":20,"h":null}],"weights":{"str":20,"con":15,"dex":15,"wis":10,"int":25,"cha":0,"lck":15}},{"name":"Mock Trial","category":"Social","competitors":4,"description":"Prosecution and defense teams present arguments, examine witnesses, introduce evidence, and attempt to convince a jury.","archetype":"round","primary":["ch","it"],"secondary":["wi","lk"],"actions":[{"l":"Strong argument","p":3,"h":null},{"l":"evidence","p":5,"h":null},{"l":"successful objection","p":3,"h":null},{"l":"witness examination","p":4,"h":null},{"l":"verdict win","p":20,"h":null}],"weights":{"str":0,"con":0,"dex":0,"wis":20,"int":25,"cha":45,"lck":10}},{"name":"Monopoly","category":"Intellectual","competitors":4,"description":"Contestants buy, trade, develop, and manage properties while attempting to maximize wealth and bankrupt rivals.","archetype":"round","primary":["it","ch"],"secondary":["wi","lk"],"actions":[{"l":"Property acquired","p":2,"h":null},{"l":"rent collected","p":1,"h":null},{"l":"monopoly completed","p":10,"h":null},{"l":"opponent bankrupt","p":15,"h":null},{"l":"wealth milestone","p":5,"h":null}],"weights":{"str":0,"con":0,"dex":0,"wis":25,"int":25,"cha":20,"lck":30}},{"name":"Mousetrap","category":"Intellectual","competitors":4,"description":"Contestants build and activate increasingly elaborate chain-reaction machines to accomplish a designated objective.","archetype":"round","primary":["it","dx"],"secondary":["wi","lk"],"actions":[{"l":"Component placed","p":2,"h":null},{"l":"mechanism activated","p":5,"h":null},{"l":"chain reaction","p":10,"h":null},{"l":"objective completed","p":15,"h":null}],"weights":{"str":5,"con":5,"dex":25,"wis":20,"int":30,"cha":0,"lck":15}},{"name":"Naked & Afraid","category":"Survival","competitors":4,"description":"Contestants survive in a hostile wilderness with minimal equipment while securing shelter, water, food, and safety.","archetype":"round","primary":["wi","co"],"secondary":["it","lk"],"actions":[{"l":"Shelter","p":5,"h":null},{"l":"food","p":3,"h":null},{"l":"water","p":5,"h":null},{"l":"successful hunt","p":8,"h":null},{"l":"survival milestone","p":10,"h":null}],"weights":{"str":15,"con":25,"dex":15,"wis":25,"int":10,"cha":0,"lck":10}},{"name":"Operation","category":"Dexterity","competitors":4,"description":"Contestants perform delicate precision tasks under time pressure while avoiding mistakes that trigger penalties.","archetype":"duel","primary":["dx","wi"],"secondary":["it","lk"],"actions":[{"l":"Successful extraction","p":5,"h":null},{"l":"precision streak","p":3,"h":null},{"l":"difficult extraction","p":8,"h":null},{"l":"perfect round","p":10,"h":null}],"weights":{"str":0,"con":5,"dex":40,"wis":20,"int":10,"cha":0,"lck":25}},{"name":"Race to the Moon","category":"Racing","competitors":5,"description":"Managers select contestants to participate in a multi-stage race representing the construction, launch, and journey to the moon.","archetype":"race","primary":["it","at"],"secondary":["wi","lk"],"actions":[{"l":"Stage completed","p":5,"h":null},{"l":"milestone","p":5,"h":null},{"l":"first to moon","p":25,"h":null},{"l":"setback","p":-3,"h":null}],"weights":{"str":15,"con":20,"dex":25,"wis":10,"int":10,"cha":0,"lck":20}},{"name":"Relay Race","category":"Sport","competitors":4,"description":"Teams compete in a four-leg race requiring speed, stamina, handoff precision, and teamwork.","archetype":"race","primary":["dx","co"],"secondary":["st","lk"],"actions":[{"l":"Distance","p":1,"h":null},{"l":"clean handoff","p":3,"h":null},{"l":"position gained","p":3,"h":null},{"l":"fastest leg","p":5,"h":null},{"l":"team win","p":15,"h":null}],"weights":{"str":10,"con":15,"dex":40,"wis":10,"int":5,"cha":0,"lck":20}},{"name":"Shark Tank","category":"Social","competitors":4,"description":"Two teams of four entrepreneurs each present three businesses to a panel of five fictional angel investors across six alternating presentations. Presentations 1, 2, 5 and 6 have one presenter and presentations 3 and 4 have two, so every team member presents exactly once. Each pitch has four phases: the presentation, the investment request, investor deliberation, and negotiation with a handshake. The panel keeps the personalities of the show: a blunt numbers investor who asks for more equity, a big-check tech investor, a brand investor who is generous with interest, a steady operator with careful checks, and a product investor. The team that secures the most investor money wins. Ties go to fantasy points, then the most deals, then the highest individual presentation score, then the highest pitch quality total. A pitch with no deal scores zero, and a judge-called catastrophe is the only penalty.","archetype":"sharktank_custom","primary":["ch","it"],"secondary":["wi","lk"],"actions":[{"l":"Pitch quality, Below Average to Exceptional","p":3,"h":null},{"l":"Investor interest (per investor)","p":3,"h":null},{"l":"Deal secured","p":10,"h":null},{"l":"Investment value, $1 = 0.000001","p":0,"h":null},{"l":"Catastrophe (judge call only)","p":-5,"h":null}],"weights":{"str":0,"con":0,"dex":0,"wis":20,"int":30,"cha":40,"lck":10}},{"name":"Talent Show Takedown","category":"Performance","competitors":4,"description":"Teams submit performers for a variety competition where singing, magic, comedy, stunts, and unusual talents are judged.","archetype":"round","primary":["ch","dx"],"secondary":["it","lk"],"actions":[{"l":"Performance score","p":1,"h":10},{"l":"audience reaction","p":5,"h":null},{"l":"originality","p":5,"h":null},{"l":"win","p":20,"h":null}],"weights":{"str":0,"con":5,"dex":10,"wis":10,"int":10,"cha":50,"lck":15}},{"name":"The Amazing Race","category":"Adventure","competitors":4,"description":"Teams travel between in-universe locations completing navigation, physical, puzzle, and cultural challenges.","archetype":"round","primary":["dx","it"],"secondary":["wi","lk"],"actions":[{"l":"Checkpoint","p":5,"h":null},{"l":"clue solved","p":3,"h":null},{"l":"detour completed","p":5,"h":null},{"l":"leg win","p":15,"h":null},{"l":"overall win","p":25,"h":null}],"weights":{"str":10,"con":15,"dex":20,"wis":20,"int":15,"cha":5,"lck":15}},{"name":"Train Heist","category":"Adventure","competitors":7,"description":"Teams infiltrate a moving train, overcome security, steal cargo, and escape before reaching its destination.","archetype":"round","primary":["dx","it"],"secondary":["ch","lk"],"actions":[{"l":"Security bypass","p":5,"h":null},{"l":"cargo","p":5,"h":null},{"l":"guard defeated","p":4,"h":null},{"l":"alarm avoided","p":5,"h":null},{"l":"escape","p":20,"h":null}],"weights":{"str":10,"con":10,"dex":20,"wis":20,"int":20,"cha":5,"lck":15}},{"name":"Wizard's Duel","category":"Combat","competitors":4,"description":"Ranked magical combat tournament where contestants use offensive spells, defensive magic, counters, and magical strategy.","archetype":"duel","primary":["it","wi"],"secondary":["at","lk"],"actions":[{"l":"Spell hit","p":2,"h":null},{"l":"counterspell","p":4,"h":null},{"l":"shield","p":2,"h":null},{"l":"critical spell","p":5,"h":null},{"l":"knockout","p":15,"h":null},{"l":"match win","p":10,"h":null}],"weights":{"str":5,"con":5,"dex":15,"wis":20,"int":30,"cha":5,"lck":20}},{"name":"Basketball","category":"Sport","competitors":5,"description":"Managers select a starting five whose players accumulate points, rebounds, assists, steals, blocks, and other basketball statistics.","archetype":"basketball_custom","primary":["at","dx"],"secondary":["wi","it"],"actions":[{"l":"Point","p":1,"h":null},{"l":"rebound","p":2,"h":null},{"l":"assist","p":3,"h":null},{"l":"steal","p":4,"h":null},{"l":"block","p":4,"h":null},{"l":"3PT +2 bonus","p":2,"h":null},{"l":"turnover","p":-2,"h":null}],"weights":{"str":15,"con":15,"dex":30,"wis":10,"int":10,"cha":5,"lck":15}},{"name":"Battle of the Bands","category":"Performance","competitors":7,"description":"Teams assemble musical lineups and compete through judged performances based on musical skill, stage presence, and audience reaction.","archetype":"bandbattle_custom","primary":["ch","dx"],"secondary":["it","wi"],"actions":[{"l":"Performance category","p":1,"h":10},{"l":"successful solo","p":5,"h":null},{"l":"crowd reaction","p":5,"h":null},{"l":"perfect performance","p":10,"h":null}],"weights":{"str":0,"con":5,"dex":10,"wis":10,"int":10,"cha":45,"lck":20}},{"name":"Dance Off","category":"Performance","competitors":5,"description":"Contestants perform choreographed dances judged on technical ability, creativity, timing, and stage presence.","archetype":"round","primary":["dx","ch"],"secondary":["co","lk"],"actions":[{"l":"Technique","p":1,"h":10},{"l":"creativity","p":1,"h":10},{"l":"performance","p":1,"h":10},{"l":"perfect routine","p":15,"h":null}],"weights":{"str":5,"con":10,"dex":35,"wis":10,"int":5,"cha":25,"lck":10}},{"name":"Demolition Derby","category":"Combat","competitors":5,"description":"Drivers attempt to damage or disable opposing vehicles while keeping their own vehicle operational.","archetype":"battlefield","primary":["st","co"],"secondary":["dx","lk"],"actions":[{"l":"Damage","p":2,"h":null},{"l":"collision","p":3,"h":null},{"l":"vehicle disabled","p":10,"h":null},{"l":"final survivor","p":20,"h":null}],"weights":{"str":25,"con":25,"dex":10,"wis":5,"int":10,"cha":0,"lck":25}},{"name":"Family Feud","category":"Social","competitors":5,"description":"Teams attempt to identify the most popular survey answers and steal points after opponents strike out.","archetype":"feud_custom","primary":["ch","it"],"secondary":["wi","lk"],"actions":[{"l":"Correct answer","p":3,"h":null},{"l":"top answer","p":5,"h":null},{"l":"steal","p":8,"h":null},{"l":"winning round","p":10,"h":null}],"weights":{"str":0,"con":0,"dex":0,"wis":15,"int":20,"cha":45,"lck":20}},{"name":"Fear Factor","category":"Survival","competitors":5,"description":"Contestants face escalating challenges involving fear, endurance, discomfort, and psychological pressure.","archetype":"round","primary":["co","wi"],"secondary":["st","lk"],"actions":[{"l":"Challenge completed","p":10,"h":null},{"l":"speed bonus","p":5,"h":null},{"l":"perfect challenge","p":10,"h":null},{"l":"quitting","p":-10,"h":null}],"weights":{"str":15,"con":30,"dex":10,"wis":20,"int":5,"cha":0,"lck":20}},{"name":"Global Guts","category":"Sport","competitors":5,"description":"Each manager selects five competitors. Format: five rounds, run in selection order. Rounds 1 to 4 each draw one event from that round's pool; competitor 1 on each side meets the other side's competitor 1, competitor 2 meets competitor 2, and so on. Every member runs exactly once. Round 5 is the Aggro Crag, climbed by each side's fifth competitor. Team points: the round winner's side earns 300 and the other side earns 200; the Aggro Crag winner's side earns 725 and the other side earns 550. The side with more team points wins the match, and a tie goes to the Aggro Crag winner's side. Fantasy points come from the time bonus, event and team wins, catastrophes, participation and Aggro Crag actuators.","archetype":"guts_custom","primary":["dx","st"],"secondary":["co","lk"],"actions":[{"l":"Event win","p":5,"h":null},{"l":"Team win","p":5,"h":null},{"l":"Time bonus (0.1 per second left)","p":0.1,"h":null},{"l":"Actuator activated","p":1,"h":null},{"l":"Participation","p":3,"h":null},{"l":"Catastrophe","p":-3,"h":null}],"weights":{"str":15,"con":20,"dex":30,"wis":10,"int":5,"cha":0,"lck":20}},{"name":"Haunted House Gauntlet","category":"Survival","competitors":5,"description":"Contestants spend the night navigating a haunted environment while completing objectives and resisting fear.","archetype":"round","primary":["wi","co"],"secondary":["dx","lk"],"actions":[{"l":"Objective","p":5,"h":null},{"l":"scare resisted","p":3,"h":null},{"l":"room cleared","p":5,"h":null},{"l":"artifact recovered","p":10,"h":null},{"l":"escape","p":15,"h":null}],"weights":{"str":10,"con":15,"dex":15,"wis":25,"int":5,"cha":5,"lck":25}},{"name":"Heist Night","category":"Adventure","competitors":7,"description":"Crews plan and execute a fictional vault robbery, dividing roles between infiltration, security, technology, deception, and escape.","archetype":"round","primary":["dx","it"],"secondary":["ch","lk"],"actions":[{"l":"Security bypass","p":5,"h":null},{"l":"loot acquired","p":5,"h":null},{"l":"alarm avoided","p":5,"h":null},{"l":"major objective","p":10,"h":null},{"l":"successful escape","p":20,"h":null}],"weights":{"str":5,"con":5,"dex":15,"wis":20,"int":25,"cha":15,"lck":15}},{"name":"Ninja Warrior","category":"Racing","competitors":6,"description":"Contestants run an individual obstacle course against the clock, with each obstacle testing speed, balance, strength, and agility.","archetype":"ninjawarrior_custom","primary":["dx","st"],"secondary":["co","lk"],"actions":[{"l":"Obstacle","p":3,"h":null},{"l":"checkpoint","p":5,"h":null},{"l":"difficult obstacle","p":5,"h":null},{"l":"course completion","p":20,"h":null},{"l":"fastest time","p":10,"h":null}],"weights":{"str":15,"con":20,"dex":35,"wis":10,"int":5,"cha":0,"lck":15}},{"name":"Roast Battle","category":"Performance","competitors":6,"description":"Two six-person teams battle in a five-round roast competition: Opening Shots, Tag Team Takedown, The Rhyming Round, The Prop Roast and The Final Word. Three judges vote each round, and the first team to three round wins takes the title.","archetype":"roastbattle_custom","primary":["ch","it"],"secondary":["wi","lk"],"actions":[{"l":"Successful punchline","p":3,"h":null},{"l":"KO punchline","p":4,"h":null},{"l":"Round victory","p":5,"h":null},{"l":"Crowd eruption","p":2,"h":null},{"l":"Creative wordplay","p":2,"h":null},{"l":"Improvisation bonus","p":3,"h":null},{"l":"Participation","p":2,"h":null},{"l":"Catastrophe (joke bomb, fall, fail, repeated joke)","p":-3,"h":null}],"weights":{"str":0,"con":0,"dex":5,"wis":15,"int":20,"cha":45,"lck":15}},{"name":"Saw","category":"Survival","competitors":5,"description":"Contestants navigate fictional deadly traps and moral puzzles where survival depends on intelligence, courage, speed, and difficult choices.","archetype":"round","primary":["it","co"],"secondary":["dx","lk"],"actions":[{"l":"Puzzle solved","p":5,"h":null},{"l":"trap escaped","p":8,"h":null},{"l":"survivor rescued","p":5,"h":null},{"l":"major challenge","p":10,"h":null},{"l":"escape","p":25,"h":null}],"weights":{"str":10,"con":20,"dex":10,"wis":25,"int":20,"cha":0,"lck":15}},{"name":"American Gladiators","category":"Combat","competitors":7,"description":"Contestants face a gauntlet of strength, agility, balance, and combat challenges against arena gladiators.","archetype":"race","primary":["st","dx"],"secondary":["co","lk"],"actions":[{"l":"Obstacle cleared","p":3,"h":null},{"l":"Event won","p":1,"h":null},{"l":"gladiator defeated","p":8,"h":null},{"l":"finish","p":15,"h":null},{"l":"fastest time","p":10,"h":null}],"weights":{"str":25,"con":20,"dex":25,"wis":5,"int":5,"cha":0,"lck":20}},{"name":"Archery Tournament","category":"Sport","competitors":6,"description":"Contestants fire a fixed number of arrows at targets of increasing distance and difficulty, with accuracy determining their score.","archetype":"duel","primary":["dx","wi"],"secondary":["it","lk"],"actions":[{"l":"Target hit","p":2,"h":null},{"l":"outer ring","p":3,"h":null},{"l":"inner ring","p":5,"h":null},{"l":"bullseye","p":10,"h":null},{"l":"perfect round","p":15,"h":null}],"weights":{"str":10,"con":10,"dex":35,"wis":15,"int":10,"cha":0,"lck":20}},{"name":"Beach Volleyball","category":"Sport","competitors":5,"description":"Teams compete in beach volleyball using serves, digs, spikes, blocks, saves, and strategic positioning.","archetype":"boxscore","primary":["dx","co"],"secondary":["at","lk"],"actions":[{"l":"Ace","p":4,"h":null},{"l":"kill","p":4,"h":null},{"l":"dig","p":2,"h":null},{"l":"block","p":4,"h":null},{"l":"save","p":3,"h":null},{"l":"assist","p":2,"h":null},{"l":"winning point","p":3,"h":null}],"weights":{"str":15,"con":15,"dex":30,"wis":10,"int":10,"cha":5,"lck":15}},{"name":"Beer Pong","category":"Sport","competitors":6,"description":"Teams compete in precision throwing matches, attempting to eliminate opposing cups while defending their own.","archetype":"duel","primary":["dx","lk"],"secondary":["ch","it"],"actions":[{"l":"Cup hit","p":3,"h":null},{"l":"consecutive hit","p":2,"h":null},{"l":"sink final cup","p":10,"h":null},{"l":"trick shot","p":5,"h":null}],"weights":{"str":5,"con":5,"dex":35,"wis":15,"int":10,"cha":5,"lck":25}},{"name":"Boxing/MMA Rumble","category":"Combat","competitors":6,"description":"Six fighters a side compete in one-on-one Olympic-style bouts of five three-minute rounds, judged on the 10-point must. Each bout has one winner who stays in the rumble and one loser who is eliminated. The team with fighters left at the end wins.","archetype":"boxing_custom","primary":["at","dx"],"secondary":["co","lk"],"actions":[{"l":"Fight appearance","p":5,"h":null},{"l":"Participation","p":2,"h":null},{"l":"Decision win","p":10,"h":null},{"l":"KO or TKO victory (replaces decision win)","p":10,"h":null},{"l":"Knockdown scored","p":5,"h":null},{"l":"Official round won","p":2,"h":null},{"l":"No knockdowns suffered","p":3,"h":null},{"l":"Fight of the Night (both fighters)","p":5,"h":null},{"l":"Foul or deduction","p":-3,"h":null}],"weights":{"str":25,"con":25,"dex":20,"wis":10,"int":5,"cha":0,"lck":15}},{"name":"Carnival Games","category":"Sport","competitors":6,"description":"Contestants compete across several carnival-style skill games testing aim, timing, strength, and coordination.","archetype":"round","primary":["dx","lk"],"secondary":["it","ch"],"actions":[{"l":"Each game has its own scoring","p":2,"h":null},{"l":"top score","p":10,"h":null},{"l":"perfect game","p":15,"h":null},{"l":"overall win","p":20,"h":null}],"weights":{"str":10,"con":5,"dex":25,"wis":10,"int":10,"cha":0,"lck":40}},{"name":"Corn Hole","category":"Sport","competitors":6,"description":"Contestants throw bean bags at raised boards, scoring for bags on the board and bags through the hole.","archetype":"duel","primary":["dx","lk"],"secondary":["st","it"],"actions":[{"l":"Board","p":1,"h":null},{"l":"hole","p":3,"h":null},{"l":"consecutive hole shots","p":2,"h":null},{"l":"round win","p":5,"h":null}],"weights":{"str":5,"con":5,"dex":35,"wis":15,"int":10,"cha":0,"lck":30}},{"name":"Dodgeball Blitz","category":"Sport","competitors":6,"description":"Teams compete in rapid elimination dodgeball matches where players throw, dodge, catch, and revive teammates.","archetype":"dodgeball_custom","primary":["dx","at"],"secondary":["co","lk"],"actions":[{"l":"Hit","p":3,"h":null},{"l":"catch","p":5,"h":null},{"l":"dodge streak","p":3,"h":null},{"l":"elimination","p":5,"h":null},{"l":"final player","p":10,"h":null}],"weights":{"str":15,"con":10,"dex":35,"wis":10,"int":5,"cha":0,"lck":25}},{"name":"Log Rolling Tournament","category":"Sport","competitors":6,"description":"Contestants balance on a rotating log and attempt to force opponents into the water while maintaining their own footing.","archetype":"duel","primary":["dx","co"],"secondary":["st","lk"],"actions":[{"l":"Opponent knock-off","p":10,"h":null},{"l":"balance streak","p":3,"h":null},{"l":"dodge","p":2,"h":null},{"l":"tournament win","p":20,"h":null}],"weights":{"str":25,"con":25,"dex":25,"wis":10,"int":0,"cha":0,"lck":15}},{"name":"Olympic Figure Skating","category":"Sport","competitors":6,"description":"Skaters perform a choreographed routine judged on technical difficulty, execution, artistry, and overall presentation.","archetype":"round","primary":["dx","ch"],"secondary":["co","lk"],"actions":[{"l":"Jump landed","p":3,"h":null},{"l":"spin","p":2,"h":null},{"l":"combination","p":5,"h":null},{"l":"artistry","p":1,"h":10},{"l":"clean routine","p":10,"h":null}],"weights":{"str":5,"con":10,"dex":35,"wis":15,"int":10,"cha":15,"lck":10}},{"name":"Paintball Tournament","category":"Combat","competitors":6,"description":"Teams battle through tactical arenas using cover, movement, accuracy, communication, and objective control.","archetype":"battlefield","primary":["dx","at"],"secondary":["wi","lk"],"actions":[{"l":"Hit","p":3,"h":null},{"l":"elimination","p":5,"h":null},{"l":"objective","p":5,"h":null},{"l":"flag capture","p":10,"h":null},{"l":"survival","p":3,"h":null}],"weights":{"str":10,"con":10,"dex":25,"wis":20,"int":15,"cha":0,"lck":20}},{"name":"Space Battle","category":"Combat","competitors":6,"description":"Starships engage in zero-gravity dogfights requiring piloting, targeting, weapons management, and tactical decision-making.","archetype":"battlefield","primary":["at","rn"],"secondary":["dx","lk"],"actions":[{"l":"Enemy hit","p":2,"h":null},{"l":"ship disabled","p":8,"h":null},{"l":"assist","p":4,"h":null},{"l":"missile evasion","p":3,"h":null},{"l":"ship destroyed","p":15,"h":null}],"weights":{"str":10,"con":10,"dex":25,"wis":20,"int":20,"cha":0,"lck":15}},{"name":"Spelling Bee","category":"Intellectual","competitors":7,"description":"Contestants face progressively harder spelling and vocabulary challenges until only the strongest spellers remain.","archetype":"round","primary":["it","wi"],"secondary":["ch","lk"],"actions":[{"l":"Correct word","p":3,"h":null},{"l":"difficult word","p":5,"h":null},{"l":"streak","p":3,"h":null},{"l":"championship word","p":10,"h":null}],"weights":{"str":0,"con":0,"dex":5,"wis":25,"int":40,"cha":0,"lck":30}},{"name":"Sumo Tournament","category":"Strength","competitors":6,"description":"Contestants attempt to force opponents outside the ring or cause them to touch the ground with anything other than their feet.","archetype":"duel","primary":["st","co"],"secondary":["dx","lk"],"actions":[{"l":"Ring-out","p":10,"h":null},{"l":"throw","p":8,"h":null},{"l":"successful counter","p":5,"h":null},{"l":"tournament win","p":20,"h":null}],"weights":{"str":40,"con":30,"dex":15,"wis":5,"int":0,"cha":0,"lck":10}},{"name":"The Floor Is Lava","category":"Racing","competitors":6,"description":"Contestants navigate an obstacle environment without touching the ground while collecting checkpoints and reaching the finish.","archetype":"race","primary":["dx","lk"],"secondary":["co","st"],"actions":[{"l":"Platform","p":2,"h":null},{"l":"checkpoint","p":5,"h":null},{"l":"difficult crossing","p":5,"h":null},{"l":"finish","p":15,"h":null},{"l":"fall","p":-5,"h":null}],"weights":{"str":10,"con":15,"dex":35,"wis":15,"int":5,"cha":0,"lck":20}},{"name":"Towering Inferno","category":"Adventure","competitors":7,"description":"Teams enter a burning high-rise to rescue trapped civilians, retrieve objectives, and escape before the building becomes impassable.","archetype":"inferno_custom","primary":["co","wi"],"secondary":["dx","rg"],"actions":[{"l":"Civilian rescued","p":5,"h":null},{"l":"floor cleared","p":3,"h":null},{"l":"objective","p":5,"h":null},{"l":"teammate rescued","p":5,"h":null},{"l":"successful escape","p":20,"h":null}],"weights":{"str":15,"con":20,"dex":15,"wis":20,"int":15,"cha":5,"lck":10}},{"name":"Treasure Hunt","category":"Adventure","competitors":5,"description":"Contestants search a large environment for hidden clues, solve riddles, locate objects, and ultimately recover the treasure.","archetype":"round","primary":["it","wi"],"secondary":["dx","lk"],"actions":[{"l":"Clue","p":3,"h":null},{"l":"puzzle","p":5,"h":null},{"l":"item","p":3,"h":null},{"l":"major clue","p":8,"h":null},{"l":"treasure","p":20,"h":null}],"weights":{"str":5,"con":5,"dex":15,"wis":25,"int":25,"cha":5,"lck":20}},{"name":"Trivia Titans","category":"Intellectual","competitors":6,"description":"Teams compete through multiple rounds of general knowledge, specialized knowledge, and FFFS lore questions.","archetype":"trivia_custom","primary":["it","wi"],"secondary":["ch","lk"],"actions":[{"l":"Correct answer","p":3,"h":null},{"l":"difficult answer","p":5,"h":null},{"l":"streak","p":3,"h":null},{"l":"bonus round","p":10,"h":null}],"weights":{"str":0,"con":0,"dex":5,"wis":25,"int":45,"cha":5,"lck":20}},{"name":"Underwater Search & Rescue","category":"Adventure","competitors":7,"description":"Teams dive into a submerged environment to locate survivors, recover equipment, and safely return to the surface.","archetype":"round","primary":["dx","co"],"secondary":["rg","lk"],"actions":[{"l":"Item recovered","p":3,"h":null},{"l":"survivor","p":8,"h":null},{"l":"difficult rescue","p":10,"h":null},{"l":"successful return","p":10,"h":null}],"weights":{"str":15,"con":25,"dex":20,"wis":20,"int":10,"cha":0,"lck":10}},{"name":"Wipeout","category":"Racing","competitors":6,"description":"Contestants navigate oversized obstacles requiring balance, timing, agility, and endurance while racing against the clock.","archetype":"race","primary":["dx","co"],"secondary":["st","lk"],"actions":[{"l":"Obstacle","p":3,"h":null},{"l":"checkpoint","p":5,"h":null},{"l":"difficult obstacle","p":5,"h":null},{"l":"finish","p":15,"h":null},{"l":"fastest time","p":10,"h":null}],"weights":{"str":10,"con":20,"dex":35,"wis":10,"int":5,"cha":0,"lck":20}},{"name":"Arm Wrestling Tournament","category":"Strength","competitors":7,"description":"Single-elimination strength tournament where contestants battle one-on-one until one competitor remains.","archetype":"duel","primary":["st","co"],"secondary":["lk","dx"],"actions":[{"l":"Match win","p":10,"h":null},{"l":"opponent pinned","p":5,"h":null},{"l":"tournament win","p":20,"h":null},{"l":"upset victory","p":5,"h":null}],"weights":{"str":55,"con":25,"dex":10,"wis":0,"int":0,"cha":0,"lck":10}},{"name":"Hollywood Squares","category":"Social","competitors":11,"description":"Contestants use celebrity-style panels to answer questions and claim squares on a giant tic-tac-toe board.","archetype":"hollywoodsquares_custom","primary":["it","ch"],"secondary":["wi","lk"],"actions":[{"l":"Correct answer","p":3,"h":null},{"l":"square claimed","p":2,"h":null},{"l":"three-in-row","p":10,"h":null},{"l":"winning round","p":10,"h":null}],"weights":{"str":0,"con":0,"dex":0,"wis":20,"int":25,"cha":35,"lck":20}},{"name":"Kaiju Defense","category":"Combat","competitors":5,"description":"A giant monster attacks a city while contestants defend infrastructure, rescue civilians, and attempt to repel the creature.","archetype":"round","primary":["at","wi"],"secondary":["rn","co"],"actions":[{"l":"Damage to Kaiju","p":2,"h":null},{"l":"civilian rescued","p":5,"h":null},{"l":"structure defended","p":5,"h":null},{"l":"evacuation","p":5,"h":null},{"l":"Kaiju defeated","p":25,"h":null}],"weights":{"str":25,"con":25,"dex":10,"wis":15,"int":10,"cha":5,"lck":10}},{"name":"Laser Tag","category":"Combat","competitors":7,"description":"Teams battle in a futuristic arena using cover, positioning, accuracy, and battlefield objectives.","archetype":"battlefield","primary":["dx","at"],"secondary":["rn","lk"],"actions":[{"l":"Hit","p":2,"h":null},{"l":"elimination","p":5,"h":null},{"l":"objective","p":5,"h":null},{"l":"streak","p":5,"h":null},{"l":"winning team","p":10,"h":null}],"weights":{"str":10,"con":10,"dex":25,"wis":20,"int":15,"cha":0,"lck":20}},{"name":"The Great Migration","category":"Racing","competitors":5,"description":"Contestants undertake a massive endurance journey across varied terrain while managing stamina, resources, and environmental hazards.","archetype":"race","primary":["co","rg"],"secondary":["wi","lk"],"actions":[{"l":"Distance","p":1,"h":null},{"l":"checkpoint","p":5,"h":null},{"l":"hazard survived","p":3,"h":null},{"l":"final destination","p":20,"h":null}],"weights":{"str":15,"con":30,"dex":20,"wis":15,"int":5,"cha":0,"lck":15}},{"name":"Baseball","category":"Sport","competitors":11,"description":"Managers select a starting lineup and accumulate traditional offensive and defensive statistics during a simulated baseball game.","archetype":"boxscore","primary":["at","dx"],"secondary":["st","lk"],"actions":[{"l":"Single","p":3,"h":null},{"l":"double","p":5,"h":null},{"l":"triple","p":8,"h":null},{"l":"HR","p":12,"h":null},{"l":"RBI","p":4,"h":null},{"l":"run","p":4,"h":null},{"l":"walk","p":2,"h":null},{"l":"stolen base","p":4,"h":null},{"l":"strikeout","p":-2,"h":null},{"l":"error","p":-3,"h":null},{"l":"pitched strikeout","p":1,"h":null},{"l":"team win","p":1,"h":null}],"weights":{"str":10,"con":10,"dex":25,"wis":10,"int":15,"cha":5,"lck":25}},{"name":"Fencing Tournament","category":"Combat","competitors":7,"description":"Contestants compete in precision one-on-one fencing matches using speed, timing, positioning, and technique.","archetype":"duel","primary":["dx","wi"],"secondary":["at","lk"],"actions":[{"l":"Touch","p":3,"h":null},{"l":"counterattack","p":4,"h":null},{"l":"clean round","p":5,"h":null},{"l":"match win","p":10,"h":null}],"weights":{"str":10,"con":10,"dex":40,"wis":20,"int":5,"cha":0,"lck":15}},{"name":"Hide & Seek","category":"Social","competitors":11,"description":"One contestant searches while the others use an obstacle-filled environment to remain hidden until time expires.","archetype":"round","primary":["wi","dx"],"secondary":["it","lk"],"actions":[{"l":"Player found","p":5,"h":null},{"l":"final hider","p":15,"h":null},{"l":"hiding checkpoint","p":3,"h":null},{"l":"successful escape","p":5,"h":null}],"weights":{"str":5,"con":5,"dex":25,"wis":25,"int":10,"cha":5,"lck":25}},{"name":"Royal Rumble","category":"Combat","competitors":11,"description":"Two teams of eleven compete in a fantasy Royal Rumble. Entries alternate between the teams at timed intervals. Competitors are eliminated over the top rope, teammates may eliminate each other, and the last competitor standing wins.","archetype":"royalrumble_custom","primary":["st","at"],"secondary":["co","lk"],"actions":[{"l":"Elimination","p":5,"h":null},{"l":"Assist","p":2,"h":null},{"l":"Survive Final 10, 6, 4 or 3","p":3,"h":null},{"l":"Signature move","p":1,"h":null},{"l":"Runner-up","p":12,"h":null},{"l":"Winner","p":20,"h":null},{"l":"Self-elimination","p":-3,"h":null},{"l":"Eliminate teammate","p":-1,"h":null},{"l":"Catastrophe (elimination)","p":-2,"h":null},{"l":"Double elimination (eliminator also out: +5 elimination, -3 self-elimination)","p":2,"h":null}],"weights":{"str":20,"con":20,"dex":20,"wis":10,"int":5,"cha":0,"lck":25}},{"name":"Street Fighter Tournament","category":"Combat","competitors":11,"description":"Fighters compete in 1v1 matches using martial arts, combos, special techniques, counters, and tactical positioning.","archetype":"duel","primary":["dx","at"],"secondary":["co","lk"],"actions":[{"l":"Strike","p":1,"h":null},{"l":"combo","p":3,"h":null},{"l":"counter","p":3,"h":null},{"l":"special move","p":4,"h":null},{"l":"knockdown","p":6,"h":null},{"l":"KO","p":15,"h":null}],"weights":{"str":20,"con":20,"dex":25,"wis":15,"int":5,"cha":0,"lck":15}},{"name":"Track & Field Events","category":"Sport","competitors":11,"description":"Each team competes across 11 athletic disciplines testing speed, strength, jumping, throwing, and endurance against another team, one-vs-one, head-to-head. Each teammate competes at least once and in no more than one event: 100-meter dash, long jump, shot put, high jump, 400-meter run, 110-meter hurdles, discus throw, pole vault, javelin throw, 1500-meter run, and the 3000-meter steeplechase. Each event is scored individually: +2 event points, +8 event win, +10 overall team win.","archetype":"trackfield_custom","primary":["st","dx"],"secondary":["co","lk"],"actions":[{"l":"Event points","p":2,"h":null},{"l":"Event win","p":8,"h":null},{"l":"Overall team win","p":10,"h":null}],"weights":{"str":15,"con":20,"dex":30,"wis":10,"int":5,"cha":0,"lck":20}},{"name":"Weakest Link","category":"Intellectual","competitors":7,"description":"Contestants answer questions individually while building a shared prize pool and voting to eliminate the weakest performer.","archetype":"round","primary":["it","ch"],"secondary":["wi","lk"],"actions":[{"l":"Correct answer","p":3,"h":null},{"l":"streak","p":3,"h":null},{"l":"banked money","p":5,"h":null},{"l":"successful elimination vote","p":3,"h":null},{"l":"final win","p":20,"h":null}],"weights":{"str":0,"con":0,"dex":0,"wis":25,"int":30,"cha":25,"lck":20}},{"name":"Battle Royale","category":"Combat","competitors":11,"description":"All contestants enter a shrinking combat arena where they fight, evade, loot, and survive until only one remains.","archetype":"battleroyale_custom","primary":["at","dx"],"secondary":["co","lk"],"actions":[{"l":"Damage","p":1,"h":null},{"l":"elimination","p":10,"h":null},{"l":"loot","p":2,"h":null},{"l":"final 5","p":10,"h":null},{"l":"final 3","p":15,"h":null},{"l":"victory","p":25,"h":null}],"weights":{"str":20,"con":20,"dex":20,"wis":10,"int":10,"cha":0,"lck":20}},{"name":"Capture the Flag","category":"Survival","competitors":11,"description":"Two teams of 11 each guard 3 flags. Steal and carry home all 3 enemy flags to win a match; best of 3 matches. Eliminated players respawn each round, captains pick offense and defense, dropped flags stay on the course, and time of possession is tracked for every carrier. Time-stop and universe-destroying powers are banned.","archetype":"captureflag_custom","primary":["dx","wi"],"secondary":["st","lk"],"actions":[{"l":"Enemy elimination","p":3,"h":null},{"l":"Flag steal","p":10,"h":null},{"l":"Flag return","p":15,"h":null},{"l":"Winning capture","p":10,"h":null},{"l":"Time of possession (per second)","p":0.01,"h":null}],"weights":{"str":10,"con":10,"dex":25,"wis":20,"int":15,"cha":5,"lck":15}},{"name":"Cricket","category":"Sport","competitors":11,"description":"Teams compete through batting, bowling, and fielding, accumulating runs while attempting to dismiss opposing batsmen.","archetype":"boxscore","primary":["dx","st"],"secondary":["at","lk"],"actions":[{"l":"Run","p":1,"h":null},{"l":"boundary","p":4,"h":null},{"l":"six","p":6,"h":null},{"l":"wicket","p":8,"h":null},{"l":"catch","p":5,"h":null},{"l":"run-out","p":6,"h":null}],"weights":{"str":10,"con":15,"dex":20,"wis":15,"int":15,"cha":5,"lck":20}},{"name":"Football","category":"Sport","competitors":11,"description":"Both sides of the ball: 11 players per team play offense and defense. Passing, rushing, receiving, kicking, tackles, sacks, turnovers and special teams all score fantasy points.","archetype":"football_custom","primary":["it","at"],"secondary":["dx","st"],"actions":[{"l":"Reception","p":1,"h":null},{"l":"Passing yard","p":0.04,"h":null},{"l":"Passing TD","p":4,"h":null},{"l":"Interception thrown","p":-2,"h":null},{"l":"Rushing / receiving yard","p":0.1,"h":null},{"l":"Rushing / receiving TD","p":6,"h":null},{"l":"2-point conversion","p":2,"h":null},{"l":"Fumble lost","p":-2,"h":null},{"l":"Sack","p":1,"h":null},{"l":"Interception caught","p":2,"h":null},{"l":"Fumble recovery","p":2,"h":null},{"l":"Defensive safety","p":2,"h":null},{"l":"Blocked kick","p":2,"h":null},{"l":"Defensive / special teams TD","p":6,"h":null},{"l":"Solo tackle","p":1.5,"h":null},{"l":"Assisted tackle","p":0.75,"h":null},{"l":"Tackle for loss","p":2.5,"h":null}],"weights":{"str":20,"con":20,"dex":20,"wis":15,"int":10,"cha":0,"lck":15}},{"name":"Gladiator Arena","category":"Combat","competitors":11,"description":"Contestants enter an Ancient Roman arena and face five rounds of increasingly difficult armed combatants.","archetype":"battlefield","primary":["at","dx"],"secondary":["co","lk"],"actions":[{"l":"Enemy defeated","p":5,"h":null},{"l":"damage","p":1,"h":null},{"l":"weapon disarm","p":5,"h":null},{"l":"round cleared","p":8,"h":null},{"l":"final victory","p":25,"h":null}],"weights":{"str":25,"con":25,"dex":20,"wis":10,"int":5,"cha":0,"lck":15}},{"name":"Grand Prix Showdown","category":"Racing","competitors":11,"description":"Contestants compete in a high-speed motorcycle race across a dangerous desert course filled with hazards and opponents.","archetype":"race","primary":["dx","at"],"secondary":["it","lk"],"actions":[{"l":"Distance","p":1,"h":null},{"l":"overtake","p":3,"h":null},{"l":"hazard cleared","p":3,"h":null},{"l":"opponent passed","p":3,"h":null},{"l":"finish","p":15,"h":null},{"l":"victory","p":20,"h":null}],"weights":{"str":15,"con":15,"dex":35,"wis":15,"int":5,"cha":0,"lck":15}},{"name":"High Stakes Poker Night","category":"Social","competitors":11,"description":"Contestants compete in a poker tournament where bluffing, betting, probability, and risk management determine success.","archetype":"round","primary":["ch","lk"],"secondary":["wi","it"],"actions":[{"l":"Winning hand","p":5,"h":null},{"l":"major pot","p":10,"h":null},{"l":"successful bluff","p":8,"h":null},{"l":"elimination","p":10,"h":null},{"l":"tournament win","p":25,"h":null}],"weights":{"str":0,"con":0,"dex":0,"wis":25,"int":15,"cha":20,"lck":40}},{"name":"Legends of the Hidden Temple","category":"Adventure","competitors":11,"description":"Teams navigate physical challenges, solve temple puzzles, retrieve artifacts, and survive a final temple run.","archetype":"round","primary":["dx","it"],"secondary":["st","lk"],"actions":[{"l":"Puzzle","p":5,"h":null},{"l":"obstacle","p":3,"h":null},{"l":"artifact","p":10,"h":null},{"l":"temple room","p":5,"h":null},{"l":"final escape","p":20,"h":null}],"weights":{"str":10,"con":15,"dex":20,"wis":20,"int":15,"cha":0,"lck":20}},{"name":"Prison Break","category":"Adventure","competitors":11,"description":"Teams escape a heavily guarded prison by solving puzzles, avoiding guards, finding equipment, and reaching extraction.","archetype":"round","primary":["dx","it"],"secondary":["wi","lk"],"actions":[{"l":"Guard bypass","p":4,"h":null},{"l":"puzzle","p":5,"h":null},{"l":"equipment","p":3,"h":null},{"l":"teammate rescued","p":5,"h":null},{"l":"escape","p":20,"h":null}],"weights":{"str":10,"con":10,"dex":20,"wis":20,"int":20,"cha":5,"lck":15}},{"name":"Siege Defense","category":"Survival","competitors":11,"description":"Contestants defend a fortress through escalating waves of attackers while managing resources, positioning, and defensive systems.","archetype":"round","primary":["at","wi"],"secondary":["rn","co"],"actions":[{"l":"Enemy defeated","p":2,"h":null},{"l":"structure defended","p":5,"h":null},{"l":"wave survived","p":5,"h":null},{"l":"boss defeated","p":10,"h":null}],"weights":{"str":20,"con":20,"dex":10,"wis":20,"int":20,"cha":0,"lck":10}},{"name":"Soccer","category":"Sport","competitors":11,"description":"Managers select an 11-player lineup and accumulate traditional soccer statistics through goals, assists, saves, tackles, and defensive actions.","archetype":"boxscore","primary":["dx","wi"],"secondary":["at","lk"],"actions":[{"l":"Goal","p":8,"h":null},{"l":"assist","p":5,"h":null},{"l":"shot on target","p":2,"h":null},{"l":"tackle","p":2,"h":null},{"l":"interception","p":2,"h":null},{"l":"save","p":4,"h":null},{"l":"clean sheet","p":5,"h":null}],"weights":{"str":10,"con":10,"dex":25,"wis":15,"int":15,"cha":5,"lck":20}},{"name":"Squid Games","category":"Survival","competitors":11,"description":"Contestants progress through a sequence of escalating elimination games where survival, strategy, speed, and luck determine advancement.","archetype":"battlefield","primary":["lk","dx"],"secondary":["wi","co"],"actions":[{"l":"Round survived","p":5,"h":null},{"l":"objective","p":5,"h":null},{"l":"elimination","p":10,"h":null},{"l":"final round","p":15,"h":null},{"l":"overall win","p":30,"h":null}],"weights":{"str":15,"con":20,"dex":20,"wis":15,"int":5,"cha":0,"lck":25}},{"name":"The Apprentice","category":"Social","competitors":11,"description":"Teams compete in business challenges involving sales, marketing, negotiation, leadership, and resource management.","archetype":"round","primary":["ch","it"],"secondary":["wi","lk"],"actions":[{"l":"Sale","p":3,"h":null},{"l":"profit +1 per $","p":2,"h":null},{"l":"successful pitch","p":5,"h":null},{"l":"negotiation","p":5,"h":null},{"l":"challenge win","p":15,"h":null}],"weights":{"str":0,"con":0,"dex":0,"wis":25,"int":25,"cha":40,"lck":10}},{"name":"Tug of War","category":"Strength","competitors":11,"description":"Teams compete in a pure strength contest where opposing sides attempt to pull the other across a designated line.","archetype":"duel","primary":["st","co"],"secondary":["lk","dx"],"actions":[{"l":"Strength clash won","p":5,"h":null},{"l":"opponent pulled","p":5,"h":null},{"l":"team victory","p":15,"h":null}],"weights":{"str":55,"con":25,"dex":5,"wis":0,"int":0,"cha":0,"lck":15}},{"name":"Zombie Outbreak Containment","category":"Survival","competitors":11,"description":"Teams enter an infected zone, rescue survivors, secure objectives, eliminate zombies, and prevent the outbreak from spreading.","archetype":"round","primary":["at","wi"],"secondary":["co","lk"],"actions":[{"l":"Zombie","p":2,"h":null},{"l":"survivor","p":5,"h":null},{"l":"zone secured","p":8,"h":null},{"l":"outbreak contained","p":15,"h":null},{"l":"civilian death","p":-5,"h":null}],"weights":{"str":20,"con":20,"dex":15,"wis":20,"int":10,"cha":0,"lck":15}}];


// ---- rules revision 2: Battle Bots, Chess Boxing, American Gladiators ----
(function () {
  const set = (name, o) => { const e = EVENTS_DB.find((x) => x.name === name); if (!e) throw new Error("missing event " + name); Object.assign(e, o); };
  set("Battle Bots", { archetype: "battlebots_custom", competitors: 4, description: "Contestants control customized combat robots and attempt to damage, disable, immobilize, or destroy opposing machines. Robots are built to resemble, and have the abilities of, the player controlling them. Robots fight within a defined arena until one is immobilized, disabled, or judged the winner. No external interference. Super abilities may temporarily enhance one weapon, movement system, shield, or repair action, but cannot instantly destroy an opponent. Four on four battle royale, one to thirty minutes.",
    actions: [{ l: "Damage", p: 1, h: null }, { l: "Weapon hit", p: 3, h: null }, { l: "Component destroyed", p: 5, h: null }, { l: "Immobilization", p: 10, h: null }, { l: "Knockout of an opponent", p: 15, h: null }, { l: "Judges decision match win", p: 10, h: null }], fixed: { catastrophe: 3 } });
  set("Chess Boxing", { archetype: "chessboxing_custom", competitors: 4, description: "Contestants alternate between chess rounds and boxing rounds, with victory possible through checkmate, knockout, resignation, or a referee decision. Seven rounds alternate chess, boxing, chess, boxing, chess, boxing, chess, one on one, head to head. Super abilities may enhance one chess decision or one boxing exchange, but cannot create an automatic checkmate or knockout.",
    actions: [{ l: "Chess piece captured", p: 1, h: null }, { l: "Check", p: 3, h: null }, { l: "Punch block", p: 0.5, h: null }, { l: "Boxing strike", p: 1, h: null }, { l: "Knockdown", p: 8, h: null }, { l: "Checkmate or KO", p: 20, h: null }] });
  set("American Gladiators", { archetype: "gladiators_custom", competitors: 5, description: "Contestants face a gauntlet of strength, agility, balance, and combat challenges against arena gladiators. The five events are Assault, Joust, Powerball, Pyramid, and finally the Eliminator. Each round has a defined opponent and survival condition. Super abilities may enhance one attack, defense, movement, or weapon interaction per round but cannot automatically defeat the round's opponent. One on one, head to head, and every team member must compete once. The team captain selects which member goes into which event.",
    actions: [{ l: "Obstacle cleared", p: 3, h: null }, { l: "Event won", p: 1, h: null }, { l: "Gladiator defeated", p: 8, h: null }, { l: "Finish", p: 15, h: null }, { l: "Fastest time", p: 10, h: null }] });
})();

// ---- rules revision 3: Corn Hole, Haunted House Gauntlet ----
(function () {
  const set = (name, o) => { const e = EVENTS_DB.find((x) => x.name === name); if (!e) throw new Error("missing event " + name); Object.assign(e, o); };
  set("Corn Hole", { archetype: "cornhole_custom", rank: "B", category: "Sport", competitors: 6, description: "Contestants throw bean bags at raised boards, scoring for bags on the board and bags through the hole. Two on two, in doubles teams. Games go first to 21, win by 2, and every match is best of three games. A cornhole is a bag that goes through the hole and is worth 3 points. A woody is a bag that lands and stays on top of the board, or hangs in the hole or off the edge without touching the ground, and is worth 1 point. A bag that misses the board or touches the ground is worth 0. Contestants throw a fixed number of bags from behind the foul line. Super abilities may improve one throw or provide one controlled reroll, but cannot automatically score a hole in one.",
    actions: [{ l: "Woody", p: 1, h: null }, { l: "Cornhole", p: 3, h: null }, { l: "Game win", p: 5, h: null }, { l: "Match win", p: 5, h: null }] });
  set("Haunted House Gauntlet", { archetype: "hauntedhouse_custom", rank: "D", category: "Survival", competitors: 5, description: "Contestants spend the night navigating a haunted environment while completing objectives and resisting fear. The objectives are to turn on the power source, solve the murder mystery, clear the area of supernatural disturbances, recover the artifacts, locate the safe house, and stay the whole night. A contestant touched by a ghost is paralyzed by fear and counts as frightened, and a frightened contestant must return to the safe house for five minutes before returning to the event. Whichever team has the most survivors wins, and the tiebreak goes to the team with the most artifacts. Super abilities may reduce one fear effect, reveal one nearby objective, or provide one temporary defensive advantage, but cannot skip the entire course. Individual timed challenge, sixty minutes.",
    actions: [{ l: "Clue found", p: 1, h: null }, { l: "Objective complete", p: 5, h: null }, { l: "Scare resisted", p: 3, h: null }, { l: "Room cleared", p: 5, h: null }, { l: "Stay whole night", p: 15, h: null }, { l: "Frightened", p: -2, h: null }], fixed: { catastrophe: 3 } });
})();


// ---- rules revision 5: Basketball becomes a full 48 minute game ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Basketball"); if (!e) throw new Error("missing Basketball");
  Object.assign(e, { description: "A full basketball game. Four 12 minute quarters, a 24 second shot clock that resets to 14 after an offensive rebound, and 5 minute overtimes until someone wins. Players score twos, threes and free throws, grab rebounds, hand out assists, steal, block, and commit violations and fouls. Six personal fouls and a player is out, two technicals and a player is ejected, and a team in the bonus sends the other side to the line. Fantasy points come from each player's own box score.",
    actions: [{ l: "Point", p: 1, h: null }, { l: "Three-pointer made", p: 1, h: null }, { l: "Field goal made", p: 2, h: null }, { l: "Field goal attempted", p: -1, h: null }, { l: "Free throw made", p: 1, h: null }, { l: "Free throw attempted", p: -1, h: null }, { l: "Rebound", p: 1, h: null }, { l: "Assist", p: 2, h: null }, { l: "Steal", p: 4, h: null }, { l: "Block", p: 4, h: null }, { l: "Turnover", p: -2, h: null }] });
})();

// ---- rules revision 6: Battle of the Bands becomes a judged head-to-head set with a hybrid judge and crowd vote ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Battle of the Bands"); if (!e) throw new Error("missing Battle of the Bands");
  Object.assign(e, { description: "Two bands take the stage head to head. Each band plays two or three original songs, and the sets alternate song by song with the audience between them. Judges score each performer from 3 to 10 per song, and the judges make up 80 percent of the result while the crowd cheer-meter makes up the other 20 percent and breaks ties. Live performance only, no backing tracks. Missed notes, technical failures, lucky moments, band chemistry, a winning band, and the crowd favorite all move the scoreboard. Every competitor who plays earns participation.",
    actions: [{ l: "Scaled performance", p: 3, h: 10 }, { l: "Participation", p: 3, h: null }, { l: "Missed note", p: -1, h: null }, { l: "Technical failure", p: -3, h: null }, { l: "Lucky memorable moment", p: 2, h: null }, { l: "Chemistry cohesive", p: 4, h: null }, { l: "Chemistry fusion", p: 5, h: null }, { l: "Chemistry clash", p: -3, h: null }, { l: "Judge win", p: 5, h: null }, { l: "Crowd favorite", p: 5, h: null }, { l: "Catastrophe", p: -5, h: -14 }] });
})();

// ---- rules revision 10: Battle Royale, eleven a squad, shrinking grid island, scored per action ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Battle Royale"); if (!e) throw new Error("missing Battle Royale");
  Object.assign(e, { competitors: 11, description: "Two squads of 11 fight on a 5 by 5 grid island. Each round more grid zones shut, and anyone in a shut zone, or who steps into one, is instantly eliminated. Fighters start with 50 health plus a health modifier, a backpack of survival supplies, and up to three special abilities. Loot caches hold weapons, armor, equipment and gold. The last squad standing wins.",
    actions: [{ l: "Damaging hit", p: 1, h: null }, { l: "Elimination", p: 5, h: null }, { l: "Assist", p: 2, h: null }, { l: "Loot or supply drop", p: 2, h: null }, { l: "Gold collected (per gold)", p: 0.1, h: null }, { l: "Final 5", p: 3, h: null }, { l: "Final 3", p: 5, h: null }, { l: "Survivor bonus (all survivors on one squad)", p: 10, h: null }, { l: "Squad victory", p: 10, h: null }, { l: "Friendly fire", p: -2, h: null }, { l: "Friendly elimination", p: -4, h: null }, { l: "Participation", p: 3, h: null }, { l: "Catastrophe (shut zone)", p: -5, h: null }] });
})();

// ---- rules revision 11: Iron Chef, four chefs a side, one course each, three judges, one secret ingredient ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Iron Chef"); if (!e) throw new Error("missing Iron Chef");
  Object.assign(e, { archetype: "ironchef_custom", competitors: 4,
    description: "Two teams of four chefs cook a four course meal against the clock. Each chef cooks one course: soup or salad, appetizer, main course and sides, or dessert. Every dish must feature one secret ingredient, revealed as the battle begins, and three judges score each dish out of 20. The team with the most judge points wins.",
    actions: [{ l: "Judging point (out of 60 per dish)", p: 0.2, h: null }, { l: "Perfect judge score (20 out of 20)", p: 2, h: null }, { l: "Highest-scoring dish", p: 3, h: null }, { l: "Course matchup won", p: 2, h: null }, { l: "Winning team member", p: 1, h: null }, { l: "Secret ingredient used", p: 2, h: null }, { l: "Dish finished on time", p: 1, h: null }, { l: "Successful technique", p: 2, h: null }, { l: "Catastrophe (burned or fire)", p: -3, h: null }, { l: "Dish unfinished when presented", p: -5, h: null }, { l: "Secret ingredient missing (disqualified)", p: -5, h: null }, { l: "Special ability backfires", p: -2, h: null }] });
})();

// ---- rules revision 12: Dance Off, two crews of five, solo battles then crew routines, the crowd decides ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Dance Off"); if (!e) throw new Error("missing Dance Off");
  Object.assign(e, { archetype: "danceoff_custom", competitors: 5,
    description: "Two crews of five battle head to head in a street dance-off, freestyling to DJ-chosen tracks. Five solo 1v1 battles run first, one dancer from each crew at a time, then four crew routines in groups of 2, 3, 4 and 5, each answered by the opposing crew. Dancers freeze when the DJ drops the beat. The crowd decides every matchup, and the crew with the most matchups wins the Dance-Off.",
    actions: [{ l: "Every second dancing in the circle", p: 0.1, h: null }, { l: "Complete solo performance", p: 3, h: null }, { l: "Win 1v1 matchup", p: 3, h: null }, { l: "Crew wins overall Dance-Off", p: 3, h: null }, { l: "Successful freeze stop", p: 1, h: null }, { l: "Minor stumble or loss of balance", p: -1, h: null }, { l: "Major stumble, botched move or choreography failure", p: -2, h: null }, { l: "Fall to the floor unintentionally", p: -3, h: null }, { l: "Collision with another dancer", p: -3, h: null }, { l: "Complete routine failure or premature exit", p: -4, h: null }] });
})();

// ---- rules revision 13: Laser Tag, team deathmatch with three lives each, friendly fire on ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Laser Tag"); if (!e) throw new Error("missing Laser Tag");
  Object.assign(e, { archetype: "lasertag_custom", competitors: 7,
    description: "Team deathmatch with seven players a side in a ten minute match, friendly fire on. Each player has three lives. A hit on a sensor takes one life and deactivates that player for five seconds. Players who lose all three lives walk to the dead zone. A team wins by eliminating every enemy, or with the most lives left at time-out.",
    actions: [{ l: "Enemy hit", p: 1, h: null }, { l: "Friendly fire", p: -1, h: null }, { l: "Enemy eliminated", p: 3, h: null }, { l: "Shot accuracy (percent times 0.1)", p: 0.1, h: null }, { l: "Headshot (headband sensor)", p: 2, h: null }, { l: "Lives remaining (2 each)", p: 2, h: null }] });
})();

// ---- rules revision 9: Legends of the Hidden Temple becomes eleven competitors across six temple events ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Legends of the Hidden Temple"); if (!e) throw new Error("missing Legends of the Hidden Temple");
  Object.assign(e, { archetype: "legend_custom", competitors: 11,
    description: "Eleven competitors per team across six temple events. Two cross the moat, two climb the Steps of Knowledge, one plays Temple Games Event One, one plays Temple Games Event Two, two play Temple Games Event Three, and three run the Hidden Temple. Points for winning each event, for pendants and puzzles and rooms, for the artifact, and for time left. Captured runners can hand over a Pendant of Life to go free. Most events won takes the legend, and the fastest artifact recovery breaks a tie.",
    actions: [{ l: "Event win", p: 5, h: null }, { l: "Pendant earned", p: 3, h: null }, { l: "Pendant used", p: 3, h: null }, { l: "Puzzle solved", p: 2, h: null }, { l: "Room entered", p: 1, h: null }, { l: "Artifact recovered", p: 10, h: null }, { l: "Time remaining", p: 1, h: 10 }, { l: "Catastrophe", p: -5, h: null }] });
})();

// ---- rules revision 10: Dodgeball Blitz becomes a best of five series of six-a-side games with out conditions and scoring ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Dodgeball Blitz"); if (!e) throw new Error("missing Dodgeball Blitz");
  Object.assign(e, { description: "Two teams of six, six balls each, play best of five games, first to three wins. Each game runs three to five minutes. A player is out by being hit by a live ball, by having a throw caught, by stepping out of bounds or by an unclean block. A game ends when one team is fully out, or when time runs out and the team with more players left wins it. Catching a throw brings one eliminated teammate back into the game. A catastrophe takes a player out for the rest of the series.",
    actions: [{ l: "Hit player", p: 3, h: null }, { l: "Caught ball", p: 5, h: null }, { l: "Dodge", p: 3, h: null }, { l: "Final player knockout", p: 10, h: null }, { l: "Elimination", p: -2, h: null }, { l: "Catastrophe", p: -5, h: null }] });
})();

// ---- rules revision 11: Family Feud becomes two families of five, five rounds with multipliers, steals, and a Fast Money finish ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Family Feud"); if (!e) throw new Error("missing Family Feud");
  Object.assign(e, { description: "Two families of five compete for points across five rounds. Each round a survey question goes to a face-off between one representative from each family. The family with the higher ranked answer takes control and decides whether to play or pass the board. Players take turns going down the line with no consulting, and three strikes hand the board to the other family for one consensus steal. Rounds are worth face value, double, triple, triple, then a sudden death lightning round, and the multiplier sets the family points that decide who advances. The family in front after the regular rounds advances to Fast Money, where two members answer five rapid questions and a combined 200 points or more wins the grand prize.",
    actions: [{ l: "Board answer, survey points / 10", p: 1, h: null }, { l: "Face-off control, fast buzz in", p: 2, h: null }, { l: "Steal, blanket points to the stealing family", p: 3, h: null }, { l: "Fast Money answer, survey points / 10", p: 1, h: null }, { l: "Fast Money 200 or more, whole family", p: 10, h: null }, { l: "Strike, wrong answer or X", p: -2, h: null }, { l: "Gaff", p: -2, h: null }] });
})();
// ---- rules revision 4: Alliance Island becomes a sixty day tribe-and-jury game ----
(function () {
  const set = (name, o) => { const e = EVENTS_DB.find((x) => x.name === name); if (!e) throw new Error("missing event " + name); Object.assign(e, o); };
  set("Alliance Island", { archetype: "allianceisland_custom", competitors: 7, category: "Social", primary: ["ch", "wi"], secondary: ["it", "co"],
    description: "Nine weeks on an island. A host brings two tribes together to compete in challenges for supplies, and the losing tribe must vote one of its own members out at tribal council. Castaways form alliances, hunt for hidden immunity idols, and aim to outlast the rest. When nine castaways remain the tribes merge, and every challenge becomes an individual fight for immunity, which makes the winner safe from the vote that night. This continues until two castaways are left. The final two plead their case to a jury made up of the last seven castaways voted out, and the jury crowns the Sole Survivor.",
    actions: [{ l: "Challenge contribution", p: 2, h: null }, { l: "Tribe wins supplies", p: 3, h: null }, { l: "Alliance formed", p: 2, h: null }, { l: "Idol found", p: 4, h: null }, { l: "Survive tribal council", p: 3, h: null }, { l: "Orchestrate a vote", p: 4, h: null }, { l: "Make the merge", p: 5, h: null }, { l: "Individual immunity", p: 10, h: null }, { l: "Jury seat", p: 3, h: null }, { l: "Final two", p: 8, h: null }, { l: "Jury vote", p: 3, h: null }, { l: "Sole Survivor", p: 15, h: null }],
    weights: { str: 8, con: 12, dex: 8, wis: 20, int: 15, cha: 30, lck: 7 } });
})();
// ---- rules revision: Naked & Afraid, Arm Wrestling Tournament, Track & Field Events, Prison Break ----
(function () {
  const set = (name, o) => { const e = EVENTS_DB.find((x) => x.name === name); if (!e) throw new Error("missing event " + name); Object.assign(e, o); };
  set("Naked & Afraid", { archetype: "nakedafraid_custom", description: "Contestants survive in a hostile wilderness with minimal equipment while securing shelter, water, food, and safety. An 11 day, 10 night event with a task to complete each day. If a team fails the daily task, that team must eliminate one player from its own team.", weights: { str: 15, con: 25, dex: 15, wis: 25, int: 10, cha: 0, lck: 10 }, fixed: { participation: 2.5, catastrophe: 5 },
    actions: [{ l: "Build/Maintain Shelter/Tools", p: 5, h: null }, { l: "Gather/Cook Food", p: 3, h: null }, { l: "Find Drinking Water", p: 5, h: null }, { l: "Successful hunt", p: 8, h: null }, { l: "Successful Fire Build/Resupply", p: 3, h: null }, { l: "Survival milestone, complete daily task", p: 10, h: null }] });
  set("Arm Wrestling Tournament", { archetype: "armwrestle_custom", description: "Single-elimination strength event where contestants battle one-on-one until one competitor remains. Each match is best of three. Never a match between teammates. If no opponents remain to compete, the remaining team wins.", weights: { str: 55, con: 25, dex: 18, wis: 0, int: 0, cha: 0, lck: 2 }, fixed: { participation: 3, catastrophe: 5 },
    actions: [{ l: "Match win", p: 5, h: null }, { l: "Opponent pinned", p: 5, h: null }, { l: "Event win, not eliminated", p: 10, h: null }] });
  set("Track & Field Events", { description: "Each team competes across 11 athletic disciplines testing speed, strength, jumping, throwing, and endurance against another team, one-vs-one, head-to-head. Team captains select which teammate runs which event, putting the best suited athlete in each. Each teammate must compete at least once and in no more than one event: 100-meter dash, long jump, shot put, high jump, 400-meter run, 110-meter hurdles, discus throw, pole vault, javelin throw, 1500-meter run, and 3000-meter steeplechase. Each event is scored individually: 2 points for competing and 8 points for the event win.", weights: { str: 20, con: 20, dex: 30, wis: 10, int: 10, cha: 0, lck: 10 }, fixed: { participation: 0, catastrophe: 5 },
    actions: [{ l: "Competing in event, participation", p: 2, h: null }, { l: "Event win", p: 8, h: null }, { l: "Overall team win, each teammate", p: 10, h: null }] });
  set("Prison Break", { archetype: "prisonbreak_custom", description: "Teams, locked up individually, escape a heavily guarded prison by any means possible: avoiding guards, taking out potential threats, creating distractions and diversions, finding equipment, digging, climbing, and reaching an extraction point for an eventual escape. Individuals can use one instance of their ability once freed from their cells. Once an alarm has been sounded, more guards become present.", weights: { str: 10, con: 10, dex: 20, wis: 20, int: 20, cha: 5, lck: 15 }, fixed: { participation: 3, catastrophe: 5 },
    actions: [{ l: "Guard bypass/incapacitate/evade", p: 4, h: null }, { l: "Escape cell", p: 5, h: null }, { l: "Equipment gather/craft", p: 3, h: null }, { l: "Teammate rescued", p: 5, h: null }, { l: "Escape prison", p: 20, h: null }, { l: "Alarm sounded", p: -4, h: null }] });
})();

const CUSTOM_ARCHETYPES = new Set(["lasertag_custom", "danceoff_custom", "ironchef_custom", "royalrumble_custom", "legend_custom", "football_custom", "basketball_custom", "guts_custom", "trivia_custom", "battleroyale_custom", "bandbattle_custom", "hotdog_custom", "inferno_custom", "dodgeball_custom", "feud_custom", "sharktank_custom", "boxing_custom", "roastbattle_custom", "ninjawarrior_custom", "hollywoodsquares_custom", "captureflag_custom", "trackfield_custom", "nakedafraid_custom", "armwrestle_custom", "prisonbreak_custom", "battlebots_custom", "baseball_custom", "chessboxing_custom", "gladiators_custom", "cornhole_custom", "hauntedhouse_custom", "allianceisland_custom"]);

const DURATIONS = [
  { key: "short", label: "Short", note: "Quick sim, fewer plays" },
  { key: "medium", label: "Medium", note: "Standard length" },
  { key: "long", label: "Long", note: "Extended, more variance" },
];

// ============================= RNG HELPERS =============================
function rnd() { return Math.random(); }
function luckShift(luck) {
  const bias = (luck - 11) / 9;
  return (rnd() - 0.5) * 0.4 + bias * 0.25;
}
function weightedPick(items, weightFn) {
  const weights = items.map((it) => Math.max(0.01, weightFn(it)));
  const total = weights.reduce((a, b) => a + b, 0);
  let r = rnd() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

// ============================= BER (BASE EVENT RATING) =============================
function computeBER(p, w) {
  return (p.st * w.str + p.co * w.con + p.dx * w.dex + p.wi * w.wis + p.it * w.int + p.ch * w.cha + p.lk * w.lck) / 100;
}
function finalPerformance(p, w) {
  const ber = computeBER(p, w);
  const randomRoll = (rnd() - 0.5) * 4 + luckShift(p.lk) * 3;
  return ber + randomRoll;
}

// ============================= SHARED STAT HELPERS =============================
// RULE: every competitor who takes part banks participation points (1.0-3.0). Nobody finishes at 0.
// The ONLY way to finish at or below zero is a catastrophe (knockout, disqualification, equipment
// disaster...), which voids participation credit and applies a heavy penalty.
const r1 = (x) => Math.round(x * 10) / 10;

const CATASTROPHE_TABLE = [
  { id: "ko", text: "is knocked unconscious and carried off", penalty: [7, 12] },
  { id: "dq", text: "is disqualified for a flagrant rules violation", penalty: [8, 14] },
  { id: "gear", text: "suffers a catastrophic equipment failure", penalty: [6, 10] },
  { id: "collapse", text: "collapses from total exhaustion and is pulled from the event", penalty: [6, 10] },
  { id: "freeze", text: "freezes completely on the biggest stage and walks off", penalty: [5, 9] },
  { id: "blunder", text: "makes a legendary, game-changing blunder", penalty: [6, 11] },
];
// per-attempt chance, scaled so a typical competitor has roughly a 1.5-5% chance across the whole event
let FIXED = null; // per-event overrides: { participation, catastrophe }
function catastropheChance(p, attempts) {
  const base = Math.max(0.008, Math.min(0.05, 0.016 + (11 - p.lk) * 0.0018 + (11 - p.co) * 0.0012));
  return base / Math.max(1, attempts || 1);
}
// Applies a catastrophe to box[p.n]. `label` / `penalty` may be supplied by the event (e.g. "crash", -10).
function markCatastrophe(box, p, label, penalty) {
  const b = box[p.n];
  if (!b || b.catastrophe) return null;
  const c = CATASTROPHE_TABLE[Math.floor(rnd() * CATASTROPHE_TABLE.length)];
  const pen = FIXED && FIXED.catastrophe != null ? FIXED.catastrophe : penalty != null ? Math.abs(penalty) : c.penalty[0] + rnd() * (c.penalty[1] - c.penalty[0]);
  b.catastrophe = label || c.text;
  b.penalty = -r1(pen);
  b.fp += b.penalty;
  return { text: label || c.text, penalty: b.penalty };
}
// Called at the very end of every engine: bank participation, floor ordinary performances, round numbers.
function finishBox(box, roster) {
  roster.forEach((p) => {
    const b = box[p.n];
    if (!b) return;
    if (b.catastrophe) {
      b.participation = 0;
    } else {
      const part = FIXED && FIXED.participation != null ? FIXED.participation : r1(1 + ((p.co + p.wi) / 44) * 1.2 + rnd() * 0.8);
      b.participation = part;
      const earned = b.fp;
      b.fp = earned + part;
      if (b.fp < part) { b.fp = part; b.floored = true; }
    }
    b.fp = r1(b.fp);
    Object.keys(b).forEach((k) => { if (typeof b[k] === "number" && k !== "fp") b[k] = Math.round(b[k] * 100) / 100; });
  });
  return box;
}
function fpSum(box, team) { return r1(team.reduce((s, p) => s + (box[p.n] ? box[p.n].fp : 0), 0)); }
function newBox(players, proto) {
  const box = {};
  players.forEach((p) => (box[p.n] = { ...JSON.parse(JSON.stringify(proto || {})), fp: 0 }));
  return box;
}
function bump(box, name, key, n, pts) {
  const b = box[name];
  if (!b) return 0;
  b[key] = (b[key] || 0) + (n == null ? 1 : n);
  b.fp += pts || 0;
  return b[key];
}
function sleep(ms) { return new Promise((res) => setTimeout(res, ms)); }
// make sure every log line has a plain-English `text` the announcers (or the fallback script) can lean on
function ensureText(l) {
  if (l.text) return l;
  const who = l.player || l.qb || l.rb || l.kicker || "";
  const bits = [who, l.type].filter(Boolean).join(" ");
  const out = { ...l };
  out.text = (bits + (l.victim ? ` (victim: ${l.victim})` : "") + (l.target ? ` (target: ${l.target})` : "")).trim() || "a big moment";
  return out;
}


// ============================= FOOTBALL =============================
// Scoring (per master events doc): passing/rushing/receiving yard +0.1; reception +1; TD +6; INT -3; fumble -2; FG +3

// ============================= BASKETBALL =============================
// Scoring (per master events doc): point +1; rebound +2; assist +3; steal +4; block +4; 3PT bonus +2 (on top of the 3 points); turnover -2

// ============================= GLOBAL GUTS =============================
// Scoring (per master events doc): obstacle cleared +2; final checkpoint +5; Aggro Crag completion +15 (plus a station-placement bonus)
// ============================= GLOBAL GUTS =============================
// Real GUTS structure: four randomly-drawn events (one from each escalating round pool),
// capped by the Aggro Crag. Competitors run in the order the manager selected them (1-5).
const GUTS_POOLS_OLD = [
  [ // Event 1 — intro-level
    { n: "Obstacle Course Dash", d: "Classic all-in-one course: hurdles, crawl, climb, balance, sprint finish", w: { dx: 1.0, st: 0.6, co: 0.5 } },
    { n: "Basic Training", d: "Military-style course of cargo nets, rope climbs, low crawls and walls", w: { st: 1.0, co: 0.8, dx: 0.5 } },
    { n: "Sprint Relay", d: "Back-and-forth sprinting with handoffs and checkpoints", w: { dx: 1.2, co: 0.5 } },
    { n: "Shuttle Run", d: "Short burst sprints retrieving objects across short distances", w: { dx: 1.2, st: 0.4 } },
    { n: "Track Bike", d: "Traditional bike race around the track — pure speed, no gimmicks", w: { dx: 1.0, co: 0.7, st: 0.4 } },
    { n: "Scooter Dash", d: "Fast-paced scooter race with quick turns and tight control sections", w: { dx: 1.3, lk: 0.3 } },
    { n: "Treadmill Sprint", d: "High-speed treadmill run testing raw speed and pace", w: { dx: 1.0, co: 0.9 } },
    { n: "Cargo Net Climb", d: "Straightforward vertical net climb", w: { st: 1.2, dx: 0.5 } },
    { n: "Ladder Ascend", d: "Fixed ladder climbed as fast as possible — pure upper-body speed", w: { st: 1.1, dx: 0.6 } },
    { n: "Platform Balance", d: "Simple balance platforms over a short distance", w: { dx: 1.2, wi: 0.4 } },
    { n: "Log Jam", d: "Crossing stationary and lightly moving logs", w: { dx: 1.1, co: 0.4 } },
    { n: "Tightrope Traverse", d: "Straight-line tightrope walk — pure control under pressure", w: { dx: 1.3, wi: 0.5 } },
    { n: "Elastic Sports", d: "Bungee cords drag competitors back as they fight toward the goal", w: { st: 1.1, co: 0.7 } },
    { n: "Target Toss", d: "Throwing accuracy challenge", w: { dx: 1.0, wi: 0.6 } },
    { n: "Ring Toss Challenge", d: "Precision tosses into targets — low strain, high focus", w: { dx: 1.0, wi: 0.7, lk: 0.4 } },
  ],
  [ // Event 2 — water and grip enter
    { n: "Downhill Dash", d: "Fast descent course with obstacles and control elements", w: { dx: 1.1, co: 0.6 } },
    { n: "End Zone Run", d: "Football-style run — grab objects and score in the end zone", w: { st: 0.9, dx: 1.0 } },
    { n: "Slalom Run", d: "Weaving through cones at speed", w: { dx: 1.3, co: 0.4 } },
    { n: "Roller Race", d: "Rolling along an unstable resistance track requiring rhythm and balance", w: { dx: 1.0, co: 0.8 } },
    { n: "Pool Crossing", d: "Swim or platform crossing — water enters the equation", w: { co: 1.0, dx: 0.8 } },
    { n: "Hydro Dash", d: "Fast movement across a wet surface where footing matters", w: { dx: 1.1, co: 0.7 } },
    { n: "Slip Track", d: "Running a slick, wet lane where traction is the challenge", w: { dx: 1.2, lk: 0.5 } },
    { n: "Rope Climb Challenge", d: "Classic rope climb — grip strength and technique", w: { st: 1.3, co: 0.6 } },
    { n: "Balance Beam Blitz", d: "Narrow beam with movement and timing pressure", w: { dx: 1.3, wi: 0.4 } },
    { n: "Rolling Thunder", d: "Spinning logs force constant reactive adjustments", w: { dx: 1.2, co: 0.6 } },
    { n: "Tug of Force", d: "Head-to-head pulling challenge — raw strength and positioning", w: { st: 1.5, co: 0.8 } },
    { n: "Ball Blitz", d: "Fast throwing and collection of balls into targets under time pressure", w: { dx: 1.1, st: 0.5 } },
    { n: "Monkey Bars Extreme", d: "Overhead bar traverse — grip strength and endurance", w: { st: 1.2, co: 0.8 } },
    { n: "Ring Swing Traverse", d: "Swinging between rings across gaps", w: { st: 1.1, dx: 0.9 } },
  ],
  [ // Event 3 — height, water jets, disorientation
    { n: "Target Run", d: "Run the course, stop to hit targets, then continue", w: { dx: 1.0, wi: 0.8 } },
    { n: "Skybike", d: "Suspended bike race high above the arena — endurance plus nerve", w: { co: 1.1, dx: 0.8, wi: 0.5 } },
    { n: "Water Gauntlet", d: "Crossing a pool while powerful jets blast you sideways", w: { st: 1.0, co: 1.0, dx: 0.6 } },
    { n: "Water Wall Climb", d: "Vertical climb with water rushing down over the holds", w: { st: 1.3, co: 0.9 } },
    { n: "Rock Wall Sprint", d: "Timed climb with route choices and technical holds", w: { st: 1.1, dx: 0.8, it: 0.4 } },
    { n: "Vertical Limit", d: "Tall endurance climb where pacing and stamina decide it", w: { co: 1.4, st: 0.9 } },
    { n: "Spiral of Doom", d: "Rotating structure — balance while completely disoriented", w: { dx: 1.2, co: 0.7, wi: 0.5 } },
    { n: "Spin Cycle", d: "Spinning platform challenge that wrecks equilibrium", w: { dx: 1.1, co: 0.8 } },
    { n: "Twister Run", d: "Running course with wind and rotation effects", w: { dx: 1.1, st: 0.6, co: 0.6 } },
    { n: "Weighted Carry", d: "Hauling heavy objects across a course", w: { st: 1.5, co: 1.0 } },
    { n: "Cannonball Run", d: "Launching and carrying objects across timed obstacles", w: { st: 1.2, dx: 0.8 } },
    { n: "Target Shoot", d: "Moving accuracy challenge at added distance", w: { rg: 1.0, dx: 0.9, wi: 0.5 } },
    { n: "Hang Tough", d: "Suspended ring-hanging endurance battle — grip fatigue decides everything", w: { co: 1.4, st: 1.0 } },
    { n: "Overhead Ladder", d: "Moving across an overhead ladder under heavy fatigue", w: { st: 1.2, co: 1.0 } },
  ],
  [ // Event 4 — pre-Crag chaos
    { n: "Water Gauntlet", d: "Late-stage jet chaos designed to shake up the standings", w: { st: 1.0, co: 1.1, lk: 0.5 } },
    { n: "Water Wall Climb", d: "High-fatigue version where endurance decides it", w: { st: 1.2, co: 1.2 } },
    { n: "Vertical Limit", d: "A draining endurance climb right before the final", w: { co: 1.5, st: 0.9 } },
    { n: "Rope Climb Challenge", d: "High-fatigue rope climb where grip failure is a real risk", w: { st: 1.3, co: 1.0 } },
    { n: "Dizzy Dash", d: "High-intensity disorientation run with competitors heavily impaired", w: { dx: 1.1, co: 0.9, lk: 0.6 } },
    { n: "Spiral of Doom", d: "Brutal late-stage rotation with tighter paths", w: { dx: 1.2, co: 0.9 } },
    { n: "Rolling Thunder", d: "Fatigue-breaker logs where balance failures are common", w: { dx: 1.2, co: 0.8 } },
    { n: "Rocket Launch", d: "Explosive launch-and-grab requiring power and timing", w: { st: 1.3, dx: 0.9 } },
    { n: "Swing Shot", d: "Swinging to reach distant targets — momentum control under stress", w: { st: 1.0, dx: 1.1 } },
    { n: "Trampoline Grab", d: "High jump timing with precise mid-air control", w: { dx: 1.3, st: 0.7 } },
    { n: "High Ball Capture", d: "Catching objects at peak height and speed", w: { dx: 1.2, st: 0.6, lk: 0.4 } },
  ],
];

// ============================= TRIVIA TITANS =============================
// Scoring (per master events doc): correct answer +3; difficult answer +5; streak +3; bonus round +10

// ============================= BATTLE ROYALE =============================
// Scoring (per master events doc): damage +1; elimination +10; loot +2; final 5 +10; final 3 +15; victory +25 (bonuses stack as you advance further)
// ============================= BATTLE ROYALE =============================
// TEAM-BASED squad warfare, not a free-for-all. Teammates fight together and never
// intentionally target each other. Rare exceptions: accidental friendly fire in the chaos,
// and — very rarely — a genuinely treacherous character turning on their own squad.
// Scoring: damage +1; elimination +10; loot +2; final 5 +10; final 3 +15; victory +25

// ============================= GENERIC EVENT ENGINES (BER-driven) =============================





// ============================= BATTLE OF THE BANDS =============================
const BAND_ROLES = [
  { key: "LeadVocals", label: "Lead Vocals", fit: (p) => p.ch * 2 + p.lk },
  { key: "LeadGuitar", label: "Lead Guitar", fit: (p) => p.dx * 2 + p.ch },
  { key: "RhythmGuitar", label: "Rhythm Guitar", fit: (p) => p.dx * 1.5 + p.co },
  { key: "Bass", label: "Bass", fit: (p) => p.co * 1.5 + p.st },
  { key: "Drums", label: "Drums", fit: (p) => p.st * 1.5 + p.co },
  { key: "Keys", label: "Keys / Synth", fit: (p) => p.it * 2 + p.wi },
  { key: "Backup", label: "Backup Vocals & Stage Presence", fit: (p) => p.ch + p.dx },
];
function assignBandRoles(players) {
  const pool = [...players];
  const roles = {};
  BAND_ROLES.slice(0, -1).forEach((r) => {
    const sorted = [...pool].sort((a, b) => r.fit(b) - r.fit(a));
    const picked = sorted[0];
    pool.splice(pool.indexOf(picked), 1);
    roles[r.key] = picked;
  });
  roles[BAND_ROLES[BAND_ROLES.length - 1].key] = pool[0];
  return roles;
}
function musicalGenreOf(p) {
  const genres = { st: "Metal/Rock", co: "Punk", dx: "Funk/Jazz", wi: "Folk/Soul", it: "Prog/Electronic", ch: "Pop" };
  let best = "ch", bestVal = -1;
  Object.keys(genres).forEach((k) => { if (p[k] > bestVal) { bestVal = p[k]; best = k; } });
  return genres[best];
}
// Scoring (per master events doc): judge win +10; crowd favorite +5; flawless performance +3; missed note -1; technical failure -3; performance flop -5
// Scored across three dimensions — Musical Talent, Appearance, Wow Factor — plus a band-chemistry modifier from clashing/blending musical genres across all 7 roles.

// ============================= HOT DOG EATING CONTEST =============================

// ============================= TOWERING INFERNO =============================

// ============================= DODGEBALL BLITZ =============================

// ============================= FAMILY FEUD =============================

// ============================= SHARK TANK =============================

// ============================= BOXING (bespoke) =============================

// ============================= ROAST BATTLE =============================

// ============================= HOLLYWOOD SQUARES =============================
// 11 per side: 9 celebrities fill the tic-tac-toe board, 2 are the contestants.
// Contestants play against the OPPOSING team's board. A square gives a true-or-false
// statement (sometimes an honest one, sometimes a deliberate bluff to bait a wrong call).
// The contestant must judge it. Correct call claims the square; wrong call gives it away.
// Scoring: correct answer +3; square claimed +2; three-in-row +10; winning round +10

// ============================= NINJA WARRIOR =============================

// ============================= FOOTBALL (full offense + defense scoring sheet) =============================
// Reception 1.0 | Pass yd 0.04 | Pass TD 4 | INT thrown -2 | Rush/Rec yd 0.1 | Rush/Rec TD 6 | 2-pt conv 2 | Fumble lost -2
// Sack 1 | INT caught 2 | Fumble recovery 2 | Safety 2 | Blocked kick 2 | Def/ST TD 6 | Solo tackle 1.5 | Assisted tackle 0.75 | TFL 2.5
// (Kicking carried over from the original sheet: field goal +3, extra point +1.)
// All 11 players play both ways: offense by the lineup slots, defense auto-assigned (4 DL, 3 LB, 4 DB) by attributes.
const FB_SCORING = [
  { label: "Reception", pts: 1 }, { label: "Passing yard", pts: 0.04 }, { label: "Passing TD", pts: 4 }, { label: "Interception thrown", pts: -2 },
  { label: "Rushing / receiving yard", pts: 0.1 }, { label: "Rushing / receiving TD", pts: 6 }, { label: "2-point conversion", pts: 2 }, { label: "Fumble lost", pts: -2 },
  { label: "Sack", pts: 1 }, { label: "Interception caught", pts: 2 }, { label: "Fumble recovery", pts: 2 }, { label: "Defensive safety", pts: 2 }, { label: "Blocked kick", pts: 2 },
  { label: "Defensive / special teams TD", pts: 6 }, { label: "Solo tackle", pts: 1.5 }, { label: "Assisted tackle", pts: 0.75 }, { label: "Tackle for loss", pts: 2.5 },
  { label: "Field goal made (original sheet)", pts: 3 }, { label: "Extra point made (original sheet)", pts: 1 },
  { label: "Participation (everyone who plays)", pts: 3 }, { label: "Catastrophe (injury / ejection)", pts: -5 },
];
const FB_COLUMNS = [
  { k: "passCmp", label: "Cmp", g: "Passing", tip: "Completions" }, { k: "passAtt", label: "Att", g: "Passing", tip: "Pass attempts" },
  { k: "passYd", label: "Pass Yd", g: "Passing", tip: "0.04 FP per yard" }, { k: "passTD", label: "Pass TD", g: "Passing", tip: "+4 FP each" },
  { k: "int", label: "INT", g: "Passing", tip: "Interceptions thrown, -2 FP each" }, { k: "sacked", label: "Sacked", g: "Passing", tip: "Times sacked" },
  { k: "rushAtt", label: "Car", g: "Rushing", tip: "Carries" }, { k: "rushYd", label: "Rush Yd", g: "Rushing", tip: "0.1 FP per yard" },
  { k: "rushTD", label: "Rush TD", g: "Rushing", tip: "+6 FP each" }, { k: "fumLost", label: "Fum Lost", g: "Rushing", tip: "-2 FP each" },
  { k: "tgt", label: "Tgt", g: "Receiving", tip: "Targets" }, { k: "rec", label: "Rec", g: "Receiving", tip: "+1 FP per reception" },
  { k: "recYd", label: "Rec Yd", g: "Receiving", tip: "0.1 FP per yard" }, { k: "recTD", label: "Rec TD", g: "Receiving", tip: "+6 FP each" },
  { k: "twoPt", label: "2PT", g: "Receiving", tip: "Two-point conversions, +2 FP each" }, { k: "longPlay", label: "Long", g: "Receiving", tip: "Longest play of the game (yards)" },
  { k: "solo", label: "Solo", g: "Defense", tip: "Solo tackles, 1.5 FP each" }, { k: "ast", label: "Ast", g: "Defense", tip: "Assisted tackles, 0.75 FP each" },
  { k: "tfl", label: "TFL", g: "Defense", tip: "Tackles for loss, 2.5 FP each" }, { k: "sacks", label: "Sack", g: "Defense", tip: "+1 FP each" },
  { k: "defInt", label: "Def INT", g: "Defense", tip: "Interceptions caught, +2 FP each" }, { k: "fumRec", label: "Fum Rec", g: "Defense", tip: "+2 FP each" },
  { k: "safeties", label: "Safety", g: "Defense", tip: "+2 FP each" }, { k: "blk", label: "Blk", g: "Defense", tip: "Blocked kicks, +2 FP each" },
  { k: "defTD", label: "Def/ST TD", g: "Defense", tip: "+6 FP each" },
  { k: "puntRetYds", label: "PR yds", g: "Kicking", tip: "Punt return yards, no fantasy points. A return touchdown scores as a special teams TD" },
  { k: "fgMade", label: "FGM", g: "Kicking", tip: "Field goals made, +3 FP each" }, { k: "fgAtt", label: "FGA", g: "Kicking", tip: "Field goals attempted" },
  { k: "xpMade", label: "XP", g: "Kicking", tip: "Extra points, +1 FP each" },
  { k: "participation", label: "Part.", g: "All", tip: "Participation credit" },
];
function fbDefenseRoles(players) {
  const pool = [...players];
  const take = (n, fit) => { const s = [...pool].sort((a, b) => fit(b) - fit(a)).slice(0, n); s.forEach((p) => pool.splice(pool.indexOf(p), 1)); return s; };
  const DL = take(4, (p) => p.st + p.co);
  const LB = take(3, (p) => p.st + p.dx + p.wi);
  return { DL, LB, DB: pool };
}
function fbFp(b) {
  return b.passYd * 0.04 + b.passTD * 4 - b.int * 2 + (b.rushYd + b.recYd) * 0.1 + (b.rushTD + b.recTD) * 6 + b.rec * 1 + b.twoPt * 2 - b.fumLost * 2
    + b.sacks * 1 + b.defInt * 2 + b.fumRec * 2 + b.safeties * 2 + b.blk * 2 + b.defTD * 6 + b.solo * 1.5 + b.ast * 0.75 + b.tfl * 2.5 + b.fgMade * 3 + b.xpMade * 1;
}
function mmss(sec) { const m = Math.floor(sec / 60), s = Math.round(sec % 60); return `${m}:${String(s).padStart(2, "0")}`; }

function simFootball(teamA, teamB, roles, duration) {
  const drivesPer = duration === "short" ? 7 : duration === "long" ? 16 : 11;
  const roster = [...teamA, ...teamB];
  const proto = { passCmp: 0, passAtt: 0, passYd: 0, passTD: 0, int: 0, sacked: 0, rushAtt: 0, rushYd: 0, rushTD: 0, fumLost: 0, tgt: 0, rec: 0, recYd: 0, recTD: 0, twoPt: 0, longPlay: 0,
    solo: 0, ast: 0, tfl: 0, sacks: 0, defInt: 0, fumRec: 0, safeties: 0, blk: 0, defTD: 0, fgMade: 0, fgAtt: 0, xpMade: 0, puntRetYds: 0, role: "" };
  const box = newBox(roster, proto);
  const side = { A: { team: teamA, r: roles.A, d: fbDefenseRoles(teamA) }, B: { team: teamB, r: roles.B, d: fbDefenseRoles(teamB) } };
  ["A", "B"].forEach((s) => {
    const r = side[s].r;
    box[r.QB.n].role = "QB";
    r.OL.forEach((p) => (box[p.n].role = "OL"));
    r.RB.forEach((p) => (box[p.n].role = "RB"));
    r.WR.forEach((p) => (box[p.n].role = "WR"));
    box[r.TE.n].role = "TE";
    const k = r.Kicker; if (k && box[k.n]) box[k.n].role = (box[k.n].role ? box[k.n].role + "/" : "") + "K";
  });
  const out = {}; // players removed by catastrophe
  const score = { A: 0, B: 0 };
  const tm = { A: { plays: 0, yds: 0, pass: 0, rush: 0, to: 0, sacks: 0, firsts: 0, top: 0, pts: 0 }, B: { plays: 0, yds: 0, pass: 0, rush: 0, to: 0, sacks: 0, firsts: 0, top: 0, pts: 0 } };
  const log = [];
  const opp = (s) => (s === "A" ? "B" : "A");
  const live = (arr) => { const a = arr.filter((p) => !out[p.n]); return a.length ? a : arr; };
  const lineOf = (n) => {
    const b = box[n]; const bits = [];
    if (b.passAtt) bits.push(`${b.passCmp} of ${b.passAtt} for ${b.passYd} yards${b.passTD ? `, ${b.passTD} TD` : ""}${b.int ? `, ${b.int} INT` : ""}`);
    if (b.rushAtt) bits.push(`${b.rushAtt} carries for ${b.rushYd} yards${b.rushTD ? `, ${b.rushTD} TD` : ""}`);
    if (b.rec) bits.push(`${b.rec} catches for ${b.recYd} yards${b.recTD ? `, ${b.recTD} TD` : ""}`);
    if (b.sacks) bits.push(`${b.sacks} sack${b.sacks > 1 ? "s" : ""}`);
    if (b.defInt) bits.push(`${b.defInt} interception${b.defInt > 1 ? "s" : ""}`);
    return bits.join("; ");
  };
  function qbOf(s) { const q = side[s].r.QB; if (!out[q.n]) return q; const alt = live([side[s].r.TE, ...side[s].r.WR, ...side[s].r.RB]).find((p) => !out[p.n]); return alt || q; }
  function passBlock(s) { const r = side[s].r; const o = live(r.OL).concat(live([r.TE])); return o.reduce((t, p) => t + p.st + p.co, 0) / (o.length * 2); }
  function qbQuality(s) { const q = qbOf(s); return (q.it + q.at + q.rn) / 3; }
  function runQuality(s) { const rb = live(side[s].r.RB); return rb.reduce((t, p) => t + p.st + p.dx + p.co, 0) / (rb.length * 3); }
  function recvQuality(s) { const r = live([...side[s].r.WR, side[s].r.TE]); return r.reduce((t, p) => t + p.dx + p.ch + p.rn, 0) / (r.length * 3); }
  function coverage(s) { const d = live(side[s].d.DB).concat(live(side[s].d.LB)); return d.reduce((t, p) => t + p.dx + p.rn + p.wi, 0) / (d.length * 3); }
  function passRush(s) { const d = live(side[s].d.DL).concat(live(side[s].d.LB)); return d.reduce((t, p) => t + p.st + p.co, 0) / (d.length * 2); }
  function runStop(s) { const d = live([...side[s].d.DL, ...side[s].d.LB]); return d.reduce((t, p) => t + p.st + p.co + p.dx, 0) / (d.length * 3); }
  const pickDef = (s, wDL, wLB, wDB) => weightedPick(live([...side[s].d.DL, ...side[s].d.LB, ...side[s].d.DB]), (p) => {
    const grp = side[s].d.DL.includes(p) ? wDL : side[s].d.LB.includes(p) ? wLB : wDB;
    return grp * (p.st + p.co + p.dx + 4);
  });
  function tackle(defSide, wDL, wLB, wDB, loss, yardsTxt) {
    const first = pickDef(defSide, wDL, wLB, wDB);
    let who;
    if (rnd() < 0.62) { bump(box, first.n, "solo", 1, 0); who = { solo: first.n }; }
    else {
      let second = pickDef(defSide, wDL, wLB, wDB), g = 0;
      while (second.n === first.n && g++ < 5) second = pickDef(defSide, wDL, wLB, wDB);
      bump(box, first.n, "ast", 1, 0); bump(box, second.n, "ast", 1, 0);
      who = { ast: [first.n, second.n] };
    }
    if (loss) bump(box, first.n, "tfl", 1, 0);
    return { first, who };
  }
  function tackleText(t) { return t.who.solo ? `tackled by ${t.who.solo}` : `brought down by ${t.who.ast[0]} and ${t.who.ast[1]}`; }
  function addScore(s, pts) { score[s] += pts; tm[s].pts += pts; }
  function extraPoint(s, scorer, passer) {
    const k = side[s].r.Kicker && !out[side[s].r.Kicker.n] ? side[s].r.Kicker : live(side[s].team)[0];
    if (rnd() < 0.1) {
      const good = rnd() < 0.5 + (qbQuality(s) - 11) / 60;
      if (good) { addScore(s, 2); bump(box, scorer.n, "twoPt", 1, 0); if (passer && passer.n !== scorer.n) bump(box, passer.n, "twoPt", 1, 0); }
      log.push({ side: s, type: good ? "twoPtGood" : "twoPtFail", player: scorer.n, text: `Two-point try by {${s}}: ${good ? scorer.n + " gets in. It is good for two!" : "stuffed at the line. No good."}` });
      return;
    }
    const blocked = rnd() < 0.012;
    if (blocked) {
      const bl = pickDef(opp(s), 3, 1, 0.3); bump(box, bl.n, "blk", 1, 0);
      log.push({ side: opp(s), type: "blockedKick", player: bl.n, text: `The extra point is BLOCKED by ${bl.n}!` });
      return;
    }
    const good = rnd() < 0.94 + (k.at - 11) / 300;
    if (good) { bump(box, k.n, "xpMade", 1, 0); addScore(s, 1); }
  }
  function startDrive(s, spot, driveNo, label) {
    let down = 1, dist = 10, plays = 0, yds = 0, secs = 0, result = null, pass = 0, rush = 0;
    const startSpot = spot;
    let gain;
    while (!result && plays < 16) {
      const O = side[s], dsd = opp(s);
      if (down === 4 && !(dist <= 2 && spot >= 55 && rnd() < 0.5) && !(dist <= 4 && spot >= 40 && spot < 55 && rnd() < 0.2)) {
        // fourth-down decision
        const k = O.r.Kicker && !out[O.r.Kicker.n] ? O.r.Kicker : live(O.team)[0];
        const fgDist = 100 - spot + 17;
        if (fgDist <= 56) {
          secs += 8;
          box[k.n].fgAtt++;
          if (rnd() < 0.03) {
            const bl = pickDef(dsd, 3, 1, 0.3); bump(box, bl.n, "blk", 1, 0);
            log.push({ side: dsd, type: "blockedKick", player: bl.n, victim: k.n, text: `Drive ${driveNo}: ${k.n} lines up from ${fgDist} yards and ${bl.n} BLOCKS the field goal!` });
            tm[s].top += secs; return { result: "blockedFG", spot, plays, yds, secs, next: dsd, nextSpot: clamp(100 - spot, 1, 70) };
          }
          const made = rnd() < clamp(0.92 - (fgDist - 30) * 0.012 + (k.at - 11) / 80 + luckShift(k.lk) * 0.15, 0.2, 0.97);
          if (made) {
            box[k.n].fgMade++; addScore(s, 3);
            log.push({ side: s, type: "fgMade", player: k.n, yards: fgDist, text: `Drive ${driveNo}: ${k.n} drills a ${fgDist}-yard field goal! It splits the uprights. That is field goal number ${box[k.n].fgMade} for ${k.n}.` });
            tm[s].top += secs; return { result: "fieldgoal", spot, plays, yds, secs, next: dsd, nextSpot: 25 };
          }
          log.push({ side: s, type: "fgMiss", player: k.n, yards: fgDist, text: `Drive ${driveNo}: ${k.n} tries a ${fgDist}-yard field goal and it is NO GOOD, wide of the post.` });
          tm[s].top += secs; return { result: "missedFG", spot, plays, yds, secs, next: dsd, nextSpot: clamp(100 - spot, 1, 70) };
        }
        secs += 8;
        const pnt = 36 + Math.floor(rnd() * 16);
        const retTD = rnd() < 0.012;
        if (rnd() < 0.025) {
          const bl = pickDef(dsd, 3, 1, 0.3); bump(box, bl.n, "blk", 1, 0);
          log.push({ side: dsd, type: "blockedKick", player: bl.n, text: `Drive ${driveNo}: the punt is BLOCKED by ${bl.n}!` });
          tm[s].top += secs; return { result: "blockedPunt", spot, plays, yds, secs, next: dsd, nextSpot: clamp(100 - spot, 1, 70) };
        }
        if (retTD) {
          const ret = pickDef(dsd, 0, 0, 1);
          bump(box, ret.n, "defTD", 1, 0); addScore(dsd, 6); extraPoint(dsd, ret, null); bump(box, ret.n, "puntRetYds", 60 + Math.floor(rnd() * 40), 0);
          log.push({ side: dsd, type: "stTD", player: ret.n, text: `Drive ${driveNo}: the punt goes to ${ret.n}, who finds a seam and takes it ALL THE WAY for a special teams touchdown!` });
          tm[s].top += secs; return { result: "puntReturnTD", spot, plays, yds, secs, next: s, nextSpot: 25 };
        }
        { const pr = pickDef(dsd, 0, 0, 1), pyds = Math.floor(rnd() * 22); bump(box, pr.n, "puntRetYds", pyds, 0); const tk = pickDef(s, 2, 1, 0.5); bump(box, tk.n, "solo", 1, 0); log.push({ side: dsd, type: "puntReturn", player: pr.n, text: `Drive ${driveNo}: ${pr.n} fields the punt and returns it ${pyds} yards, brought down by ${tk.n}.` }); }
        tm[s].top += secs;
        return { result: "punt", spot, plays, yds, secs, next: dsd, nextSpot: clamp(100 - (spot + pnt), 8, 40) };
      }

      const qb = qbOf(s);
      const passW = qbQuality(s) + recvQuality(s) - 4, runW = runQuality(s) * 1.6;
      const isPass = rnd() < clamp(passW / (passW + runW) + (dist > 7 ? 0.12 : -0.04), 0.3, 0.72);
      plays++; tm[s].plays++;
      const sit = `${["", "1st", "2nd", "3rd", "4th"][down]} and ${dist >= 100 - spot ? "goal" : dist}`;
      if (isPass) {
        box[qb.n].passAtt++;
        const sackP = clamp(0.065 + (passRush(dsd) - passBlock(s)) / 150, 0.02, 0.17);
        if (rnd() < sackP) {
          const sacker = pickDef(dsd, 3, 1.6, 0.3);
          const loss = 4 + Math.floor(rnd() * 6);
          bump(box, sacker.n, "sacks", 1, 0); bump(box, qb.n, "sacked", 1, 0);
          tm[dsd].sacks++; secs += 26;
          const safe = spot - loss <= 0;
          spot -= loss; yds -= loss; tm[s].yds -= loss; tm[s].pass -= loss;
          log.push({ side: dsd, type: "sack", player: sacker.n, victim: qb.n, yards: -loss, text: `Drive ${driveNo}, ${sit}: SACK! ${sacker.n} drops ${qb.n} for a loss of ${loss}${safe ? " — in the end zone!" : ""}. ${sacker.n} now has ${box[sacker.n].sacks} sack${box[sacker.n].sacks > 1 ? "s" : ""}.` });
          if (safe) {
            bump(box, sacker.n, "safeties", 1, 0); addScore(dsd, 2);
            log.push({ side: dsd, type: "safety", player: sacker.n, text: `SAFETY! ${sacker.n} takes down ${qb.n} in the end zone. Two points for {${dsd}}!` });
            tm[s].top += secs; return { result: "safety", spot: 35, plays, yds, secs, next: dsd, nextSpot: 35 };
          }
          down++; dist += loss;
        } else {
          const coverP = coverage(dsd), recvQ = recvQuality(s);
          const intP = clamp(0.03 + (coverP - qbQuality(s)) / 220, 0.008, 0.075);
          const compP = clamp(0.6 + (qbQuality(s) - coverP) / 55 + (recvQ - coverP) / 90, 0.36, 0.86);
          const target = weightedPick(live([...O.r.WR, O.r.TE, ...O.r.RB]), (p) => {
            const isRB = O.r.RB.includes(p);
            return (p.dx + p.ch + p.rn + 5) * (isRB ? 0.45 : 1);
          });
          bump(box, target.n, "tgt", 1, 0);
          if (rnd() < intP) {
            const dfn = pickDef(dsd, 0.2, 2, 4);
            bump(box, qb.n, "int", 1, 0); bump(box, dfn.n, "defInt", 1, 0);
            tm[s].to++; secs += 14;
            const tdRet = rnd() < 0.07;
            const retYds = tdRet ? 100 - Math.max(0, 100 - spot - 10) : Math.floor(rnd() * 30);
            if (tdRet) {
              bump(box, dfn.n, "defTD", 1, 0); addScore(dsd, 6); extraPoint(dsd, dfn, null);
              log.push({ side: dsd, type: "defTD", player: dfn.n, victim: qb.n, text: `Drive ${driveNo}, ${sit}: ${qb.n} throws it right to ${dfn.n}, who takes it all the way back for a PICK-SIX! Touchdown {${dsd}}!` });
              tm[s].top += secs; return { result: "pickSix", spot, plays, yds, secs, next: dsd, nextSpot: 25 };
            }
            log.push({ side: dsd, type: "int", player: dfn.n, victim: qb.n, text: `Drive ${driveNo}, ${sit}: ${qb.n} throws toward ${target.n} and ${dfn.n} PICKS IT OFF! That is interception number ${box[dfn.n].defInt} for ${dfn.n} and number ${box[qb.n].int} for ${qb.n}.` });
            tm[s].top += secs;
            return { result: "interception", spot, plays, yds, secs, next: dsd, nextSpot: clamp(100 - spot + retYds, 1, 60) };
          }
          if (rnd() < compP) {
            const big = rnd() < 0.12;
            gain = Math.max(1, Math.round(2 + rnd() * 11 + (big ? 14 + rnd() * 32 : 0) + (target.dx + target.ch - 20) / 8));
            const td = spot + gain >= 100;
            if (td) gain = 100 - spot;
            box[qb.n].passCmp++; box[qb.n].passYd += gain; box[target.n].rec++; box[target.n].recYd += gain;
            tm[s].yds += gain; tm[s].pass += gain; yds += gain; pass += gain; secs += 31;
            box[target.n].longPlay = Math.max(box[target.n].longPlay, gain); box[qb.n].longPlay = Math.max(box[qb.n].longPlay, gain);
            if (td) {
              box[qb.n].passTD++; box[target.n].recTD++; addScore(s, 6);
              log.push({ side: s, type: "passTD", player: qb.n, target: target.n, yards: gain, qbLine: lineOf(qb.n), recLine: lineOf(target.n),
                text: `Drive ${driveNo}, ${sit}: TOUCHDOWN! ${qb.n} finds ${target.n} for ${gain} yards! ${qb.n} is ${lineOf(qb.n)}; ${target.n} has ${lineOf(target.n)}.` });
              extraPoint(s, target, qb);
              tm[s].top += secs; return { result: "touchdown", spot: 100, plays, yds, secs, next: dsd, nextSpot: 25 };
            }
            const t = tackle(dsd, 0.3, 2, 3, false);
            if (gain >= 18) log.push({ side: s, type: "bigPass", player: qb.n, target: target.n, yards: gain, recLine: lineOf(target.n), text: `Drive ${driveNo}, ${sit}: ${qb.n} hits ${target.n} for ${gain} yards, ${tackleText(t)}. ${target.n} now has ${lineOf(target.n)}.` });
            spot += gain;
            if (gain >= dist) { tm[s].firsts++; down = 1; dist = Math.min(10, 100 - spot); } else { down++; dist -= gain; }
          } else {
            secs += 9;
            down++;
          }
        }
      } else {
        const rb = weightedPick(live(O.r.RB.concat(rnd() < 0.08 ? [qb] : [])), (p) => p.st + p.dx + p.co);
        const rq = runQuality(s), rs = runStop(dsd);
        const big = rnd() < 0.07;
        gain = Math.round(1 + rnd() * 5 + (rq - rs) / 4 + (big ? 9 + rnd() * 28 : 0) - (rnd() < 0.16 ? 4 + rnd() * 4 : 0));
        const fumP = clamp(0.012 + (11 - rb.co) * 0.0012, 0.004, 0.03);
        box[rb.n].rushAtt++;
        const fumbled = rnd() < fumP;
        const td = spot + gain >= 100;
        if (td) gain = 100 - spot;
        if (spot + gain <= 0 && gain < 0) {
          const t = tackle(dsd, 3, 2, 0.5, true);
          bump(box, t.first.n, "safeties", 1, 0); addScore(dsd, 2);
          box[rb.n].rushYd += gain; yds += gain; tm[s].yds += gain; tm[s].rush += gain; secs += 33;
          log.push({ side: dsd, type: "safety", player: t.first.n, victim: rb.n, text: `SAFETY! ${rb.n} is stopped in the end zone by ${t.first.n}. Two points for {${dsd}}!` });
          tm[s].top += secs; return { result: "safety", spot, plays, yds, secs, next: dsd, nextSpot: 35 };
        }
        box[rb.n].rushYd += gain; yds += gain; tm[s].yds += gain; tm[s].rush += gain; rush += gain; secs += 36;
        box[rb.n].longPlay = Math.max(box[rb.n].longPlay, gain);
        if (fumbled) {
          const recovered = rnd() < 0.5;
          const rec = recovered ? pickDef(dsd, 1, 1.5, 1) : weightedPick(live(side[s].team), (p) => p.dx + 2);
          bump(box, rec.n, "fumRec", 1, 0);
          if (recovered) {
            bump(box, rb.n, "fumLost", 1, 0); tm[s].to++;
            const tdRet = rnd() < 0.08;
            if (tdRet) {
              bump(box, rec.n, "defTD", 1, 0); addScore(dsd, 6); extraPoint(dsd, rec, null);
              log.push({ side: dsd, type: "defTD", player: rec.n, victim: rb.n, text: `Drive ${driveNo}, ${sit}: ${rb.n} FUMBLES and ${rec.n} scoops it up and RUNS IT BACK FOR A TOUCHDOWN!` });
              tm[s].top += secs; return { result: "fumbleTD", spot, plays, yds, secs, next: dsd, nextSpot: 25 };
            }
            log.push({ side: dsd, type: "fumble", player: rec.n, victim: rb.n, text: `Drive ${driveNo}, ${sit}: ${rb.n} coughs it up after ${gain} yards and ${rec.n} pounces on the loose ball! That is fumble number ${box[rb.n].fumLost} lost by ${rb.n}.` });
            tm[s].top += secs; return { result: "fumble", spot: spot + Math.max(0, gain), plays, yds, secs, next: dsd, nextSpot: clamp(100 - (spot + Math.max(0, gain)), 1, 70) };
          }
          log.push({ side: s, type: "fumbleRecovered", player: rec.n, victim: rb.n, text: `Drive ${driveNo}, ${sit}: ${rb.n} fumbles but ${rec.n} falls on it for {${s}}. Phew!` });
        }
        if (td) {
          box[rb.n].rushTD++; addScore(s, 6);
          log.push({ side: s, type: "rushTD", player: rb.n, yards: gain, runLine: lineOf(rb.n), text: `Drive ${driveNo}, ${sit}: TOUCHDOWN! ${rb.n} punches it in from ${gain} yards out! ${rb.n}: ${lineOf(rb.n)}.` });
          extraPoint(s, rb, null);
          tm[s].top += secs; return { result: "touchdown", spot: 100, plays, yds, secs, next: dsd, nextSpot: 25 };
        }
        const t = tackle(dsd, 2, 3, 1.2, gain < 0);
        if (gain < 0) log.push({ side: dsd, type: "tfl", player: t.first.n, victim: rb.n, yards: gain, text: `Drive ${driveNo}, ${sit}: TACKLE FOR LOSS! ${t.first.n} meets ${rb.n} in the backfield for ${gain} yards. That is tackle for loss number ${box[t.first.n].tfl} for ${t.first.n}.` });
        else if (gain >= 15) log.push({ side: s, type: "bigRun", player: rb.n, yards: gain, runLine: lineOf(rb.n), text: `Drive ${driveNo}, ${sit}: ${rb.n} rips off ${gain} yards, ${tackleText(t)}. ${rb.n} is up to ${lineOf(rb.n)}.` });
        spot += gain;
        if (gain >= dist) { tm[s].firsts++; down = 1; dist = Math.min(10, 100 - spot); } else { down++; dist -= gain; }
      }
      if (spot <= 0) spot = 1;
      if (down > 4) {
        log.push({ side: dsd, type: "turnoverOnDowns", text: `Drive ${driveNo}: {${s}} goes for it on fourth down and is STOPPED short. Turnover on downs!` });
        tm[s].to++; tm[s].top += secs;
        return { result: "turnoverOnDowns", spot, plays, yds, secs, next: dsd, nextSpot: clamp(100 - spot, 1, 70) };
      }
    }
    tm[s].top += secs;
    return { result: "stalled", spot, plays, yds, secs, next: opp(s), nextSpot: clamp(100 - spot, 1, 70) };
  }

  // catastrophes: a player is knocked out of the game (they stop playing and their score takes the hit)
  const catRoll = (driveNo) => {
    roster.forEach((p) => {
      if (out[p.n]) return;
      if (rnd() < catastropheChance(p, drivesPer * 2) * 0.45) {
        const c = markCatastrophe(box, p, rnd() < 0.5 ? "suffers a devastating injury and is carried off the field" : "is ejected for a flagrant personal foul");
        out[p.n] = true;
        const s = teamA.includes(p) ? "A" : "B";
        log.push({ side: s, type: "catastrophe", player: p.n, pts: c.penalty, text: `DISASTER on drive ${driveNo}: ${p.n} ${c.text}! That costs ${Math.abs(c.penalty)} fantasy points and ${p.n} is done for the day.` });
      }
    });
  };

  let poss = rnd() < 0.5 ? "A" : "B";
  let spot = 25, driveNo = 0;
  for (let d = 0; d < drivesPer * 2; d++) {
    driveNo++;
    catRoll(driveNo);
    const r = startDrive(poss, spot, driveNo);
    const nm = poss;
    log.push({ side: nm, type: "drive", text: `Drive ${driveNo} summary: {${nm}} runs ${r.plays} plays for ${Math.max(0, r.yds)} yards in ${mmss(r.secs)}, and it ends in ${({ touchdown: "a touchdown", fieldgoal: "a field goal", missedFG: "a missed field goal", blockedFG: "a blocked field goal", interception: "an interception", fumble: "a lost fumble", punt: "a punt", safety: "a safety", pickSix: "a pick-six for the defense", fumbleTD: "a fumble returned for a touchdown", puntReturnTD: "a punt returned for a touchdown", blockedPunt: "a blocked punt", stalled: "a stalled drive" })[r.result] || r.result}. Score: {A} ${score.A}, {B} ${score.B}.`, driveNo, score: `${score.A}-${score.B}` });
    poss = r.next; spot = r.nextSpot;
  }
  // overtime if tied
  if (score.A === score.B) {
    const s = rnd() < 0.5 ? "A" : "B";
    const k = side[s].r.Kicker && !out[side[s].r.Kicker.n] ? side[s].r.Kicker : live(side[s].team)[0];
    box[k.n].fgAtt++; box[k.n].fgMade++; addScore(s, 3);
    log.push({ side: s, type: "fgMade", player: k.n, yards: 38, text: `OVERTIME! ${k.n} nails a 38-yard field goal to win it for {${s}}!` });
  }
  roster.forEach((p) => { const b = box[p.n]; b.fp = fbFp(b) + (b.penalty || 0); });
  finishBox(box, roster);
  roster.forEach((p) => { ["passYd", "rushYd", "recYd"].forEach((k) => (box[p.n][k] = Math.round(box[p.n][k]))); });
  const winnerTeam = score.A > score.B ? "A" : "B";
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const ts = (s) => [
    { label: "Total yards", value: tm[s].yds }, { label: "Pass yards", value: tm[s].pass }, { label: "Rush yards", value: tm[s].rush },
    { label: "Plays", value: tm[s].plays }, { label: "First downs", value: tm[s].firsts }, { label: "Turnovers", value: tm[s].to }, { label: "Sacks", value: tm[s].sacks },
    { label: "Time of possession", value: mmss(tm[s].top) },
  ];
  return {
    box, log, finalScore: { A: score.A, B: score.B }, gameScore: { A: score.A, B: score.B }, scoreA: fa, scoreB: fb, winnerTeam,
    columns: FB_COLUMNS, teamStats: { A: ts("A"), B: ts("B") }, resultLine: `Final: ${score.A} to ${score.B}`, scoringKey: FB_SCORING,
  };
}

// ============================= GENERIC EVENT ENGINES (action ledger, BER-driven) =============================
// Every scoring action in an event's rules becomes a COLUMN in the box score. Every log line that is called by
// the announcers is created at the same moment the stat is credited, so box score and commentary cannot drift.
// Everybody competes (each player attempts something every round) and everybody banks participation points.
const ORD_WORDS = ["zeroth", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
function ordinal(n) { return n < ORD_WORDS.length ? ORD_WORDS[n] : n + "th"; }
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function sideOfFn(teamA) { const set = new Set(teamA.map((p) => p.n)); return (p) => (set.has(p.n) ? "A" : "B"); }

const LABEL_FIX = {
  "Each game has its own scoring": "Game points",
  "Each event scored individually": "Event points",
  "survival +2 per minute": "Minutes survived",
  "profit +1 per $": "Profit points",
  "Category scores": "Category score",
};
function prepActions(actions) {
  const seen = {};
  const list = actions.map((a) => {
    let l = LABEL_FIX[a.l] || a.l;
    l = l.charAt(0).toUpperCase() + l.slice(1);
    let p = a.p;
    if (a.l === "profit +1 per $") p = 1;
    if (a.l === "survival +2 per minute") p = 2;
    let k = l;
    if (seen[k]) k = l + " (2)";
    seen[k] = true;
    return { k, l, p, raw: a.l };
  });
  const sorted = [...list].sort((a, b) => b.p - a.p);
  const finale = sorted[0];
  const pos = list.filter((a) => a.p > 0 && a !== finale);
  const neg = list.filter((a) => a.p < 0);
  return {
    list, finale, neg, pos,
    common: pos.filter((a) => a.p < 3), mid: pos.filter((a) => a.p >= 3 && a.p < 8), mile: pos.filter((a) => a.p >= 8),
  };
}
function actionColumns(acts, extras) {
  const cols = acts.list.map((a) => ({ k: a.k, label: a.k, tip: `${a.p > 0 ? "+" : ""}${a.p} FP each` }));
  return [...cols, ...(extras || []), { k: "participation", label: "Part.", tip: "Participation credit (every competitor banks 1-3 FP unless catastrophe strikes)" }];
}
function scoringKeyOf(acts) {
  return [...acts.list.map((a) => ({ label: a.k, pts: a.p })), { label: "Participation (everyone who plays)", pts: "1.0-3.0" }, { label: "Catastrophe (KO / DQ / disaster)", pts: "-5 to -14" }];
}
function protoOf(acts, extra) { const o = { ...(extra || {}) }; acts.list.forEach((a) => (o[a.k] = 0)); return o; }
function pickWeighted(arr, wfn) { return weightedPick(arr, wfn); }
function lowFirst(arr) { return pickWeighted(arr, (a) => 1 / (1 + Math.max(0, a.p))); }

function finishGeneric(box, roster, teamA, teamB) {
  finishBox(box, roster);
  const scoreA = fpSum(box, teamA), scoreB = fpSum(box, teamB);
  return { scoreA, scoreB };
}
function crown(box, who, act, n) { bump(box, who.n, act.k, n || 1, act.p * (n || 1)); box[who.n].fp = r1(box[who.n].fp); }
function winnerBySum(scoreA, scoreB) { return scoreA === scoreB ? (rnd() < 0.5 ? "A" : "B") : scoreA > scoreB ? "A" : "B"; }

// ---------------------------------------------------------------- ROUND ENGINE
function simRoundEngine(teamA, teamB, config, duration) {
  const acts = prepActions(config.actions);
  const w = config.weights;
  const roster = [...teamA, ...teamB];
  const sideOf = sideOfFn(teamA);
  const rounds = duration === "short" ? 3 : duration === "long" ? 7 : 5;
  const roundWinAct = acts.pos.find((a) => /win|victory/i.test(a.l));
  const pool = { common: acts.common.filter((a) => a !== roundWinAct), mid: acts.mid.filter((a) => a !== roundWinAct), mile: acts.mile.filter((a) => a !== roundWinAct) };
  if (!pool.common.length && !pool.mid.length && !pool.mile.length) pool.common = [acts.finale];
  const box = newBox(roster, protoOf(acts, { attempts: 0, successes: 0, successPct: 0, bestStreak: 0, rating: 0 }));
  const st = {}; roster.forEach((p) => (st[p.n] = { out: false, streak: 0, perfSum: 0 }));
  const log = [];
  const roundsWon = { A: 0, B: 0 };
  function pickAct(perf) {
    const q = clamp((perf - 7) / 13, 0, 1);
    const buckets = [];
    if (pool.common.length) buckets.push(["c", 6]);
    if (pool.mid.length) buckets.push(["m", 2.5 + q * 3]);
    if (pool.mile.length) buckets.push(["l", 0.4 + q * 2.2]);
    const b = weightedPick(buckets, (x) => x[1])[0];
    const arr = b === "c" ? pool.common : b === "m" ? pool.mid : pool.mile;
    return arr[Math.floor(rnd() * arr.length)];
  }
  const maxLen = Math.max(teamA.length, teamB.length);
  const order = [];
  for (let i = 0; i < maxLen; i++) { if (teamA[i]) order.push(teamA[i]); if (teamB[i]) order.push(teamB[i]); }

  for (let r = 1; r <= rounds; r++) {
    const pts = { A: 0, B: 0 };
    const top = { A: null, B: null };
    order.forEach((p) => {
      const s = st[p.n];
      if (s.out) return;
      const side = sideOf(p), b = box[p.n];
      const perf = finalPerformance(p, w);
      b.attempts++; s.perfSum += perf;
      if (rnd() < catastropheChance(p, rounds)) {
        const c = markCatastrophe(box, p);
        s.out = true; s.streak = 0; pts[side] += c.penalty;
        log.push({ side, round: r, player: p.n, outcome: "catastrophe", pts: c.penalty, type: "catastrophe", text: `Round ${r}: DISASTER — ${p.n} ${c.text}! That costs ${Math.abs(c.penalty)} fantasy points and ${p.n} is done for the day.` });
        return;
      }
      const prob = clamp(0.42 + (perf - 11) / 24, 0.14, 0.93);
      if (rnd() < prob) {
        const act = pickAct(perf);
        const n = bump(box, p.n, act.k, 1, act.p);
        b.successes++; s.streak++; b.bestStreak = Math.max(b.bestStreak, s.streak);
        pts[side] += act.p;
        if (!top[side] || act.p > top[side].p) top[side] = { p: act.p, who: p };
        log.push({ side, round: r, player: p.n, action: act.l, pts: act.p, nth: n, runFp: r1(b.fp), outcome: "success", type: act.l,
          text: `Round ${r}: ${p.n} — ${act.l} (+${act.p})${n > 1 ? `, their ${ordinal(n)} ${act.l.toLowerCase()} of the event` : ""}` });
      } else {
        s.streak = 0;
        if (acts.neg.length && rnd() < 0.35) {
          const ng = acts.neg[Math.floor(rnd() * acts.neg.length)];
          if (Math.abs(ng.p) >= 8) {
            b[ng.k] += 1;
            const c = markCatastrophe(box, p, `suffers a catastrophe: ${ng.l.toLowerCase()}`, Math.abs(ng.p));
            s.out = true; pts[side] += c.penalty;
            log.push({ side, round: r, player: p.n, action: ng.l, pts: c.penalty, outcome: "catastrophe", type: "catastrophe", text: `Round ${r}: DISASTER — ${p.n} ${c.text} (${c.penalty} fantasy points)` });
          } else {
            const n = bump(box, p.n, ng.k, 1, ng.p);
            pts[side] += ng.p;
            log.push({ side, round: r, player: p.n, action: ng.l, pts: ng.p, nth: n, runFp: r1(b.fp), outcome: "mishap", type: ng.l, text: `Round ${r}: ${p.n} — ${ng.l} (${ng.p})` });
          }
        } else {
          log.push({ side, round: r, player: p.n, pts: 0, outcome: "setback", type: "setback", text: `Round ${r}: ${p.n} comes up empty on this attempt` });
        }
      }
    });
    const rw = pts.A === pts.B ? (rnd() < 0.5 ? "A" : "B") : pts.A > pts.B ? "A" : "B";
    roundsWon[rw]++;
    const loser = rw === "A" ? "B" : "A";
    if (roundWinAct) {
      const who = top[rw] ? top[rw].who : weightedPick((rw === "A" ? teamA : teamB).filter((p) => !st[p.n].out).concat(rw === "A" ? teamA : teamB).slice(0, 1), () => 1);
      if (who && !box[who.n].catastrophe) {
        const n = bump(box, who.n, roundWinAct.k, 1, roundWinAct.p);
        log.push({ side: rw, round: r, player: who.n, action: roundWinAct.l, pts: roundWinAct.p, nth: n, runFp: r1(box[who.n].fp), outcome: "roundWin", type: "roundWin", text: `Round ${r} goes to {${rw}} ${pts[rw]} to ${pts[loser]}, and ${who.n} banks ${roundWinAct.l} (+${roundWinAct.p})` });
      }
    } else {
      log.push({ side: rw, round: r, outcome: "roundEnd", type: "roundEnd", text: `End of round ${r}: {${rw}} takes it ${pts[rw]} to ${pts[loser]}` });
    }
  }
  Object.keys(box).forEach((n) => {
    const b = box[n];
    b.successPct = b.attempts ? Math.round((b.successes / b.attempts) * 100) : 0;
    b.rating = b.attempts ? r1(st[n].perfSum / b.attempts) : 0;
  });
  const { scoreA, scoreB } = finishGeneric(box, roster, teamA, teamB);
  const leadSide = winnerBySum(scoreA, scoreB);
  const leadTeam = (leadSide === "A" ? teamA : teamB).filter((p) => !box[p.n].catastrophe);
  const closer = [...(leadTeam.length ? leadTeam : (leadSide === "A" ? teamA : teamB))].sort((a, b) => box[b.n].rating - box[a.n].rating)[0];
  crown(box, closer, acts.finale);
  log.push({ side: leadSide, player: closer.n, action: acts.finale.l, pts: acts.finale.p, runFp: box[closer.n].fp, outcome: "finale", type: "finale", text: `FINISH: ${closer.n} delivers the decisive ${acts.finale.l} (+${acts.finale.p}) to seal it for {${leadSide}}` });
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  return {
    box, log, scoreA: fa, scoreB: fb, winnerTeam: fa === fb ? leadSide : fa > fb ? "A" : "B",
    columns: actionColumns(acts, [{ k: "attempts", label: "Att", tip: "Attempts" }, { k: "successPct", label: "Succ%", tip: "Success rate" }, { k: "bestStreak", label: "Streak", tip: "Longest run of successes" }, { k: "rating", label: "Rtg", tip: "Average performance rating (BER + roll)" }]),
    teamStats: { A: [{ label: "Rounds won", value: roundsWon.A }, { label: "Success rate", value: pct(teamA, box) }], B: [{ label: "Rounds won", value: roundsWon.B }, { label: "Success rate", value: pct(teamB, box) }] },
    resultLine: `Rounds won: ${roundsWon.A} to ${roundsWon.B}`, scoringKey: scoringKeyOf(acts),
  };
}
function pct(team, box) {
  const a = team.reduce((s, p) => s + (box[p.n].attempts || 0), 0), b = team.reduce((s, p) => s + (box[p.n].successes || 0), 0);
  return (a ? Math.round((b / a) * 100) : 0) + "%";
}

// ---------------------------------------------------------------- DUEL ENGINE (head-to-head bouts)
function simDuel(teamA, teamB, config, duration) {
  const acts = prepActions(config.actions);
  const w = config.weights;
  const roster = [...teamA, ...teamB];
  const n = Math.min(teamA.length, teamB.length);
  const bouts = duration === "short" ? 1 : duration === "long" ? 3 : 2;
  const EXCH = 5;
  const byP = (arr) => [...arr].sort((a, b) => b.p - a.p);
  const tourneyAct = byP(acts.pos.filter((a) => /tournament|overall|championship|team (victory|win)/i.test(a.l)))[0] || (/tournament|overall|championship|team (victory|win)/i.test(acts.finale.l) ? acts.finale : null);
  const upsetAct = acts.pos.find((a) => /upset/i.test(a.l));
  const streakAct = acts.pos.find((a) => /streak|clean|perfect|consecutive|sweep/i.test(a.l));
  const specials = [tourneyAct, upsetAct, streakAct].filter(Boolean);
  const allPos = [...acts.pos, acts.finale];
  const restPos = allPos.filter((a) => !specials.includes(a));
  const winLike = byP(restPos.filter((a) => /(match|bout|round|game|set)\s*win|\bwin\b|victory/i.test(a.l)));
  const koLike = byP(restPos.filter((a) => /\bko\b|knockout|checkmate|pinned|ring-out|knockdown|disarm|collapse|takedown/i.test(a.l)));
  const boutWinAct = winLike[0] || koLike[0] || byP(restPos)[0] || acts.finale;
  const koAct = winLike[0] ? koLike.find((a) => a !== boutWinAct) : null;
  let exchPool = restPos.filter((a) => a !== boutWinAct && a !== koAct);
  if (!exchPool.length) exchPool = restPos.length ? restPos : [acts.finale];
  const box = newBox(roster, protoOf(acts, { boutsW: 0, boutsL: 0, exchW: 0, margin: 0, rating: 0, attempts: 0 }));
  const out = {};
  const log = [];
  const sideOf = sideOfFn(teamA);
  const berOf = (p) => computeBER(p, w);
  let winsA = 0, winsB = 0;
  const margins = {}; roster.forEach((p) => (margins[p.n] = 0));
  const perfSum = {}; roster.forEach((p) => (perfSum[p.n] = 0));
  const attempts = {}; roster.forEach((p) => (attempts[p.n] = 0));
  for (let bo = 1; bo <= bouts; bo++) {
    for (let i = 0; i < n; i++) {
      const a = teamA[i], d = teamB[i];
      if (out[a.n] || out[d.n]) continue;
      let ea = 0, ed = 0, sumA = 0, sumD = 0, forfeit = null;
      for (let e = 1; e <= EXCH && !forfeit; e++) {
        const pa = finalPerformance(a, w), pd = finalPerformance(d, w);
        sumA += pa; sumD += pd; perfSum[a.n] += pa; perfSum[d.n] += pd; attempts[a.n]++; attempts[d.n]++;
        [[a, d], [d, a]].forEach(([x, y]) => {
          if (forfeit) return;
          if (rnd() < catastropheChance(x, bouts * EXCH)) {
            const c = markCatastrophe(box, x);
            out[x.n] = true; forfeit = x;
            log.push({ side: sideOf(x), bout: bo, matchup: i + 1, player: x.n, victim: y.n, outcome: "catastrophe", type: "catastrophe", text: `Bout ${bo}, matchup ${i + 1}: DISASTER — ${x.n} ${c.text}! ${y.n} wins by forfeit (${x.n} loses ${Math.abs(c.penalty)} fantasy points).` });
          }
        });
        if (forfeit) break;
        const winP = pa >= pd ? a : d, loseP = pa >= pd ? d : a;
        if (pa >= pd) ea++; else ed++;
        const bigMargin = Math.abs(pa - pd) > 6;
        let act = bigMargin && acts.mile.some((m) => exchPool.includes(m)) && rnd() < 0.5 ? weightedPick(acts.mile.filter((m) => exchPool.includes(m)), () => 1) : lowFirst(exchPool);
        if (act.p > 4 && rnd() > Math.max(0.2, 4 / act.p)) act = lowFirst(exchPool);
        const cnt = bump(box, winP.n, act.k, 1, act.p);
        box[winP.n].exchW++;
        log.push({ side: sideOf(winP), bout: bo, matchup: i + 1, exchange: e, player: winP.n, victim: loseP.n, action: act.l, pts: act.p, nth: cnt, runFp: r1(box[winP.n].fp), outcome: "success", type: act.l,
          text: `Bout ${bo}, matchup ${i + 1}, exchange ${e}: ${winP.n} lands ${act.l} (+${act.p}) against ${loseP.n}${cnt > 1 ? `, their ${ordinal(cnt)} of the event` : ""}` });
        if (acts.neg.length && rnd() < 0.06) {
          const ng = acts.neg[Math.floor(rnd() * acts.neg.length)];
          if (Math.abs(ng.p) >= 8) {
            box[loseP.n][ng.k] += 1;
            const c = markCatastrophe(box, loseP, `suffers a catastrophe: ${ng.l.toLowerCase()}`, Math.abs(ng.p));
            out[loseP.n] = true; forfeit = loseP;
            log.push({ side: sideOf(loseP), bout: bo, matchup: i + 1, player: loseP.n, victim: winP.n, action: ng.l, pts: c.penalty, outcome: "catastrophe", type: "catastrophe", text: `Bout ${bo}, matchup ${i + 1}: DISASTER — ${loseP.n} ${c.text} (${c.penalty} fantasy points), handing the bout to ${winP.n}` });
          } else {
            const cn = bump(box, loseP.n, ng.k, 1, ng.p);
            log.push({ side: sideOf(loseP), bout: bo, matchup: i + 1, player: loseP.n, action: ng.l, pts: ng.p, nth: cn, runFp: r1(box[loseP.n].fp), outcome: "mishap", type: ng.l, text: `${loseP.n} commits a ${ng.l.toLowerCase()} (${ng.p})` });
          }
        }
      }
      let winner, loser, ew, el;
      if (forfeit) { loser = forfeit; winner = forfeit === a ? d : a; }
      else if (ea !== ed) { winner = ea > ed ? a : d; loser = winner === a ? d : a; }
      else { winner = sumA >= sumD ? a : d; loser = winner === a ? d : a; }
      ew = winner === a ? ea : ed; el = winner === a ? ed : ea;
      const margin = (winner === a ? sumA - sumD : sumD - sumA) / EXCH;
      if (sideOf(winner) === "A") winsA++; else winsB++;
      box[winner.n].boutsW++; box[loser.n].boutsL++;
      margins[winner.n] += margin; margins[loser.n] -= margin;
      bump(box, winner.n, boutWinAct.k, 1, boutWinAct.p);
      const extrasPaid = [];
      if (koAct && !forfeit && ew >= EXCH - 1) { bump(box, winner.n, koAct.k, 1, koAct.p); extrasPaid.push(`${koAct.l} (+${koAct.p})`); }
      if (streakAct && !forfeit && el === 0) { bump(box, winner.n, streakAct.k, 1, streakAct.p); extrasPaid.push(`${streakAct.l} (+${streakAct.p})`); }
      if (upsetAct && berOf(winner) < berOf(loser) - 1) { bump(box, winner.n, upsetAct.k, 1, upsetAct.p); extrasPaid.push(`${upsetAct.l} (+${upsetAct.p})`); }
      log.push({ side: sideOf(winner), bout: bo, matchup: i + 1, player: winner.n, victim: loser.n, action: boutWinAct.l, pts: boutWinAct.p, runFp: r1(box[winner.n].fp), outcome: "boutWin", type: "boutWin",
        text: `Bout ${bo}, matchup ${i + 1} final: ${winner.n} defeats ${loser.n} ${forfeit ? "by forfeit" : ew + " exchanges to " + el} and earns ${boutWinAct.l} (+${boutWinAct.p})${extrasPaid.length ? ", plus " + extrasPaid.join(" and ") : ""}` });
    }
  }
  roster.forEach((p) => {
    const b = box[p.n];
    b.attempts = attempts[p.n];
    b.rating = attempts[p.n] ? r1(perfSum[p.n] / attempts[p.n]) : 0;
    b.margin = r1(margins[p.n] / Math.max(1, b.boutsW + b.boutsL));
  });
  const { scoreA, scoreB } = finishGeneric(box, roster, teamA, teamB);
  let leadSide = winnerBySum(scoreA, scoreB);
  if (tourneyAct) {
    const leadTeam = (leadSide === "A" ? teamA : teamB).filter((p) => !box[p.n].catastrophe);
    const champ = [...(leadTeam.length ? leadTeam : (leadSide === "A" ? teamA : teamB))].sort((x, y) => (box[y.n].boutsW - box[x.n].boutsW) || (box[y.n].fp - box[x.n].fp))[0];
    crown(box, champ, tourneyAct);
    log.push({ side: leadSide, player: champ.n, action: tourneyAct.l, pts: tourneyAct.p, runFp: box[champ.n].fp, outcome: "finale", type: "finale", text: `CHAMPION: ${champ.n} takes the ${tourneyAct.l} (+${tourneyAct.p}) for {${leadSide}}` });
  } else log.push({ side: leadSide, outcome: "finale", type: "finale", text: `That is the last bout. {${leadSide}} takes it.` });
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  return {
    box, log, scoreA: fa, scoreB: fb, winnerTeam: fa === fb ? leadSide : fa > fb ? "A" : "B",
    columns: actionColumns(acts, [{ k: "boutsW", label: "W", tip: "Bouts won" }, { k: "boutsL", label: "L", tip: "Bouts lost" }, { k: "exchW", label: "Exch", tip: "Individual exchanges won" }, { k: "margin", label: "Margin", tip: "Average performance margin per bout (+ means dominant)" }, { k: "rating", label: "Rtg", tip: "Average performance rating" }]),
    teamStats: { A: [{ label: "Bouts won", value: winsA }], B: [{ label: "Bouts won", value: winsB }] },
    resultLine: `Bouts won: ${winsA} to ${winsB}`, scoringKey: scoringKeyOf(acts),
  };
}

// ---------------------------------------------------------------- RACE ENGINE (everyone on one course)
function simRace(teamA, teamB, config, duration) {
  const acts = prepActions(config.actions);
  const w = config.weights;
  const roster = [...teamA, ...teamB];
  const sideOf = sideOfFn(teamA);
  const stages = duration === "short" ? 3 : duration === "long" ? 6 : 4;
  const fin = acts.finale;
  const scope = /team (win|victory)/i.test(fin.l) ? "team" : /(win|victory|first|champion|overall)/i.test(fin.l) ? "winner" : "each";
  const find = (re) => acts.pos.find((a) => re.test(a.l));
  const passAct = find(/overtake|position gained|passed/i);
  const fastAct = find(/fastest/i);
  const stageWinAct = find(/(event|leg|stage|heat) (win|won)|event won/i);
  const pbAct = find(/personal best/i);
  const distAct = find(/^distance/i);
  const specials = [passAct, fastAct, stageWinAct, pbAct, distAct].filter(Boolean);
  let stepActs = acts.pos.filter((a) => !specials.includes(a));
  if (!stepActs.length) stepActs = distAct ? [distAct] : [fin];
  const box = newBox(roster, protoOf(acts, { place: 0, gained: 0, bestLeg: 0, rating: 0, stagesDone: 0 }));
  const cum = {}, dnf = {}, perfSum = {}, best = {};
  roster.forEach((p) => { cum[p.n] = 0; dnf[p.n] = false; perfSum[p.n] = 0; best[p.n] = -99; });
  const log = [];
  let prevRank = {};
  roster.forEach((p, i) => (prevRank[p.n] = i + 1));
  for (let s = 1; s <= stages; s++) {
    const stagePerf = {};
    roster.forEach((p) => {
      if (dnf[p.n]) return;
      const perf = finalPerformance(p, w);
      stagePerf[p.n] = perf; perfSum[p.n] += perf; best[p.n] = Math.max(best[p.n], perf);
      if (rnd() < catastropheChance(p, stages)) {
        const c = markCatastrophe(box, p);
        dnf[p.n] = true;
        log.push({ side: sideOf(p), stage: s, player: p.n, outcome: "catastrophe", type: "catastrophe", pts: c.penalty, text: `Stage ${s}: DISASTER — ${p.n} ${c.text} and is out of the race (${c.penalty} fantasy points)` });
        return;
      }
      let mishap = false;
      if (acts.neg.length && perf < 8.5 && rnd() < 0.35) {
        const ng = acts.neg[Math.floor(rnd() * acts.neg.length)];
        if (Math.abs(ng.p) >= 8) {
          box[p.n][ng.k] += 1;
          const c = markCatastrophe(box, p, `suffers a catastrophe: ${ng.l.toLowerCase()}`, Math.abs(ng.p));
          dnf[p.n] = true;
          log.push({ side: sideOf(p), stage: s, player: p.n, action: ng.l, outcome: "catastrophe", type: "catastrophe", pts: c.penalty, text: `Stage ${s}: DISASTER — ${p.n} ${c.text} (${c.penalty} fantasy points) and is out of the race` });
          return;
        }
        const cn = bump(box, p.n, ng.k, 1, ng.p);
        mishap = true; stagePerf[p.n] -= 3;
        log.push({ side: sideOf(p), stage: s, player: p.n, action: ng.l, pts: ng.p, nth: cn, runFp: r1(box[p.n].fp), outcome: "mishap", type: ng.l, text: `Stage ${s}: ${p.n} suffers a ${ng.l.toLowerCase()} (${ng.p})` });
      }
      cum[p.n] += stagePerf[p.n];
      if (!mishap || perf > 6) {
        const act = perf > 15 && stepActs.length > 1 ? weightedPick(stepActs, (a) => 1 + a.p) : lowFirst(stepActs);
        const cn = bump(box, p.n, act.k, 1, act.p); box[p.n].stagesDone++;
        if (stageWinAct == null || perf > 12 || rnd() < 0.2) log.push({ side: sideOf(p), stage: s, player: p.n, action: act.l, pts: act.p, nth: cn, runFp: r1(box[p.n].fp), outcome: "success", type: act.l, text: `Stage ${s}: ${p.n} — ${act.l} (+${act.p})${cn > 1 ? `, ${ordinal(cn)} of the race` : ""}` });
      }
      if (distAct) { const u = Math.max(1, Math.round(perf / 3)); bump(box, p.n, distAct.k, u, distAct.p * u); }
      if (pbAct && perfSum[p.n] / s + 3 < perf && s > 1) { bump(box, p.n, pbAct.k, 1, pbAct.p); log.push({ side: sideOf(p), stage: s, player: p.n, action: pbAct.l, pts: pbAct.p, outcome: "success", type: pbAct.l, text: `Stage ${s}: ${p.n} sets a ${pbAct.l.toLowerCase()} (+${pbAct.p})` }); }
    });
    const alive = roster.filter((p) => !dnf[p.n]).sort((a, b) => cum[b.n] - cum[a.n]);
    const rank = {}; alive.forEach((p, i) => (rank[p.n] = i + 1));
    if (stageWinAct && alive.length) {
      const sw = [...alive].sort((a, b) => (stagePerf[b.n] || -99) - (stagePerf[a.n] || -99))[0];
      bump(box, sw.n, stageWinAct.k, 1, stageWinAct.p);
      log.push({ side: sideOf(sw), stage: s, player: sw.n, action: stageWinAct.l, pts: stageWinAct.p, runFp: r1(box[sw.n].fp), outcome: "stageWin", type: "stageWin", text: `Stage ${s}: ${sw.n} wins the stage (${stageWinAct.l} +${stageWinAct.p})` });
    }
    alive.forEach((p) => {
      const g = Math.max(0, prevRank[p.n] - rank[p.n]);
      if (s > 1 && g > 0) {
        const credited = Math.min(g, 3);
        box[p.n].gained += g;
        if (passAct) bump(box, p.n, passAct.k, credited, passAct.p * credited);
        if (g >= 2) log.push({ side: sideOf(p), stage: s, player: p.n, gained: g, rank: rank[p.n], action: passAct ? passAct.l : "moves up", pts: passAct ? passAct.p * credited : 0, runFp: r1(box[p.n].fp), outcome: "pass", type: "pass", text: `Stage ${s}: ${p.n} charges up ${g} positions to ${ordinal(rank[p.n])} place${passAct ? ` (${passAct.l} x${credited}, +${passAct.p * credited})` : ""}` });
      }
    });
    prevRank = { ...prevRank, ...rank };
    if (alive.length) log.push({ side: sideOf(alive[0]), stage: s, player: alive[0].n, outcome: "leader", type: "leader", text: `After stage ${s}, ${alive[0].n} leads the field, with ${alive[1] ? alive[1].n : "nobody"} right behind` });
  }
  const finishers = roster.filter((p) => !dnf[p.n]).sort((a, b) => cum[b.n] - cum[a.n]);
  const finishOrder = [...finishers, ...roster.filter((p) => dnf[p.n])];
  finishOrder.forEach((p, i) => { box[p.n].place = dnf[p.n] ? 0 : i + 1; box[p.n].bestLeg = r1(best[p.n] < -50 ? 0 : best[p.n]); box[p.n].rating = r1(perfSum[p.n] / stages); });
  if (fastAct && finishers.length) {
    const useTotal = /time/i.test(fastAct.l) && !/lap|leg/i.test(fastAct.l);
    const f = useTotal ? finishers[0] : [...finishers].sort((a, b) => best[b.n] - best[a.n])[0];
    bump(box, f.n, fastAct.k, 1, fastAct.p);
    log.push({ side: sideOf(f), player: f.n, action: fastAct.l, pts: fastAct.p, runFp: r1(box[f.n].fp), outcome: "fastest", type: "fastest", text: `${f.n} posts the ${fastAct.l.toLowerCase()} (+${fastAct.p})` });
  }
  let teamWinSide = null;
  if (scope === "team") {
    const ta = teamA.reduce((s, p) => s + cum[p.n], 0), tb = teamB.reduce((s, p) => s + cum[p.n], 0);
    teamWinSide = ta >= tb ? "A" : "B";
    (teamWinSide === "A" ? teamA : teamB).filter((p) => !dnf[p.n]).forEach((p) => bump(box, p.n, fin.k, 1, fin.p));
    log.push({ side: teamWinSide, outcome: "finale", type: "finale", text: `The final totals are in: {${teamWinSide}} wins the ${fin.l.toLowerCase()} and every finisher on the team banks +${fin.p}` });
  } else if (scope === "winner") {
    const wnr = finishers[0];
    if (wnr) { bump(box, wnr.n, fin.k, 1, fin.p); log.push({ side: sideOf(wnr), player: wnr.n, action: fin.l, pts: fin.p, runFp: r1(box[wnr.n].fp), outcome: "finale", type: "finale", text: `${wnr.n} takes the checkered flag and the ${fin.l.toLowerCase()} (+${fin.p})` }); }
  } else {
    finishers.forEach((p, i) => bump(box, p.n, fin.k, 1, fin.p));
    finishOrder.slice(0, 3).forEach((p, i) => { if (!dnf[p.n]) log.push({ side: sideOf(p), player: p.n, place: i + 1, runFp: r1(box[p.n].fp), outcome: "finish", type: "finish", text: `${p.n} crosses the line in ${ordinal(i + 1)} place (${fin.l} +${fin.p})` }); });
  }
  finishGeneric(box, roster, teamA, teamB);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const fin1 = finishers[0];
  return {
    box, log, scoreA: fa, scoreB: fb, winnerTeam: fa === fb ? (fin1 ? sideOf(fin1) : "A") : fa > fb ? "A" : "B", finishOrder: finishOrder.map((p) => p.n),
    columns: actionColumns(acts, [{ k: "place", label: "Place", tip: "Finishing position (0 = did not finish)" }, { k: "gained", label: "Pos+", tip: "Positions gained on the course" }, { k: "bestLeg", label: "Best leg", tip: "Best single-stage performance" }, { k: "rating", label: "Rtg", tip: "Average stage performance" }]),
    teamStats: { A: [{ label: "Finishers", value: teamA.filter((p) => !dnf[p.n]).length + "/" + teamA.length }, { label: "Best place", value: Math.min(...teamA.map((p) => box[p.n].place || 99)) === 99 ? "—" : Math.min(...teamA.map((p) => box[p.n].place || 99)) }], B: [{ label: "Finishers", value: teamB.filter((p) => !dnf[p.n]).length + "/" + teamB.length }, { label: "Best place", value: Math.min(...teamB.map((p) => box[p.n].place || 99)) === 99 ? "—" : Math.min(...teamB.map((p) => box[p.n].place || 99)) }] },
    resultLine: fin1 ? `Winner of the race: ${fin1.n}` : "No finishers", scoringKey: scoringKeyOf(acts),
  };
}

// ---------------------------------------------------------------- BATTLEFIELD ENGINE (team combat, enemies only)
function simBattlefieldGeneric(teamA, teamB, config, duration) {
  const acts = prepActions(config.actions);
  const w = config.weights;
  const roster = [...teamA, ...teamB];
  const sideOf = sideOfFn(teamA);
  const rounds = duration === "short" ? 6 : duration === "long" ? 14 : 9;
  const find = (re) => acts.pos.find((a) => re.test(a.l));
  const fin = acts.finale;
  const placeActs = acts.pos.filter((a) => /final (\d+)|top (\d+)/i.test(a.l));
  const elimAct = acts.pos.find((a) => /elimin|ko\b|destroyed|defeated|ring-out|knock/i.test(a.l) && !placeActs.includes(a) && a.p >= 5) || null;
  const critAct = acts.pos.find((a) => /critical|weapon hit|disabled|immobil|disarm|component|collision/i.test(a.l) && a !== elimAct);
  const assistAct = find(/assist/i);
  const survAct = find(/surviv|evasion|evade|streak/i);
  const objAct = find(/objective|flag capture/i);
  const dmgAct = acts.pos.filter((a) => /damage|^hit|enemy hit|enemy defeated|strike/i.test(a.l) && a !== elimAct && a !== critAct)[0];
  const specials = [elimAct, critAct, assistAct, survAct, objAct, dmgAct, ...placeActs].filter(Boolean);
  const finScope = /survivor/i.test(fin.l) ? "last" : "each";
  const winActs = [fin];
  const leftovers = acts.pos.filter((a) => !specials.includes(a) && a !== fin);
  const box = newBox(roster, protoOf(acts, { dmgDealt: 0, dmgTaken: 0, elims: 0, assists: 0, roundOut: 0, hpLeft: 0 }));
  const hp = {}, alive = {}, lastHitBy = {};
  roster.forEach((p) => { hp[p.n] = 60 + p.co * 3; alive[p.n] = true; lastHitBy[p.n] = []; });
  const log = [];
  const elimOrder = [];
  function livingOf(side) { return roster.filter((p) => alive[p.n] && sideOf(p) === side); }
  for (let r = 1; r <= rounds; r++) {
    const attackers = roster.filter((p) => alive[p.n]).sort(() => rnd() - 0.5);
    attackers.forEach((att) => {
      if (!alive[att.n]) return;
      const enemies = livingOf(sideOf(att) === "A" ? "B" : "A");
      if (!enemies.length) return;
      const b = box[att.n];
      const perf = finalPerformance(att, w);
      if (rnd() < catastropheChance(att, rounds)) {
        const c = markCatastrophe(box, att, "is taken out by a freak self-inflicted disaster");
        alive[att.n] = false; b.roundOut = r; elimOrder.push(att.n);
        log.push({ side: sideOf(att), round: r, player: att.n, outcome: "catastrophe", type: "catastrophe", pts: c.penalty, text: `Round ${r}: DISASTER — ${att.n} ${c.text} (${c.penalty} fantasy points)` });
        return;
      }
      const target = weightedPick(enemies, (t) => 1 / (Math.max(1, hp[t.n]) * 0.02 + finalPerformance(t, w) * 0.1 + 1));
      const tperf = finalPerformance(target, w);
      const hit = rnd() < clamp(0.62 + (perf - tperf) / 30, 0.25, 0.92);
      if (!hit) {
        if (survAct && rnd() < 0.5) { const n = bump(box, target.n, survAct.k, 1, survAct.p); log.push({ side: sideOf(target), round: r, player: target.n, victim: att.n, action: survAct.l, pts: survAct.p, nth: n, runFp: r1(box[target.n].fp), outcome: "success", type: survAct.l, text: `Round ${r}: ${target.n} evades ${att.n}'s attack (${survAct.l} +${survAct.p})` }); }
        return;
      }
      const dmg = Math.max(4, Math.round((perf * 1.9 - tperf * 0.5 + rnd() * 10) * 1.0));
      hp[target.n] -= dmg; b.dmgDealt += dmg; box[target.n].dmgTaken += dmg;
      lastHitBy[target.n].push({ n: att.n, r });
      let pts = 0;
      if (dmgAct) { pts += dmgAct.p; bump(box, att.n, dmgAct.k, 1, dmgAct.p); }
      const crit = critAct && dmg > 26 && rnd() < 0.7;
      if (crit) { bump(box, att.n, critAct.k, 1, critAct.p); pts += critAct.p; }
      if (!alive[target.n] || hp[target.n] > 0) {
        if (dmg >= 18 || crit) log.push({ side: sideOf(att), round: r, player: att.n, victim: target.n, damage: dmg, action: crit ? critAct.l : (dmgAct ? dmgAct.l : "hit"), pts, runFp: r1(b.fp), outcome: "hit", type: "hit", text: `Round ${r}: ${att.n} hits ${target.n} for ${dmg} damage${crit ? ` — ${critAct.l} (+${critAct.p})` : ""}; ${target.n} has ${Math.max(0, Math.round(hp[target.n]))} left` });
        return;
      }
      alive[target.n] = false; box[target.n].roundOut = r; elimOrder.push(target.n);
      b.elims++;
      let elimPts = 0;
      if (elimAct) { bump(box, att.n, elimAct.k, 1, elimAct.p); elimPts = elimAct.p; }
      const helpers = [...new Set(lastHitBy[target.n].filter((h) => h.n !== att.n && r - h.r <= 2 && alive[h.n]).map((h) => h.n))];
      let helperText = "";
      if (helpers.length) { const h = helpers[0]; box[h].assists++; if (assistAct) bump(box, h, assistAct.k, 1, assistAct.p); helperText = `, with ${h} credited for the assist${assistAct ? ` (+${assistAct.p})` : ""}`; }
      log.push({ side: sideOf(att), round: r, player: att.n, victim: target.n, damage: dmg, action: elimAct ? elimAct.l : "elimination", pts: pts + elimPts, runFp: r1(b.fp), nth: b.elims, outcome: "elimination", type: "elimination",
        text: `Round ${r}: ${att.n} finishes off ${target.n} (${elimAct ? elimAct.l + " +" + elimAct.p : "eliminated"})${helperText}${b.elims > 1 ? `. That is elimination number ${b.elims} for ${att.n}` : ""}` });
    });
    if (objAct && rnd() < 0.5) {
      const living = roster.filter((p) => alive[p.n]);
      if (living.length) {
        const who = weightedPick(living, (p) => p.wi + p.it + p.dx + 2);
        const n = bump(box, who.n, objAct.k, 1, objAct.p);
        log.push({ side: sideOf(who), round: r, player: who.n, action: objAct.l, pts: objAct.p, nth: n, runFp: r1(box[who.n].fp), outcome: "success", type: objAct.l, text: `Round ${r}: ${who.n} completes the ${objAct.l.toLowerCase()} (+${objAct.p})` });
      }
    }
    if (survAct && /surviv/i.test(survAct.l) && r % 3 === 0) {
      roster.filter((p) => alive[p.n]).forEach((p) => bump(box, p.n, survAct.k, 1, survAct.p));
    }
    if (livingOf("A").length === 0 || livingOf("B").length === 0) break;
  }
  const aliveA = livingOf("A"), aliveB = livingOf("B");
  const hpA = aliveA.reduce((s, p) => s + hp[p.n], 0), hpB = aliveB.reduce((s, p) => s + hp[p.n], 0);
  const winSide = aliveA.length === 0 ? "B" : aliveB.length === 0 ? "A" : (aliveA.length !== aliveB.length ? (aliveA.length > aliveB.length ? "A" : "B") : (hpA >= hpB ? "A" : "B"));
  const survivors = roster.filter((p) => alive[p.n]);
  const finishOrder = [...survivors.sort((a, b) => hp[b.n] - hp[a.n]).map((p) => p.n), ...[...elimOrder].reverse()];
  placeActs.forEach((pa) => {
    const m = pa.l.match(/(\d+)/); const N = m ? parseInt(m[1], 10) : 5;
    finishOrder.slice(0, N).forEach((nm) => { bump(box, nm, pa.k, 1, pa.p); });
    log.push({ side: sideOf(roster.find((p) => p.n === finishOrder[0])), outcome: "placement", type: "placement", text: `${pa.l}: ${finishOrder.slice(0, N).join(", ")} bank +${pa.p} each` });
  });
  roster.forEach((p) => { box[p.n].hpLeft = alive[p.n] ? Math.round(hp[p.n]) : 0; });
  const { scoreA, scoreB } = finishGeneric(box, roster, teamA, teamB);
  // victory payoff
  const winners = (winSide === "A" ? aliveA : aliveB);
  if (finScope === "last") {
    const lastP = finishOrder[0] ? roster.find((p) => p.n === finishOrder[0]) : null;
    if (lastP) { crown(box, lastP, fin); log.push({ side: sideOf(lastP), player: lastP.n, action: fin.l, pts: fin.p, runFp: box[lastP.n].fp, outcome: "finale", type: "finale", text: `${lastP.n} is the last one standing (${fin.l} +${fin.p})` }); }
  } else {
    winners.forEach((p) => crown(box, p, fin));
    log.push({ side: winSide, outcome: "finale", type: "finale", text: `{${winSide}} wins it with ${winners.length} left standing, and each survivor earns ${fin.l} (+${fin.p})` });
  }
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const cols = actionColumns(acts, [{ k: "dmgDealt", label: "Dmg+", tip: "Damage dealt" }, { k: "dmgTaken", label: "Dmg-", tip: "Damage taken" }, { k: "elims", label: "Elims", tip: "Enemies eliminated" }, { k: "assists", label: "Ast", tip: "Assists on eliminations" }, { k: "roundOut", label: "Out rd", tip: "Round eliminated (0 = survived)" }, { k: "hpLeft", label: "HP left", tip: "Health remaining at the end" }]);
  return {
    box, log, scoreA: fa, scoreB: fb, winnerTeam: winSide, finishOrder, champion: finishOrder[0],
    columns: elimAct ? cols.filter((c) => c.k !== "elims") : cols,
    teamStats: { A: [{ label: "Survivors", value: aliveA.length + "/" + teamA.length }, { label: "Damage dealt", value: teamA.reduce((s, p) => s + box[p.n].dmgDealt, 0) }], B: [{ label: "Survivors", value: aliveB.length + "/" + teamB.length }, { label: "Damage dealt", value: teamB.reduce((s, p) => s + box[p.n].dmgDealt, 0) }] },
    resultLine: `Survivors: ${aliveA.length} to ${aliveB.length}`, scoringKey: scoringKeyOf(acts),
  };
}

// ---------------------------------------------------------------- BOXSCORE ENGINE (team sports)
const SPORT_SCORING = {
  "Soccer": { Goal: 1 },
  "Baseball": { Run: 1, HR: 1 },
  "Cricket": { Run: 1, Boundary: 4, Six: 6 },
  "Beach Volleyball": { Ace: 1, Kill: 1, Block: 1 },
};
function simBoxscoreGeneric(teamA, teamB, config, duration, eventName) {
  const acts = prepActions(config.actions);
  const w = config.weights;
  const roster = [...teamA, ...teamB];
  const sideOf = sideOfFn(teamA);
  const plays = duration === "short" ? 28 : duration === "long" ? 64 : 44;
  const scoring = SPORT_SCORING[eventName] || null;
  const all = [...acts.pos, acts.finale];
  const defRe = /tackle|interception|save|dig|block|catch|pitched strikeout|wicket|run-out/i;
  const teamRe = /team win|winning point|clean sheet/i;
  const assistAct = all.find((a) => /^assist/i.test(a.l));
  const defActs = all.filter((a) => defRe.test(a.l) && !(scoring && scoring[a.l.replace(/^./, (c) => c.toUpperCase())]));
  const teamActs = all.filter((a) => teamRe.test(a.l));
  const offActs = all.filter((a) => !defActs.includes(a) && !teamActs.includes(a) && a !== assistAct);
  const offPool = offActs.length ? offActs : all;
  const box = newBox(roster, protoOf(acts, { plays: 0, hits: 0, hitPct: 0, rating: 0 }));
  const gs = { A: 0, B: 0 };
  const log = [];
  const idx = { A: 0, B: 0 };
  const perfSum = {}; roster.forEach((p) => (perfSum[p.n] = 0));
  const outP = {};
  for (let i = 0; i < plays; i++) {
    const side = i % 2 === 0 ? "A" : "B";
    const off = (side === "A" ? teamA : teamB).filter((p) => !outP[p.n]);
    const def = (side === "A" ? teamB : teamA).filter((p) => !outP[p.n]);
    if (!off.length || !def.length) break;
    const actor = rnd() < 0.6 ? off[idx[side]++ % off.length] : weightedPick(off, (p) => Math.max(0.1, finalPerformance(p, w) + 10));
    const defender = weightedPick(def, (p) => Math.max(0.1, finalPerformance(p, w) + 10));
    const perf = finalPerformance(actor, w), dperf = finalPerformance(defender, w);
    const b = box[actor.n]; b.plays++; perfSum[actor.n] += perf;
    if (rnd() < catastropheChance(actor, plays / 2)) {
      const c = markCatastrophe(box, actor);
      outP[actor.n] = true;
      log.push({ side, player: actor.n, outcome: "catastrophe", type: "catastrophe", pts: c.penalty, text: `Play ${i + 1}: DISASTER — ${actor.n} ${c.text} (${c.penalty} fantasy points)` });
      continue;
    }
    const success = rnd() < clamp(0.42 + (perf - dperf) / 28 + (perf - 11) / 60, 0.15, 0.85);
    if (success) {
      const q = clamp((perf - 8) / 12, 0, 1);
      const roll = rnd();
      const sorted = [...offPool].sort((a, c) => a.p - c.p);
      const idxPick = roll < 0.62 - q * 0.2 ? 0 : roll < 0.92 - q * 0.1 ? Math.floor(sorted.length / 2) : sorted.length - 1;
      const act = sorted[Math.min(idxPick, sorted.length - 1)] || acts.finale;
      const nth = bump(box, actor.n, act.k, 1, act.p);
      b.hits++;
      let assistTxt = "";
      if (assistAct && act.p >= 3 && rnd() < 0.75) {
        const mates = off.filter((p) => p.n !== actor.n);
        if (mates.length) { const m = weightedPick(mates, (p) => p.wi + p.it + 2); bump(box, m.n, assistAct.k, 1, assistAct.p); assistTxt = `, set up by ${m.n} (${assistAct.l} +${assistAct.p})`; }
      }
      let scored = 0;
      if (scoring) { const key = Object.keys(scoring).find((k) => k.toLowerCase() === act.l.toLowerCase()); if (key) { scored = scoring[key]; gs[side] += scored; } if (/^hr$/i.test(act.l)) { /* home run also scores */ } }
      log.push({ side, play: i + 1, player: actor.n, action: act.l, pts: act.p, nth, runFp: r1(b.fp), scored, gameScore: scoring ? `${gs.A}-${gs.B}` : undefined, outcome: "success", type: act.l,
        text: `Play ${i + 1}: ${actor.n} — ${act.l} (+${act.p})${assistTxt}${nth > 1 ? `, their ${ordinal(nth)} ${act.l.toLowerCase()}` : ""}${scoring && scored ? `. It is now {A} ${gs.A}, {B} ${gs.B}`.replace("{A}", "{A}") : ""}` });
    } else {
      let did = false;
      if (defActs.length && rnd() < 0.7) {
        const da = lowFirst(defActs);
        const n = bump(box, defender.n, da.k, 1, da.p); box[defender.n].plays++; box[defender.n].hits++;
        did = true;
        log.push({ side: side === "A" ? "B" : "A", play: i + 1, player: defender.n, victim: actor.n, action: da.l, pts: da.p, nth: n, runFp: r1(box[defender.n].fp), outcome: "defense", type: da.l, text: `Play ${i + 1}: ${defender.n} shuts down ${actor.n} with a ${da.l.toLowerCase()} (+${da.p})${n > 1 ? `, their ${ordinal(n)}` : ""}` });
      }
      if (!did && acts.neg.length && rnd() < 0.45) {
        const ng = acts.neg[Math.floor(rnd() * acts.neg.length)];
        const n = bump(box, actor.n, ng.k, 1, ng.p);
        log.push({ side, play: i + 1, player: actor.n, action: ng.l, pts: ng.p, nth: n, runFp: r1(b.fp), outcome: "mishap", type: ng.l, text: `Play ${i + 1}: ${actor.n} — ${ng.l} (${ng.p})` });
      }
    }
  }
  roster.forEach((p) => { const b = box[p.n]; b.hitPct = b.plays ? Math.round((b.hits / b.plays) * 100) : 0; b.rating = b.plays ? r1(perfSum[p.n] / b.plays) : 0; });
  let winSide;
  if (scoring) winSide = gs.A === gs.B ? null : gs.A > gs.B ? "A" : "B";
  const { scoreA: pa0, scoreB: pb0 } = finishGeneric(box, roster, teamA, teamB);
  if (!winSide) winSide = winnerBySum(pa0, pb0);
  teamActs.forEach((ta) => {
    if (/clean sheet/i.test(ta.l)) {
      [["A", teamA, gs.B], ["B", teamB, gs.A]].forEach(([s, team, conceded]) => {
        if (conceded === 0) {
          [...team].sort((a, b) => b.co - a.co).slice(0, 4).forEach((p) => { if (!box[p.n].catastrophe) crown(box, p, ta); });
          log.push({ side: s, outcome: "cleanSheet", type: "cleanSheet", text: `{${s}} keeps a clean sheet; the back four bank ${ta.l} (+${ta.p})` });
        }
      });
    } else (winSide === "A" ? teamA : teamB).forEach((p) => { if (!box[p.n].catastrophe) crown(box, p, ta); });
  });
  log.push({ side: winSide, outcome: "finale", type: "finale", text: scoring ? `FINAL: {A} ${gs.A}, {B} ${gs.B}. {${winSide}} wins` : `That is the final play. {${winSide}} leads in fantasy points` });
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  return {
    box, log, scoreA: fa, scoreB: fb, winnerTeam: winSide, gameScore: scoring ? { A: gs.A, B: gs.B } : null,
    columns: actionColumns(acts, [{ k: "plays", label: "Plays", tip: "Plays involved in" }, { k: "hitPct", label: "Hit%", tip: "Share of plays that produced a positive result" }, { k: "rating", label: "Rtg", tip: "Average performance rating" }]),
    teamStats: { A: scoring ? [{ label: "Game score", value: gs.A }] : [], B: scoring ? [{ label: "Game score", value: gs.B }] : [] },
    resultLine: scoring ? `Game score: ${gs.A} to ${gs.B}` : "", scoringKey: scoringKeyOf(acts),
  };
}

// ============================= BASKETBALL =============================
// Scoring: point +1; rebound +2; assist +3; steal +4; block +4; 3PT bonus +2 (on top of the 3 points); turnover -2
const BB_COLUMNS = [
  { k: "pts", label: "PTS", tip: "Points scored, +1 FP each" }, { k: "fg2m", label: "2PM", tip: "Two-pointers made" }, { k: "fg2a", label: "2PA", tip: "Two-pointers attempted" },
  { k: "fg3m", label: "3PM", tip: "Threes made, +2 FP bonus each" }, { k: "fg3a", label: "3PA", tip: "Threes attempted" },
  { k: "reb", label: "REB", tip: "Rebounds, +2 FP each" }, { k: "oreb", label: "OREB", tip: "Offensive rebounds (included in REB)" },
  { k: "ast", label: "AST", tip: "Assists, +3 FP each" }, { k: "stl", label: "STL", tip: "Steals, +4 FP each" }, { k: "blk", label: "BLK", tip: "Blocks, +4 FP each" },
  { k: "tov", label: "TOV", tip: "Turnovers, -2 FP each" }, { k: "fgPct", label: "FG%", tip: "Field goal percentage" },
  { k: "participation", label: "Part.", tip: "Participation credit" },
];
function simBasketballOld(teamA, teamB, duration) {
  const poss = duration === "short" ? 70 : duration === "long" ? 130 : 100;
  const roster = [...teamA, ...teamB];
  const box = newBox(roster, { pts: 0, fg2m: 0, fg2a: 0, fg3m: 0, fg3a: 0, reb: 0, oreb: 0, ast: 0, stl: 0, blk: 0, tov: 0, fgPct: 0 });
  const log = [];
  const out = {};
  const score = { A: 0, B: 0 };
  const sideOf = sideOfFn(teamA);
  let since = 0, lead = null, leadChanges = 0, bigRun = { side: null, n: 0 };
  const act = (team) => { const a = team.filter((p) => !out[p.n]); return a.length ? a : team; };
  for (let i = 0; i < poss; i++) {
    const side = i % 2 === 0 ? "A" : "B";
    const offense = act(side === "A" ? teamA : teamB), defense = act(side === "A" ? teamB : teamA);
    // rare catastrophe
    const cand = offense[Math.floor(rnd() * offense.length)];
    if (!out[cand.n] && rnd() < catastropheChance(cand, poss / 2) * 0.5) {
      const c = markCatastrophe(box, cand, rnd() < 0.5 ? "goes down with a catastrophic injury" : "is ejected for a flagrant foul");
      out[cand.n] = true;
      log.push({ side, type: "catastrophe", player: cand.n, text: `Possession ${i + 1}: DISASTER — ${cand.n} ${c.text}! That costs ${Math.abs(c.penalty)} fantasy points and ${cand.n} is done for the night.` });
      continue;
    }
    const shooter = weightedPick(offense, (p) => p.at + p.dx + 3);
    const makeProb = 0.35 + (shooter.at + shooter.dx - 22) / 80 + luckShift(shooter.lk) * 0.15;
    const turnoverProb = Math.max(0.03, 0.16 - shooter.wi / 150);
    if (rnd() < turnoverProb) {
      const stealer = weightedPick(defense, (p) => p.dx + p.rn);
      box[shooter.n].tov++; box[stealer.n].stl++;
      log.push({ side: side === "A" ? "B" : "A", type: "steal", player: stealer.n, victim: shooter.n, nth: box[stealer.n].stl,
        text: `Possession ${i + 1}: ${stealer.n} STEALS it from ${shooter.n}! That is steal number ${box[stealer.n].stl} for ${stealer.n} and turnover number ${box[shooter.n].tov} for ${shooter.n}.` });
      continue;
    }
    const three = rnd() < 0.3;
    if (three) box[shooter.n].fg3a++; else box[shooter.n].fg2a++;
    if (rnd() < makeProb) {
      const val = three ? 3 : 2;
      box[shooter.n].pts += val; if (three) box[shooter.n].fg3m++; else box[shooter.n].fg2m++;
      score[side] += val;
      let assister = null;
      if (rnd() < 0.55) {
        const others = offense.filter((p) => p.n !== shooter.n);
        if (others.length) { const passer = weightedPick(others, (p) => p.wi + p.it + 2); box[passer.n].ast++; assister = passer.n; }
      }
      const curLead = score.A === score.B ? lead : score.A > score.B ? "A" : "B";
      if (curLead && lead && curLead !== lead) leadChanges++;
      lead = curLead;
      if (bigRun.side === side) bigRun.n += val; else bigRun = { side, n: val };
      since++;
      if (three || since >= 4 || box[shooter.n].pts >= 20 && box[shooter.n].pts - val < 20) {
        log.push({ side, type: three ? "make3" : "make2", player: shooter.n, assist: assister, shooterPts: box[shooter.n].pts, nth: three ? box[shooter.n].fg3m : box[shooter.n].fg2m,
          text: `Possession ${i + 1}: ${shooter.n} ${three ? `drains a THREE (his ${ordinal(box[shooter.n].fg3m)} of the night)` : "scores inside"}${assister ? `, set up by ${assister}` : ""}. ${shooter.n} has ${box[shooter.n].pts} points. It is {A} ${score.A}, {B} ${score.B}.` });
        since = 0;
      }
    } else {
      const orebChance = 0.28;
      const reboundOffense = rnd() < orebChance;
      const pool = reboundOffense ? offense : defense;
      const rebounder = weightedPick(pool, (p) => p.st + p.co + 2);
      box[rebounder.n].reb++; if (reboundOffense) box[rebounder.n].oreb++;
      if (!reboundOffense && rnd() < 0.2) {
        const blocker = weightedPick(defense, (p) => p.dx + p.rn);
        box[blocker.n].blk++;
        log.push({ side: side === "A" ? "B" : "A", type: "block", player: blocker.n, victim: shooter.n, nth: box[blocker.n].blk,
          text: `Possession ${i + 1}: ${blocker.n} SWATS ${shooter.n}'s shot into the third row! That is block number ${box[blocker.n].blk} for ${blocker.n}.` });
      }
    }
  }
  let overtime = false;
  if (score.A === score.B) { overtime = true; const s = rnd() < 0.5 ? "A" : "B"; const hero = weightedPick(act(s === "A" ? teamA : teamB), (p) => p.at + p.dx); box[hero.n].pts += 2; box[hero.n].fg2m++; box[hero.n].fg2a++; score[s] += 2; log.push({ side: s, type: "make2", player: hero.n, text: `OVERTIME: ${hero.n} hits the game-winning bucket for {${s}}! Final: {A} ${score.A}, {B} ${score.B}.` }); }
  roster.forEach((p) => {
    const b = box[p.n];
    b.fp = b.pts * 1 + b.reb * 2 + b.ast * 3 + b.stl * 4 + b.blk * 4 + b.fg3m * 2 - b.tov * 2;
    const att = b.fg2a + b.fg3a; b.fgPct = att ? Math.round(((b.fg2m + b.fg3m) / att) * 100) : 0;
    if (b.catastrophe) b.fp += b.penalty;
  });
  finishBox(box, roster);
  const sum = (team, k) => team.reduce((s, p) => s + box[p.n][k], 0);
  const ts = (team) => { const m = sum(team, "fg2m") + sum(team, "fg3m"), a = sum(team, "fg2a") + sum(team, "fg3a"); return [{ label: "FG", value: `${m}/${a} (${a ? Math.round((m / a) * 100) : 0}%)` }, { label: "3PT", value: `${sum(team, "fg3m")}/${sum(team, "fg3a")}` }, { label: "Rebounds", value: sum(team, "reb") }, { label: "Assists", value: sum(team, "ast") }, { label: "Turnovers", value: sum(team, "tov") }, { label: "Steals", value: sum(team, "stl") }, { label: "Blocks", value: sum(team, "blk") }]; };
  return {
    box, log, finalScore: { A: score.A, B: score.B }, gameScore: { A: score.A, B: score.B }, scoreA: fpSum(box, teamA), scoreB: fpSum(box, teamB), winnerTeam: score.A > score.B ? "A" : "B",
    columns: BB_COLUMNS, teamStats: { A: ts(teamA), B: ts(teamB) }, resultLine: `Final: ${score.A} to ${score.B}${overtime ? " (OT)" : ""} — ${leadChanges} lead changes`,
    scoringKey: [{ label: "Point", pts: 1 }, { label: "Rebound", pts: 2 }, { label: "Assist", pts: 3 }, { label: "Steal", pts: 4 }, { label: "Block", pts: 4 }, { label: "3PT bonus", pts: 2 }, { label: "Turnover", pts: -2 }, { label: "Participation", pts: "1.0-3.0" }, { label: "Catastrophe", pts: "-5 to -14" }],
  };
}

// ============================= GLOBAL GUTS =============================
// Four drawn events (one from each escalating pool) then the Aggro Crag. Competitors run in selection order (1-5).
// Scoring: event placement +4 win / +2 for the other runner; obstacle cleared +2; final checkpoint +5; Aggro Crag completion +15.

// ---------- Basketball: four 12 minute quarters, a 24 second shot clock, fouls, free throws and overtime ----------
const BBK = { shoot: [0.697, 0.113], inside: [0.707, 0.155], reb: [0.693, 0.185], pass: [0.694, 0.159], steal: [0.638, 0.13], block: [0.703, 0.155], handle: [0.685, 0.151], disc: [0.71, 0.163] };
const BBF = {
  shoot: (p) => (p.dx * 0.35 + p.at * 0.15 + p.lk * 0.2 + p.wi * 0.15 + p.it * 0.15) / 20,
  inside: (p) => (p.st * 0.3 + p.at * 0.3 + p.dx * 0.25 + p.co * 0.15) / 20,
  reb: (p) => (p.st * 0.35 + p.co * 0.2 + p.at * 0.3 + p.rn * 0.15) / 20,
  pass: (p) => (p.it * 0.35 + p.wi * 0.3 + p.ch * 0.15 + p.dx * 0.2) / 20,
  steal: (p) => (p.rn * 0.35 + p.dx * 0.35 + p.it * 0.3) / 20,
  block: (p) => (p.at * 0.4 + p.st * 0.3 + p.dx * 0.3) / 20,
  handle: (p) => (p.dx * 0.4 + p.it * 0.3 + p.wi * 0.3) / 20,
  disc: (p) => (p.wi * 0.5 + p.it * 0.3 + p.co * 0.2) / 20,
};
const BB2_COLUMNS = [
  { k: "pts", label: "PTS", tip: "Points scored, +1 each" }, { k: "fg", label: "FG", tip: "Field goals made and attempted, +2 per make and -1 per attempt" },
  { k: "tp", label: "3PT", tip: "Threes made and attempted, +1 per make" }, { k: "ft", label: "FT", tip: "Free throws made and attempted, +1 per make and -1 per attempt" },
  { k: "reb", label: "REB", tip: "Rebounds, +1 each" }, { k: "ast", label: "AST", tip: "Assists, +2 each" }, { k: "stl", label: "STL", tip: "Steals, +4 each" },
  { k: "blk", label: "BLK", tip: "Blocks, +4 each" }, { k: "tov", label: "TOV", tip: "Turnovers, -2 each" }, { k: "pf", label: "PF", tip: "Personal fouls, six and you are out" },
  { k: "participation", label: "Part.", tip: "Participation credit" },
];
const BB2_QN = ["first", "second", "third", "fourth"];
function simBasketball(teamA, teamB, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA), TM = { A: teamA, B: teamB };
  const box = newBox(roster, { pts: 0, fgm: 0, fga: 0, fg3m: 0, fg3a: 0, ftm: 0, fta: 0, reb: 0, oreb: 0, ast: 0, stl: 0, blk: 0, tov: 0, pf: 0, tech: 0, fg: "", tp: "", ft: "" });
  const R = {};
  roster.forEach((p) => { R[p.n] = {}; Object.keys(BBF).forEach((k) => { R[p.n][k] = clamp((BBF[k](p) - BBK[k][0]) / BBK[k][1], -2.5, 2.5); }); });
  const fpOf = (b) => b.pts + b.fg3m + b.fgm * 2 - b.fga + b.ftm - b.fta + b.reb + b.ast * 2 + b.stl * 4 + b.blk * 4 - b.tov * 2;
  const score = { A: 0, B: 0 }, qs = [], out = {}, heat = {}, fouls = { A: 0, B: 0 }, pick2 = EV_pick;
  roster.forEach((p) => { heat[p.n] = 0; });
  const on = (s) => TM[s].filter((p) => !out[p.n]);
  const other = (s) => (s === "A" ? "B" : "A");
  const avgZ = (list, k) => (list.length ? list.reduce((t, p) => t + R[p.n][k], 0) / list.length : 0);
  const fmt = (c) => `${Math.floor(c / 60)}:${String(Math.floor(c % 60)).padStart(2, "0")}`;
  let period = 1, clock = 720, offS = "A", order = 0, lead = null, leadChanges = 0, run = { s: null, n: 0 }, ties = 0;
  const cands = [], must = [];
  const when = () => {
    const m = fmt(clock);
    if (period > 4) return pick2([`In overtime with ${m} left,`, `Overtime, ${m} on the clock,`]);
    const q = BB2_QN[period - 1];
    return pick2([`With ${m} left in the ${q} quarter,`, `${q.charAt(0).toUpperCase() + q.slice(1)} quarter, ${m} on the clock,`]);
  };
  const note = (imp, o, mandatory) => { const l = { order: order++, ...o }; (mandatory ? must : cands).push(Object.assign(l, { imp: mandatory ? 99 : imp })); };
  const spend = (t) => { clock = Math.max(0, clock - t); };
  const scoreLine = () => (score.A === score.B ? `The game is tied at ${score.A}.` : `{${score.A > score.B ? "A" : "B"}} leads ${Math.max(score.A, score.B)} to ${Math.min(score.A, score.B)}.`);
  const logFp = (p) => r1(fpOf(box[p.n]));

  function addPoints(p, side, n) {
    box[p.n].pts += n; score[side] += n;
    const cur = score.A === score.B ? null : score.A > score.B ? "A" : "B";
    let flip = false, tied = false;
    if (cur && lead && cur !== lead) { leadChanges++; flip = true; }
    if (!cur && lead) { ties++; tied = true; }
    if (cur) lead = cur; else if (!lead) lead = null;
    if (run.s === side) run.n += n; else run = { s: side, n };
    if (!cur) lead = lead; // keep last leader for flip detection
    return { flip, tied, cur };
  }
  function freeThrows(shooter, n, side) {
    let last = false, made = 0;
    for (let i = 0; i < n; i++) {
      box[shooter.n].fta++;
      const p = clamp(0.74 + 0.05 * R[shooter.n].shoot + luckShift(shooter.lk) * 0.03, 0.45, 0.92);
      if (rnd() < p) { box[shooter.n].ftm++; addPoints(shooter, side, 1); last = true; made++; } else last = false;
    }
    return { last, made };
  }
  function personalFoul(defSide, kind, countTeam, who) {
    const list = on(defSide);
    const f = who || weightedPick(list, (p) => (Math.exp(-0.3 * R[p.n].disc) + 0.2) * (box[p.n].pf >= 5 ? 0.4 : box[p.n].pf >= 4 ? 0.75 : 1));
    box[f.n].pf++; if (countTeam !== false) fouls[defSide]++;
    if (box[f.n].pf >= 6 && on(defSide).length > 3) {
      out[f.n] = true;
      note(0, { side: defSide, type: "foulout", player: f.n, text: `${when()} ${f.n} picks up a sixth personal foul and fouls out with ${box[f.n].pts} points. {${defSide}} has to play the rest of the way short handed.` }, true);
    }
    return f;
  }
  function eject(p, side, why) {
    const c = markCatastrophe(box, p, why);
    out[p.n] = true; heat[p.n] = 0;
    note(0, { side, type: "catastrophe", player: p.n, text: `${when()} DISASTER! ${p.n} ${c.text}. That costs ${Math.abs(c.penalty)} fantasy points, and ${p.n} is done for the night.` }, true);
  }
  function reboundPlay(off, isFT, blockedBall) {
    const def = other(off), offP = on(off), defP = on(def);
    const diff = avgZ(offP, "reb") - avgZ(defP, "reb");
    const pO = clamp((isFT ? 0.15 : blockedBall ? 0.3 : 0.265) + 0.03 * diff, 0.08, 0.42);
    if (rnd() < 0.035) { offS = rnd() < 0.5 ? off : def; return offS === off ? { sc: 14, mean: 7 } : { sc: 24, mean: 14.5 }; }
    const offReb = rnd() < pO, pool = offReb ? offP : defP;
    const rb = weightedPick(pool, (p) => Math.exp(0.9 * R[p.n].reb));
    box[rb.n].reb++; if (offReb) box[rb.n].oreb++;
    if (offReb) {
      offS = off;
      if (box[rb.n].oreb === 3) note(4, { side: off, type: "oreb", player: rb.n, text: `${when()} ${rb.n} crashes the offensive glass yet again, a third offensive rebound, and ${other(off) === "A" ? "{A}" : "{B}"} cannot keep ${rb.n} off the boards.` });
      return { sc: 14, mean: 6 };
    }
    offS = def; return { sc: 24, mean: 14.5 };
  }
  function afterFTs(off, lastMade) { // free throws done: made last = other team inbounds, missed = rebound
    if (lastMade) { offS = other(off); return { sc: 24, mean: 14.5 }; }
    return reboundPlay(off, true);
  }
  function usagePick(list) { return weightedPick(list, (p) => Math.exp(0.22 * R[p.n].shoot + 0.08 * R[p.n].inside)); }
  function milestones(p, side) {
    const b = box[p.n];
    [20, 30, 40].forEach((m) => { if (b.pts >= m && !b["m" + m]) { b["m" + m] = 1; note(5 + m / 10, { side, type: "milestone", player: p.n, runFp: logFp(p), text: `${when()} ${p.n} hits ${m} points for the night. ${p.n} is ${m >= 30 ? "putting on a show" : "cooking"}.` }); } });
    if (b.pts >= 10 && b.reb >= 10 && !b.dd) { b.dd = 1; note(5, { side, type: "milestone", player: p.n, runFp: logFp(p), text: `${when()} ${p.n} has a double double, ${b.pts} points and ${b.reb} rebounds, and the night is not over.` }); }
  }

  function possession(sc, meanIn) {
    const off = offS, def = other(off), offP = on(off), defP = on(def);
    if (!offP.length || !defP.length) { clock = 0; return { sc: 24, mean: 14.5 }; }
    const diff = score[off] - score[def], late = period >= 4 && clock <= 150;
    let mean = meanIn || 14.5;
    if (!meanIn && late && diff > 0) mean = 19; else if (!meanIn && late && diff < 0) mean = 8;
    let t = clamp(mean + (rnd() + rnd() - 1) * 7, 2, Math.min(sc, 24) - 0.5);
    const buzzer = t >= clock; if (buzzer) t = clock;
    const handler = weightedPick(offP, (p) => Math.exp(0.5 * R[p.n].handle + 0.2 * R[p.n].pass) + 0.2);
    const defSteal = avgZ(defP, "steal");

    // intentional fouling when trailing late
    if (!buzzer && period >= 4 && clock <= 55 && score[def] < score[off] && score[off] - score[def] <= 8 && rnd() < 0.7) {
      spend(Math.min(clock, 1 + rnd() * 3));
      const fouler = personalFoul(def, "intentional"), fouled = weightedPick(offP, (p) => Math.exp(-0.5 * R[p.n].shoot) + 0.3);
      if (fouls[def] >= 5) {
        const r = freeThrows(fouled, 2, off);
        note(6, { side: off, type: "clutch", player: fouled.n, text: `${when()} ${fouler.n} fouls ${fouled.n} on purpose to stop the clock, and ${fouled.n} hits ${r.made} of 2 at the line. ${scoreLine()}` });
        return afterFTs(off, r.last);
      }
      return { sc: 14, mean: 6 };
    }
    // shot clock violation
    if (!buzzer && sc === 24 && rnd() < (mean >= 19 ? 0.02 : 0.006)) {
      spend(24); offS = def;
      note(2, { side: def, type: "shotclock", text: `${when()} the shot clock expires on {${off}}. A team turnover, no one to blame, and the ball goes the other way.` });
      return { sc: 24, mean: 14.5 };
    }
    // technical fouls and flagrant fouls
    if (rnd() < 0.0032) {
      const onDef = rnd() < 0.6, side = onDef ? def : off, p = weightedPick(on(side), (q) => Math.exp(-0.5 * R[q.n].disc) + 0.2);
      if (rnd() < 0.3 && onDef) { // flagrant
        const fouled = usagePick(offP);
        if (rnd() < catastropheChance(p, 2) * 6 + 0.12) { eject(p, def, "is ejected for a flagrant foul"); } else { box[p.n].pf++; fouls[def]++; }
        spend(Math.min(clock, 2));
        const r = freeThrows(fouled, 2, off);
        note(6, { side: off, type: "flagrant", player: fouled.n, text: `${when()} a hard flagrant foul by ${p.n} on ${fouled.n}. ${fouled.n} makes ${r.made} of 2 and {${off}} keeps the ball.` });
        offS = off; return { sc: 24, mean: 14.5 };
      }
      box[p.n].tech++;
      const shooter = weightedPick(on(other(side)), (q) => Math.exp(1.2 * R[q.n].shoot));
      const kind = onDef && rnd() < 0.35 ? "a defensive three second violation" : pick2(["arguing with the officials", "taunting after the whistle", "a delay of game", "a flop that got a very loud response"]);
      spend(Math.min(clock, 1));
      if (box[p.n].tech >= 2) eject(p, side, "is ejected after a second technical foul");
      const r = freeThrows(shooter, 1, other(side));
      note(5, { side: other(side), type: "tech", player: p.n, text: `${when()} a technical foul on ${p.n} for ${kind}. ${shooter.n} ${r.made ? "knocks down the free throw" : "misses the free throw"} and {${other(side)}} gets the ball back.` });
      offS = other(side); return { sc: 24, mean: 14.5 };
    }
    // random catastrophe tied to temper: handled through ejections above only
    // turnover
    const pTov = clamp(0.118 - 0.025 * R[handler.n].handle + 0.012 * defSteal, 0.05, 0.2);
    if (!buzzer && rnd() < pTov) {
      spend(clamp(1.5 + rnd() * Math.min(t, 10), 1.5, clock));
      const roll = rnd();
      box[handler.n].tov++;
      if (roll < 0.46) {
        const st = weightedPick(defP, (p) => Math.exp(0.8 * R[p.n].steal));
        box[st.n].stl++; offS = def;
        note(box[st.n].stl >= 4 ? 6 : 3.4, { side: def, type: "steal", player: st.n, victim: handler.n, runFp: logFp(st), text: `${when()} ${st.n} strips ${handler.n} and takes it the other way! That is steal number ${box[st.n].stl} for ${st.n}.` });
      } else if (roll < 0.9) {
        const kind = pick2(["travels, taking too many steps without a dribble", "picks up a double dribble", "gets called for carrying the ball", "steps over the center line for a backcourt violation", "camps in the lane for a three second violation", "throws it out of bounds"]);
        offS = def;
        note(2.4, { side: def, type: "turnover", player: handler.n, text: `${when()} ${handler.n} ${kind}. The ball goes to {${def}}.` });
      } else {
        personalFoul(off, "charge", false, handler); // offensive foul: player foul only
        offS = def;
        note(3, { side: def, type: "turnover", player: handler.n, text: `${when()} an offensive foul on ${handler.n}, a charge into a defender who had set their feet. That is a turnover, and the foul count goes up too.` });
      }
      return { sc: 24, mean: 14.5 };
    }
    // non-shooting foul by the defense
    if (!buzzer && rnd() < 0.05) {
      spend(Math.min(clock, 1.5 + rnd() * Math.min(t, 8)));
      const f = personalFoul(def, "reach"), fouled = usagePick(offP);
      if (fouls[def] >= 5) {
        const r = freeThrows(fouled, 2, off);
        note(2.5, { side: off, type: "ft", player: fouled.n, text: `${when()} {${def}} is in the bonus, and ${f.n} fouls ${fouled.n}. ${fouled.n} makes ${r.made} of 2 from the line.` });
        return afterFTs(off, r.last);
      }
      return { sc: 14, mean: 9 };
    }
    // the shot
    spend(t);
    const shooter = usagePick(offP), three = rnd() < clamp(0.38 + 0.07 * R[shooter.n].shoot - 0.04 * R[shooter.n].inside, 0.15, 0.6);
    const defZ = (avgZ(defP, "block") + avgZ(defP, "steal")) / 2;
    const heatV = clamp(heat[shooter.n], -2, 3) * 0.012;
    const mk = three ? clamp(0.335 + 0.04 * R[shooter.n].shoot - 0.025 * defZ + heatV, 0.2, 0.48) : clamp(0.53 + 0.04 * R[shooter.n].shoot + 0.025 * R[shooter.n].inside - 0.035 * defZ + heatV, 0.3, 0.68);
    // fouled on the shot
    const pFoul = three ? 0.02 : 0.1 + 0.025 * R[shooter.n].inside;
    if (rnd() < pFoul) {
      const f = personalFoul(def, "shooting");
      const andOne = rnd() < (three ? 0.12 : 0.3);
      if (andOne) {
        box[shooter.n].fga++; box[shooter.n].fgm++; if (three) { box[shooter.n].fg3a++; box[shooter.n].fg3m++; }
        const val = three ? 3 : 2, pre = addPoints(shooter, off, val);
        const r = freeThrows(shooter, 1, off);
        heat[shooter.n] = Math.min(3, heat[shooter.n] + 1);
        note(4.6 + (pre.flip ? 2 : 0), { side: off, type: "andone", player: shooter.n, runFp: logFp(shooter), text: `${when()} ${shooter.n} scores through contact from ${f.n}! The basket counts, and the free throw ${r.made ? "goes in too" : "rims out"}, for ${val + r.made} points on the play. ${scoreLine()}` });
        milestones(shooter, off);
        offS = def; if (!r.made) return reboundPlay(off, true); return { sc: 24, mean: 14.5 };
      }
      const r = freeThrows(shooter, three ? 3 : 2, off);
      heat[shooter.n] = clamp(heat[shooter.n] + (r.made >= (three ? 2 : 1) ? 0.4 : -0.3), -2, 3);
      if (r.made === (three ? 3 : 2) && rnd() < 0.15) note(2.2, { side: off, type: "ft", player: shooter.n, text: `${when()} ${shooter.n} gets fouled by ${f.n} and calmly makes ${r.made} from the line.` });
      return afterFTs(off, r.last);
    }
    // block
    box[shooter.n].fga++; if (three) box[shooter.n].fg3a++;
    const blocker = weightedPick(defP, (p) => Math.exp(0.8 * R[p.n].block));
    if (rnd() < (three ? 0.02 : 0.062) * Math.exp(0.35 * R[blocker.n].block)) {
      box[blocker.n].blk++; heat[shooter.n] = Math.max(-2, heat[shooter.n] - 0.5);
      note(box[blocker.n].blk >= 3 ? 6 : 3.6, { side: def, type: "block", player: blocker.n, victim: shooter.n, runFp: logFp(blocker), text: `${when()} ${blocker.n} swats ${shooter.n}'s shot into the third row! That is block number ${box[blocker.n].blk} for ${blocker.n}.` });
      return reboundPlay(off, false, true);
    }
    // goaltending
    if (rnd() < 0.0045) {
      const val = three ? 3 : 2; box[shooter.n].fgm++; if (three) box[shooter.n].fg3m++;
      addPoints(shooter, off, val);
      note(3, { side: off, type: "goaltend", player: shooter.n, text: `${when()} ${blocker.n} goes up and touches the ball on its way down, and that is goaltending. The basket counts for ${shooter.n}, and it is ${val} points.` });
      offS = def; return { sc: 24, mean: 14.5 };
    }
    if (rnd() < mk) {
      const val = three ? 3 : 2;
      box[shooter.n].fgm++; if (three) box[shooter.n].fg3m++;
      const pre = addPoints(shooter, off, val);
      heat[shooter.n] = Math.min(3, heat[shooter.n] + 1);
      let ast = null;
      if (rnd() < (three ? 0.82 : 0.55)) { const others = offP.filter((p) => p.n !== shooter.n); if (others.length) { ast = weightedPick(others, (p) => Math.exp(0.9 * R[p.n].pass)); box[ast.n].ast++; } }
      const close = Math.abs(score.A - score.B) <= 3 && period >= 4 && clock <= 60;
      const dunk = !three && R[shooter.n].inside > 0.6 && rnd() < 0.35;
      let imp = three ? 3.2 : dunk ? 3 : 1.4;
      if (pre.flip) imp += 2.6; if (pre.tied) imp += 1.8;
      if (buzzer || clock < 3) imp += 3; if (close) imp += 3.5;
      if (box[shooter.n].fg3m >= 4 && three) imp += 1.5;
      if (run.s === off && run.n >= 10 && (run.n - val) < 10) imp += 3;
      const assistTxt = ast ? pick2([`, set up by ${ast.n}`, ` off a pass from ${ast.n}`, `, and ${ast.n} found them with the pass`]) : "";
      let text;
      if (three) text = pick2([`${when()} ${shooter.n} drains a three${assistTxt}! That is ${ordinal(box[shooter.n].fg3m)} three of the night for ${shooter.n}.`, `${when()} ${shooter.n} lets it fly from deep${assistTxt}, and it is good! ${ordinal(box[shooter.n].fg3m)} from beyond the arc.`, `${when()} three pointer, ${shooter.n}${assistTxt}, nothing but net!`]);
      else if (dunk) text = pick2([`${when()} ${shooter.n} throws it down with authority${assistTxt}!`, `${when()} ${shooter.n} rises up and slams it home${assistTxt}!`]);
      else text = pick2([`${when()} ${shooter.n} scores inside${assistTxt}.`, `${when()} ${shooter.n} finishes at the rim${assistTxt}.`, `${when()} ${shooter.n} hits the mid range jumper${assistTxt}.`]);
      if (pre.flip) text += ` And that gives {${off}} the lead, ${scoreLine()}`;
      else if (pre.tied) text += ` That ties it up at ${score.A}.`;
      else if (run.s === off && run.n >= 10 && (run.n - val) < 10) text += ` That is a ${run.n} point run for {${off}}, and the crowd is on its feet.`;
      else text += ` ${shooter.n} has ${box[shooter.n].pts}.`;
      if (buzzer && t > 0) text = `${when()} at the buzzer, ${shooter.n} gets a look and it falls! ${val} points${assistTxt}. ${scoreLine()}`;
      note(imp, { side: off, type: three ? "make3" : dunk ? "dunk" : "make2", player: shooter.n, assist: ast ? ast.n : null, shooterPts: box[shooter.n].pts, runFp: logFp(shooter), text });
      milestones(shooter, off);
      offS = def; return { sc: 24, mean: 14.5 };
    }
    heat[shooter.n] = Math.max(-2, heat[shooter.n] - 0.5);
    if (buzzer) return { sc: 24, mean: 14.5 };
    return reboundPlay(off, false);
  }

  function playPeriod(len, startSide) {
    clock = len; fouls.A = 0; fouls.B = 0; offS = startSide;
    const startScore = { A: score.A, B: score.B };
    let nxt = { sc: 24, mean: 14.5 }, g = 0;
    while (clock > 0.5 && g++ < 400) nxt = possession(nxt.sc, nxt.mean);
    qs.push({ A: score.A - startScore.A, B: score.B - startScore.B });
    const label = period <= 4 ? `the ${BB2_QN[period - 1]} quarter` : "overtime";
    note(0, { type: "quarter", text: `That is the end of ${label}. ${scoreLine()}` }, true);
  }

  const first = rnd() < 0.5 ? "A" : "B";
  note(0, { type: "tip", text: `Tip off! The jump ball goes up between {A} and {B}, four twelve minute quarters, and ${first === "A" ? "{A}" : "{B}"} wins the tip.` }, true);
  const starts = [first, other(first), other(first), first];
  for (period = 1; period <= 4; period++) playPeriod(720, starts[period - 1]);
  let ot = 0;
  while (score.A === score.B && ot < 6) {
    ot++; period = 4 + ot;
    note(0, { type: "overtime", text: `All square at ${score.A}, and we are going to overtime! Five more minutes.` }, true);
    playPeriod(300, rnd() < 0.5 ? "A" : "B");
  }
  if (score.A === score.B) { const s = rnd() < 0.5 ? "A" : "B"; const hero = usagePick(on(s)); box[hero.n].pts += 1; box[hero.n].ftm += 1; box[hero.n].fta += 1; score[s] += 1; }
  const winner = score.A > score.B ? "A" : "B";

  // choose the lines to keep: every mandatory line plus the most important moments
  const KEEP = 46;
  const chosen = [...cands].sort((a, b) => b.imp - a.imp).slice(0, KEEP);
  let log = [...must, ...chosen].sort((a, b) => a.order - b.order);
  log.push({ order: 99999, type: "final", side: winner, text: `Final from the arena, {${winner}} wins ${Math.max(score.A, score.B)} to ${Math.min(score.A, score.B)}${ot ? `, in ${ot > 1 ? ot + " overtimes" : "overtime"}` : ""}.` });
  log = log.map((l) => { const c = { ...l }; delete c.imp; return c; });

  roster.forEach((p) => {
    const b = box[p.n];
    b.fp = fpOf(b);
    b.fg = `${b.fgm}/${b.fga}`; b.tp = `${b.fg3m}/${b.fg3a}`; b.ft = `${b.ftm}/${b.fta}`;
    if (b.catastrophe) b.fp += b.penalty;
  });
  finishBox(box, roster);
  const sum = (team, k) => team.reduce((s, p) => s + box[p.n][k], 0);
  const pct = (m, a) => (a ? Math.round((m / a) * 100) : 0);
  const ts = (team, s) => [
    { label: "FG", value: `${sum(team, "fgm")}/${sum(team, "fga")} (${pct(sum(team, "fgm"), sum(team, "fga"))}%)` },
    { label: "3PT", value: `${sum(team, "fg3m")}/${sum(team, "fg3a")} (${pct(sum(team, "fg3m"), sum(team, "fg3a"))}%)` },
    { label: "FT", value: `${sum(team, "ftm")}/${sum(team, "fta")}` },
    { label: "Rebounds", value: sum(team, "reb") }, { label: "Turnovers", value: sum(team, "tov") }, { label: "Fouls", value: sum(team, "pf") },
    { label: "By quarter", value: qs.map((q) => q[s]).join(" ") },
  ];
  return {
    box, log, finalScore: { A: score.A, B: score.B }, gameScore: { A: score.A, B: score.B }, scoreA: fpSum(box, teamA), scoreB: fpSum(box, teamB), winnerTeam: winner,
    columns: BB2_COLUMNS, teamStats: { A: ts(teamA, "A"), B: ts(teamB, "B") },
    resultLine: `Final: ${score.A} to ${score.B}${ot ? (ot > 1 ? ` after ${ot} overtimes` : " after overtime") : ""}. ${leadChanges} lead changes, ${ties} ties`,
    scoringKey: [
      { label: "Point", pts: 1 }, { label: "Three-pointer made", pts: 1 }, { label: "Field goal made", pts: 2 }, { label: "Field goal attempted", pts: -1 },
      { label: "Free throw made", pts: 1 }, { label: "Free throw attempted", pts: -1 }, { label: "Rebound", pts: 1 }, { label: "Assist", pts: 2 },
      { label: "Steal", pts: 4 }, { label: "Block", pts: 4 }, { label: "Turnover", pts: -2 },
      { label: "Participation, everyone who plays", pts: 3 }, { label: "Catastrophe, ejection", pts: -5 },
    ],
  };
}


// ---------- Battle of the Bands: two bands, one or two songs each, alternating sets, judges and crowd decide ----------
// Scoring: scaled performance 3 to 10 per song; participation 3; missed note -1; technical failure -3; lucky memorable moment +2;
// chemistry cohesive +4 / fusion +5 / clash -3 each; judge win +5 each winning member; crowd favorite +5; catastrophe -5 to -14.
const BOB_CATASTROPHES = [
  "freezes solid mid-song and walks off the stage",
  "has an instrument fail and the amp cuts out mid-solo",
  "trips over a cable and goes down in front of the crowd",
  "fails a crowd surf and lands hard on the floor",
  "sets off unapproved smoke and the stage has to be cleared",
  "damages venue property with a stage stunt",
];
function simBattleOfTheBands(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB];
  const TM = { A: teamA, B: teamB };
  const box = newBox(roster, { role: "", genre: "", songs: 0, scaledPerf: 0, judgeScore: 0, crowdCheer: 0, missedNotes: 0, gearFailures: 0, luckyMoments: 0, chemistry: "" });
  const log = [];
  const songs = 2 + Math.floor(rnd() * 2);
  const roleOf = {}, genreOf = {};
  const judge = { A: 0, B: 0 }, cheer = { A: 0, B: 0 }, chem = { A: "Neutral blend", B: "Neutral blend" };
  const cheerBy = {};
  const LABEL = (k) => BAND_ROLES.find((r) => r.key === k).label;
  const roles = { A: assignBandRoles(teamA), B: assignBandRoles(teamB) };
  ["A", "B"].forEach((s) => Object.entries(roles[s]).forEach(([k, p]) => {
    roleOf[p.n] = LABEL(k); genreOf[p.n] = musicalGenreOf(p);
    box[p.n].role = roleOf[p.n]; box[p.n].genre = genreOf[p.n];
    cheerBy[p.n] = 0;
  }));
  roster.forEach((p) => { box[p.n].songs = songs; });
  const deduct = { A: 0, B: 0 };
  log.push({ side: "A", type: "opening", text: `Battle of the Bands: {A} and {B} take the stage, each band playing ${songs} songs, with the sets alternating head to head.` });

  for (let i = 1; i <= songs; i++) {
    ["A", "B"].forEach((side) => {
      const band = TM[side];
      const minutes = 2 + Math.floor(rnd() * 3);
      log.push({ side, type: "song start", text: `Song ${i} of ${songs}: {${side}} takes the stage for a ${minutes} minute number.` });
      band.forEach((p) => {
        const b = box[p.n];
        const role = roleOf[p.n], genre = genreOf[p.n];
        const t = finalPerformance(p, weights);
        const stage = (p.ch * 0.6 + p.lk * 0.4) / 4 + (rnd() - 0.5) * 2;
        const crowd = clamp(stage * 0.5 + (rnd() - 0.5) * 2, 0, 10);
        let perf = clamp(3 + Math.max(0, t - 4) * 0.6 + Math.max(0, stage - 4) * 0.2, 3, 10);
        perf = r1(perf);
        b.scaledPerf = r1(b.scaledPerf + perf); b.fp += perf;
        judge[side] += perf;
        cheer[side] += crowd * 0.3;
        cheerBy[p.n] += crowd * 0.3;
        if (rnd() < catastropheChance(p, 1) * 0.8 && !b.catastrophe) {
          const pen = Math.round(5 + rnd() * 9);
          const c = markCatastrophe(box, p, BOB_CATASTROPHES[Math.floor(rnd() * BOB_CATASTROPHES.length)], -pen);
          if (c) {
            judge[side] -= pen; deduct[side] += pen; cheer[side] -= 4; cheerBy[p.n] -= 4;
            log.push({ side, player: p.n, role, genre, type: "catastrophe", text: `${p.n} on ${role}: ${c.text}, a catastrophe worth ${c.penalty}.` });
            return;
          }
        }
        const feel = perf >= 8 ? "brings the house down" : perf >= 6 ? "holds the crowd with a clean, confident part" : "gets through the part without much fire";
        log.push({ side, player: p.n, role, genre, type: "scaled performance", text: `${p.n} on ${role} ${feel} in song ${i}, scoring ${perf} out of 10 for the song.` });
        if (t < 5 && rnd() < 0.5 || rnd() < 0.08) {
          b.fp -= 1; b.missedNotes++; judge[side] -= 1; deduct[side] += 1;
          log.push({ side, player: p.n, role, genre, type: "missed note", text: `${p.n} on ${role} clams a note in song ${i}, off timing for -1.` });
        }
        if (rnd() < 0.05) {
          b.fp -= 3; b.gearFailures++; judge[side] -= 3; deduct[side] += 3; cheer[side] -= 1;
          log.push({ side, player: p.n, role, genre, type: "technical failure", text: `${p.n} on ${role} suffers a gear failure in song ${i}, a technical failure worth -3.` });
        }
        if (rnd() < 0.05 + Math.max(0, p.lk - 10) * 0.012) {
          b.fp += 2; b.luckyMoments++; cheer[side] += 2; cheerBy[p.n] += 2;
          log.push({ side, player: p.n, role, genre, type: "lucky memorable moment", text: `${p.n} on ${role} turns a slip into an unforgettable moment, a lucky memorable moment worth +2.` });
        }
      });
    });
  }

  // Band chemistry, decided once per band from the genres on stage.
  ["A", "B"].forEach((side) => {
    const band = TM[side];
    const genres = band.map((p) => genreOf[p.n]);
    const unique = new Set(genres).size;
    const avgLuck = band.reduce((s, p) => s + p.lk, 0) / band.length;
    let label = "Neutral blend", pts = 0, text = "";
    if (unique <= 2) { label = "Cohesive"; pts = 4; text = `Band chemistry: a tight, cohesive ${genres[0]} sound, a chemistry bonus of +4 each.`; }
    else if (unique >= 4 && avgLuck > 12 && rnd() < 0.5) { label = "Fusion"; pts = 5; text = "Band chemistry: wildly different styles fuse into something original, a chemistry bonus of +5 each."; }
    else if (unique >= 4) { label = "Clash"; pts = -3; text = "Band chemistry: clashing styles leave the set feeling disjointed, a chemistry penalty of -3 each."; }
    chem[side] = label;
    if (pts) band.forEach((p) => { box[p.n].fp += pts; box[p.n].chemistry = label; });
    log.push({ side, type: "chemistry", text: text || "Band chemistry: a neutral blend, no bonus or penalty." });
  });

  // Hybrid vote: judges make up 80 percent and the crowd cheer 20 percent. A tie goes to the crowd.
  const jA = judge.A, jB = judge.B, cA = cheer.A, cB = cheer.B;
  const hybrid = 0.8 * (jA / Math.max(0.01, jA + jB)) + 0.2 * (cA / Math.max(0.01, cA + cB));
  const winner = hybrid > 0.5 ? "A" : hybrid < 0.5 ? "B" : cA >= cB ? "A" : "B";
  roster.forEach((p) => { box[p.n].judgeScore = r1(judge[TM.A.includes(p) ? "A" : "B"]); box[p.n].crowdCheer = r1(cheerBy[p.n]); });
  TM[winner].forEach((p) => { box[p.n].fp += 5; });
  log.push({ side: winner, type: "judge win", text: `The judges and crowd vote: {A} scores ${r1(jA)} with the judges and ${r1(cA)} with the crowd, {B} scores ${r1(jB)} and ${r1(cB)}. {${winner}} wins the hybrid vote, a judge win worth +5 each.` });

  // Crowd favorite: the single performer the crowd cheered for most across both bands.
  const favorite = roster.reduce((best, p) => (cheerBy[p.n] > cheerBy[best.n] ? p : best), roster[0]);
  box[favorite.n].fp += 5;
  log.push({ side: sideOfFn(teamA)(favorite), player: favorite.n, role: roleOf[favorite.n], type: "crowd favorite", text: `${favorite.n} on ${roleOf[favorite.n]} is voted crowd favorite of the night, worth +5.` });

  finishBox(box, roster);
  // Every competitor who played earns exactly 3 participation, catastrophe or not.
  roster.forEach((p) => {
    const b = box[p.n];
    if (!b) return;
    b.fp = r1(b.fp - (b.participation || 0) + 3); b.participation = 3;
    b.scaledPerf = r1(b.scaledPerf);
  });
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  return {
    box, log, winnerTeam: winner, scoreA: fa, scoreB: fb,
    columns: [
      { k: "role", label: "Role", tip: "Band role" }, { k: "genre", label: "Genre", tip: "Musical style" },
      { k: "scaledPerf", label: "Perf.", tip: "Scaled performance, 3 to 10 per song" }, { k: "crowdCheer", label: "Cheer", tip: "Crowd cheer for this performer" }, { k: "judgeScore", label: "Judge", tip: "Judges' score for the band" }, { k: "missedNotes", label: "Missed", tip: "Missed notes, -1 each" },
      { k: "gearFailures", label: "Gear", tip: "Technical failures, -3 each" }, { k: "luckyMoments", label: "Lucky", tip: "Lucky memorable moments, +2 each" },
      { k: "participation", label: "Part.", tip: "Participation, 3 per competitor" },
    ],
    teamStats: {
      A: [{ label: "Judges' score", value: r1(jA) }, { label: "Crowd cheer", value: r1(cA) }, { label: "Chemistry", value: chem.A }],
      B: [{ label: "Judges' score", value: r1(jB) }, { label: "Crowd cheer", value: r1(cB) }, { label: "Chemistry", value: chem.B }],
    },
    resultLine: `Judges ${r1(jA)} to ${r1(jB)}, crowd ${r1(cA)} to ${r1(cB)}. ${winner === "A" ? "Team A" : "Team B"} wins the hybrid vote.`,
    scoringKey: [
      { label: "Scaled performance", pts: "3 to 10 per song" }, { label: "Participation", pts: 3 }, { label: "Missed note", pts: -1 },
      { label: "Technical failure", pts: -3 }, { label: "Lucky memorable moment", pts: 2 }, { label: "Chemistry", pts: "+4 / +5 / -3" },
      { label: "Judge win", pts: 5 }, { label: "Crowd favorite", pts: 5 }, { label: "Catastrophe", pts: "-5 to -14" },
    ],
  };
}


// ---------- Battle Royale: two squads of 11 in a shrinking circular island, six 5 minute rounds, down to a 10 foot circle ----------
// Scoring: eliminate an enemy +5; assist +2; round survived +1; squad victory +8 each survivor; friendly fire -1 per hit on a teammate;
// friendly elimination -3 extra; participation +1 each; catastrophe -5 (falls off the edge untouched, trap, gear failure).
const BR_START_FT = 400, BR_END_FT = 10, BR_ROUNDS = 6;
const BR_CIRCLE = Array.from({ length: BR_ROUNDS + 1 }, (_, r) => r === 0 ? BR_START_FT : Math.round(BR_START_FT * Math.pow(BR_END_FT / BR_START_FT, r / BR_ROUNDS) * 10) / 10);
const BR_CATASTROPHES = [
  "falls off the edge of the island, untouched",
  "steps into a trap and is hauled out of the fight",
  "suffers a gear failure and has to tap out",
];
function simBattleRoyale(teamA, teamB, duration) {
  // Two squads of 11 on a 5 by 5 grid island. Each round more grid zones shut. Anyone in a shut zone, or who steps into one, is out.
  // Health starts at 50 plus a Constitution modifier. Up to three abilities (defense, evasion, healing) per fighter; a healing
  // revive can bring a downed fighter back once. Scoring is in the rulebook; cards and gold are narrative only.
  const A = teamA.slice(0, 11), B = teamB.slice(0, 11);
  const roster = [...A, ...B];
  const sideOf = sideOfFn(A);
  const box = newBox(roster, { hits: 0, elims: 0, assists: 0, loot: 0, gold: 0, friendly: 0, friendlyElims: 0, zoneDeaths: 0, abilities: 0, revived: 0, placement: 0, catastrophe: "", penalty: 0, finals: 0, squad: 0, survivor: 0, participation: 3 });
  const log = [];
  const say = (round, side, player, type, text) => log.push({ side, round, player, type, text, raw: "pbp" });
  const GRID = 5, ROUNDS = 6;
  const alive = new Set(roster);
  const outOrder = [];
  const hp = {}, abil = {}, revived = {}, pos = {}, awareness = {};
  const finalPts = {};
  roster.forEach((p) => {
    hp[p.n] = 50 + Math.round(((p.co || 10) - 10) * 0.5);
    abil[p.n] = 0; revived[p.n] = false; finalPts[p.n] = 0;
    pos[p.n] = [Math.floor(rnd() * GRID), Math.floor(rnd() * GRID)];
    awareness[p.n] = clamp(0.3 + ((p.wi || 10) + (p.it || 10) - 20) * 0.02, 0.1, 0.9);
  });
  const key = (c) => c[0] + "," + c[1];
  const closed = new Set();
  const cells = [];
  for (let x = 0; x < GRID; x++) for (let y = 0; y < GRID; y++) cells.push([x, y]);
  const order = cells.map((c) => [rnd(), c]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const sideAlive = (side) => roster.filter((p) => alive.has(p) && sideOf(p) === side);
  const milestones = { five: false, three: false };
  const checkMilestones = (round) => {
    const n = alive.size;
    if (!milestones.five && n <= 5 && n > 0) {
      milestones.five = true;
      alive.forEach((p) => { finalPts[p.n] += 3; box[p.n].finals += 3; });
      say(round, "A", null, "final five", `Only ${n} fighters remain. Each one still in the ring banks 3 points!`);
    }
    if (!milestones.three && n <= 3 && n > 0) {
      milestones.three = true;
      alive.forEach((p) => { finalPts[p.n] += 5; box[p.n].finals += 5; });
      say(round, "A", null, "final three", `Only ${n} fighters remain. Each one still in the ring banks 5 points!`);
    }
  };
  const eliminate = (p, round, killer, reason) => {
    alive.delete(p); outOrder.push(p);
    if (reason === "zone") {
      const pen = Math.round(5 + rnd() * 9);
      box[p.n].catastrophe = "is caught by a grid zone that shuts over them"; box[p.n].penalty -= pen; box[p.n].zoneDeaths++;
      say(round, sideOf(p), p.n, "catastrophe", `${p.n} is caught as a grid zone shuts over them and is out of the battle. A catastrophe worth -${pen}, and nobody gets credit.`);
    }
    checkMilestones(round);
  };

  say(0, "A", null, "opening", `Battle Royale: squad {A} and squad {B} enter a 5 by 5 island of grid zones. Last squad standing wins.`);
  let round = 0;
  for (round = 1; round <= ROUNDS; round++) {
    // zones shut: more of the island goes off limits each round
    // zones are announced first: the zones about to shut are picked now, and fighters inside them have to move out
    const want = Math.min(GRID * GRID - 1, round * 2);
    const pending = [];
    for (const c of order) { if (closed.size + pending.length >= want) break; if (!closed.has(key(c)) && !pending.some((q) => key(q) === key(c))) pending.push(c); }
    const pendKeys = new Set(pending.map(key));
    // movement: each fighter steps to an open neighbouring zone, away from the zones about to shut
    roster.filter((p) => alive.has(p)).sort(() => rnd() - 0.5).forEach((p) => {
      const [x, y] = pos[p.n];
      const all = [[x, y], [x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter((c) => c[0] >= 0 && c[1] >= 0 && c[0] < GRID && c[1] < GRID);
      const safe = all.filter((c) => !closed.has(key(c)) && !pendKeys.has(key(c)));
      const careless = rnd() < 0.1 * (1 - awareness[p.n]) + 0.02;
      const c = careless ? all[Math.floor(rnd() * all.length)] : (safe.length ? safe[Math.floor(rnd() * safe.length)] : (all.find((q) => !closed.has(key(q))) || [x, y]));
      if (closed.has(key(c))) {
        // a careless step into a shut zone is fatal unless the fighter jumps back out in time
        if (rnd() < awareness[p.n] * 0.5) return;
        eliminate(p, round, null, "zone");
        return;
      }
      pos[p.n] = c;
    });
    // the zones shut: anyone still standing in one is out
    pending.forEach((c) => closed.add(key(c)));
    say(round, "A", null, "zone", `Round ${round}: ${pending.length} grid zones shut down. ${GRID * GRID - closed.size} zones are still open.`);
    roster.filter((p) => alive.has(p) && closed.has(key(pos[p.n]))).forEach((p) => { if (rnd() > awareness[p.n] * 0.3) eliminate(p, round, null, "zone"); });
    // loot caches: two per round, taken by a fighter weighted toward luck
    for (let k = 0; k < 2; k++) {
      const pool = roster.filter((p) => alive.has(p));
      if (!pool.length) break;
      const weights = pool.map((p) => 1 + (p.lk || 10) / 10);
      const tot = weights.reduce((s, x) => s + x, 0);
      let r = rnd() * tot, taker = pool[0];
      for (let i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { taker = pool[i]; break; } }
      const k4 = Math.floor(rnd() * 4);
      const kinds = ["a weapon cache with a blade and two arrows", "a supply drop with armor and equipment", "a gold stash", "a field kit with flint, a map and a flashlight"];
      box[taker.n].loot++;
      if (k4 === 2) {
        const gold = 20 + Math.floor(rnd() * 61);
        box[taker.n].gold += gold;
        say(round, sideOf(taker), taker.n, "loot", `${taker.n} finds a gold stash worth ${gold} gold. Loot worth 2 points, and the gold adds ${r1(gold * 0.1)} points.`);
      } else say(round, sideOf(taker), taker.n, "loot", `${taker.n} finds ${kinds[k4]}. Loot worth 2 points.`);
    }
    // fights: about half the living fighters start an encounter; most target the other squad
    const starters = roster.filter((p) => alive.has(p)).sort(() => rnd() - 0.5);
    for (const a of starters) {
      if (!alive.has(a) || rnd() < 0.2) continue;
      const others = roster.filter((p) => alive.has(p) && p !== a);
      if (!others.length) break;
      const foes = others.filter((p) => sideOf(p) !== sideOf(a));
      const mates = others.filter((p) => sideOf(p) === sideOf(a));
      const pool = (mates.length && (!foes.length || rnd() < 0.1)) ? mates : foes.length ? foes : mates;
      if (!pool.length) continue;
      const t = pool[Math.floor(rnd() * pool.length)];
      const friendly = sideOf(t) === sideOf(a);
      let defended = false, helpers = [];
      const exch = 2 + Math.floor(rnd() * 3);
      for (let k = 0; k < exch && alive.has(t) && alive.has(a); k++) {
        if (hp[t.n] <= 20 && abil[t.n] < 3 && !defended && rnd() < 0.5) {
          abil[t.n]++; box[t.n].abilities++;
          if (rnd() < 0.5) { hp[t.n] += 15; say(round, sideOf(t), t.n, "healing", `${t.n} pops a healing ability and recovers 15 health.`); }
          else { defended = true; say(round, sideOf(t), t.n, "defense", `${t.n} raises a shield and takes less damage this round.`); }
        }
        const hitChance = clamp(0.55 + ((a.dx || 10) - (t.dx || 10)) * 0.02, 0.2, 0.9);
        if (rnd() < hitChance) {
          let dmg = Math.round(6 + (a.st || 10) * 0.4 + rnd() * 5);
          if (defended) dmg = Math.round(dmg * 0.7);
          hp[t.n] -= dmg;
          if (friendly) {
            box[a.n].friendly++;
            say(round, sideOf(a), a.n, "friendly fire", `${a.n} hits a teammate, ${t.n}, for ${dmg} damage. Friendly fire costs 2 points.`);
          } else {
            box[a.n].hits++;
            say(round, sideOf(a), a.n, "damaging hit", `${a.n} lands a hit on ${t.n} for ${dmg} damage. A damaging hit, 1 point.`);
            if (!helpers.includes(a)) helpers.push(a);
          }
        } else {
          say(round, sideOf(t), t.n, "evade", `${t.n} slips the swing from ${a.n}.`);
        }
      }
      if (hp[t.n] <= 0 && alive.has(t)) {
        if (!revived[t.n] && abil[t.n] < 3 && rnd() < 0.25) {
          revived[t.n] = true; abil[t.n]++; hp[t.n] = 10; box[t.n].revived++; box[t.n].abilities++;
          say(round, sideOf(t), t.n, "revive", `${t.n} is down, then revives on a healing ability with 10 health. A one-time revive.`);
          continue;
        }
        if (friendly) {
          box[a.n].friendlyElims++;
          say(round, sideOf(a), a.n, "friendly elimination", `${a.n} throws out a teammate, ${t.n}. Friendly elimination costs 4 points, and no elimination credit.`);
        } else {
          box[a.n].elims++;
          say(round, sideOf(a), a.n, "elimination", `${a.n} eliminates ${t.n}! Five points for ${a.n}.`);
          const mates = roster.filter((p) => alive.has(p) && sideOf(p) === sideOf(a) && p !== a);
          if (mates.length && rnd() < 0.3) {
            const h = mates[Math.floor(rnd() * mates.length)];
            box[h.n].assists++;
            say(round, sideOf(h), h.n, "assist", `${h.n} helps ${a.n} finish ${t.n} off. Assist, 2 points.`);
          }
        }
        eliminate(t, round, a, "fight");
      }
    }
    if (!sideAlive("A").length || !sideAlive("B").length) break;
  }

  // end of the battle: last squad standing, or the squad with more fighters (then more health) after six rounds
  const survA = sideAlive("A"), survB = sideAlive("B");
  const hpA = survA.reduce((s, p) => s + hp[p.n], 0), hpB = survB.reduce((s, p) => s + hp[p.n], 0);
  const winnerTeam = survA.length !== survB.length ? (survA.length > survB.length ? "A" : "B") : (hpA >= hpB ? "A" : "B");
  const survivors = [...alive];
  const survivorSides = new Set(survivors.map((p) => sideOf(p)));
  const sameSquad = survivors.length > 0 && survivorSides.size === 1;
  if (sameSquad) survivors.forEach((p) => { box[p.n].survivor = 10; });
  survivors.forEach((p) => { box[p.n].placement = 1; });
  if (survivors.length) say(round, sideOf(survivors[0]), survivors[0].n, "survivor", !sameSquad ? "Fighters from both squads are still standing when time runs out, so no survivor bonus is paid." : survivors.length === 1 ? `${survivors[0].n} is the last one standing. Survivor bonus of 10 points.` : `${survivors.map((p) => p.n).join(" and ")} are still standing when time runs out, all on one squad. Survivor bonus of 10 points each.`);
  roster.forEach((p) => { if (sideOf(p) === winnerTeam) box[p.n].squad = 10; });
  say(round, winnerTeam, null, "squad victory", `Squad victory for {${winnerTeam}}: ${winnerTeam === "A" ? survA.length : survB.length} fighters still standing against ${winnerTeam === "A" ? survB.length : survA.length}. Each member of the winning squad banks 10 points.`);
  // placements for the eliminated, latest out is highest
  outOrder.forEach((p, i) => { if (!box[p.n].placement) box[p.n].placement = roster.length - i; });
  roster.forEach((p) => {
    const b = box[p.n];
    b.fp = r1(b.hits * 1 + b.elims * 5 + b.assists * 2 + b.loot * 2 + b.gold * 0.1 + b.finals + b.survivor + b.squad - b.friendly * 2 - b.friendlyElims * 4 + b.penalty + b.participation);
    b.participation = 3;
  });
  finishBox(box, roster);
  return {
    box, log, winnerTeam, scoreA: fpSum(box, A), scoreB: fpSum(box, B),
    columns: [
      { k: "hits", label: "Hits", tip: "Damaging hits, +1 each" }, { k: "elims", label: "Elims", tip: "Eliminations, +5 each" },
      { k: "assists", label: "Assists", tip: "Assists, +2 each" }, { k: "loot", label: "Loot", tip: "Loot caches and supply drops, +2 each" }, { k: "gold", label: "Gold", tip: "Gold collected, 0.1 point each" },
      { k: "friendly", label: "Friendly fire", tip: "Hits on teammates, -2 each" }, { k: "friendlyElims", label: "Team out", tip: "Teammates eliminated, -4 each" },
      { k: "zoneDeaths", label: "Zone", tip: "Caught in a shut zone, catastrophe" }, { k: "placement", label: "Place", tip: "Finish position" },
    ],
    teamStats: {
      A: [{ label: "Still standing", value: survA.length }, { label: "Squad victory", value: winnerTeam === "A" ? "yes" : "no" }],
      B: [{ label: "Still standing", value: survB.length }, { label: "Squad victory", value: winnerTeam === "B" ? "yes" : "no" }],
    },
    resultLine: `Still standing: ${survA.length} to ${survB.length}. Squad victory for ${winnerTeam === "A" ? "Team A" : "Team B"}.`,
    scoringKey: [
      { label: "Damaging hit", pts: 1 }, { label: "Elimination", pts: 5 }, { label: "Assist", pts: 2 }, { label: "Loot or supply drop", pts: 2 }, { label: "Gold collected (per gold)", pts: 0.1 },
      { label: "Final 5 (each still in)", pts: 3 }, { label: "Final 3 (each still in)", pts: 5 }, { label: "Survivor bonus (all survivors on one squad)", pts: 10 },
      { label: "Squad victory (each member)", pts: 10 }, { label: "Friendly fire", pts: -2 }, { label: "Friendly elimination", pts: -4 },
      { label: "Participation", pts: 3 }, { label: "Catastrophe (shut zone)", pts: "-5 to -14" },
    ],
  };
}


// ---- rules revision 14: confirmed scoring for Battle Bots, American Gladiators, Haunted House, Corn Hole, Alliance Island, Capture the Flag, Football, Prison Break ----
(function () {
  const ev = (n) => { const e = EVENTS_DB.find((x) => x.name === n); if (!e) throw new Error("missing " + n); return e; };
  const setAct = (e, label, p) => { let hit = 0; e.actions = (e.actions || []).map((a) => { if (a.l.startsWith(label)) { hit++; return { ...a, p }; } return a; }); if (!hit) throw new Error(e.name + " no action " + label); };
  Object.assign(ev("Battle Bots"), { fixed: { participation: 2, catastrophe: 3 } });
  setAct(ev("Battle Bots"), "Knockout of an opponent", 10);
  Object.assign(ev("American Gladiators"), { fixed: { catastrophe: 5 } });
  setAct(ev("Haunted House Gauntlet"), "Scare resisted", 0);
  Object.assign(ev("Capture the Flag"), { fixed: { participation: 2 } });
  Object.assign(ev("Football"), { fixed: { participation: 3, catastrophe: 5 } });
  setAct(ev("Prison Break"), "Escape prison", 10);
  setAct(ev("Prison Break"), "Alarm sounded", 0);
})();


// ---- rules revision 15: Baseball, nine innings, starter, middle reliever and closer, batting and pitching points ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Baseball"); if (!e) throw new Error("missing Baseball");
  Object.assign(e, { archetype: "baseball_custom", competitors: 11, fixed: { participation: 2 },
    description: "Baseball is a bat-and-ball sport between two teams of eleven players. Each team fields nine starters at a time, a pitcher, catcher, four infielders and three outfielders, and the other two are a middle reliever and a closer. Nine innings, and no ties: extra innings until one team leads at the end of a full inning. Starters pitch until they tire, the reliever covers the middle innings, and the closer finishes the game.",
    actions: [{ l: "Single", p: 1, h: null }, { l: "Double", p: 2, h: null }, { l: "Triple", p: 3, h: null }, { l: "Home run", p: 4, h: null }, { l: "Run scored", p: 1, h: null }, { l: "Run batted in", p: 1, h: null }, { l: "Walk", p: 1, h: null }, { l: "Stolen base", p: 2, h: null }, { l: "Strikeout (batter)", p: -1, h: null }, { l: "Inning pitched, per out", p: 1, h: null }, { l: "Strikeout (pitcher)", p: 1, h: null }, { l: "Win", p: 5, h: null }, { l: "Save", p: 5, h: null }, { l: "Earned run allowed", p: -2, h: null }, { l: "Hit allowed", p: -1, h: null }, { l: "Walk issued", p: -1, h: null }, { l: "Loss", p: -5, h: null }, { l: "Error", p: -1, h: null }, { l: "Catastrophe", p: -1, h: null }] });
})();

// ---- rules revision 16: Towering Inferno, individual scoring for fantasy, team points decide the winner ----
(function () {
  const e = EVENTS_DB.find((x) => x.name === "Towering Inferno"); if (!e) throw new Error("missing Towering Inferno");
  Object.assign(e, { archetype: "inferno_custom", competitors: 7, fixed: { participation: 0 },
    actions: [{ l: "Firefighter enters building", p: 2, h: null }, { l: "Civilian rescued", p: 2, h: null }, { l: "Difficult civilian rescued", p: 1, h: null }, { l: "Rescued from a burning floor", p: 1, h: null }, { l: "Floor cleared", p: 1, h: null }, { l: "Objective completed", p: 2, h: null }, { l: "Objective assist", p: 1, h: null }, { l: "Teammate rescued", p: 3, h: null }, { l: "Escapes the building", p: 2, h: null }, { l: "Incapacitated and rescued", p: -2, h: null }, { l: "Casualty", p: -8, h: null }, { l: "Abandons a civilian", p: -3, h: null }, { l: "Preventable failure causing a death", p: -5, h: null }] });
})();

// ---- rules revision 17 (Commissioner, Nov 29 2026): point fixes so every event pays what its scoring sheet says ----
(function () {
  const ev = (n) => { const e = EVENTS_DB.find((x) => x.name === n); if (!e) throw new Error("missing " + n); return e; };
  ["Corn Hole", "Alliance Island", "Global Guts", "Haunted House Gauntlet"].forEach((n) => Object.assign(ev(n), { fixed: { participation: 3, catastrophe: 3 } }));
  ev("Alliance Island").actions = [{ l: "Challenge contribution", p: 2, h: null }, { l: "Challenge star", p: 3, h: null }, { l: "Supply challenge win", p: 3, h: null }, { l: "Fresh alliance", p: 2, h: null }, { l: "Hidden idol find", p: 4, h: null }, { l: "Hidden idol save", p: 6, h: null }, { l: "Tribal survival", p: 3, h: null }, { l: "Steered elimination", p: 4, h: null }, { l: "Round survived", p: 1, h: null }, { l: "Merge spot", p: 5, h: null }, { l: "Solo immunity win", p: 10, h: null }, { l: "Earns a jury seat", p: 3, h: null }, { l: "Final two finish", p: 8, h: null }, { l: "Jury vote received", p: 3, h: null }, { l: "Sole Survivor crown", p: 15, h: null }];
})();

// ---- rules revision 8: Global Guts pools match the full event lists (reappearing events added) ----
const GUTS_EXTRA = {
  1: [
    { n: "Basic Training", d: "Shows up as a tougher mid-episode endurance test", w: { st: 1.0, co: 1.0, dx: 0.5 } },
    { n: "Track Bike", d: "Can reappear with added obstacles or tighter turns", w: { dx: 1.0, co: 0.7, st: 0.4 } },
    { n: "Cargo Net Climb", d: "Can reappear with added height or a fatigue factor", w: { st: 1.2, dx: 0.5, co: 0.4 } },
    { n: "Log Jam", d: "Returns in more unstable or timed formats", w: { dx: 1.1, co: 0.4 } },
  ],
  2: [
    { n: "End Zone Run", d: "More competitive here when pressure is higher and strategy matters", w: { st: 0.9, dx: 1.0 } },
    { n: "Slalom Run", d: "A more technical agility challenge under fatigue", w: { dx: 1.3, co: 0.4 } },
    { n: "Roller Race", d: "Tougher versions where balance becomes more punishing", w: { dx: 1.0, co: 0.8 } },
    { n: "Slip Track", d: "Harder versions with more slipping and less control", w: { dx: 1.2, lk: 0.5 } },
  ],
};
const GUTS_POOLS = GUTS_POOLS_OLD.map((pool, i) => pool.concat(GUTS_EXTRA[i] || []));


// ---------- Legends of the Hidden Temple: 11 per team across six temple events, then the Hidden Temple Run decides it ----------
// Points (proposed, for review): win a sub-event +5 each winner; Pendant of Life earned +3; Pendant used to go free +3;
// puzzle solved +2; room entered +1; artifact recovered +10; time remaining +1 per full 10 seconds; catastrophe -5; participation +1.
const LHT = { win: 5, pendantEarned: 3, pendantUsed: 3, puzzle: 2, room: 1, artifact: 10, timePer10: 1, catastrophe: -5, limit: 180, rooms: 7, puzzleRooms: [2, 4, 6], pendantRooms: [3, 5] };
const LHT_LABEL = { run: "Hidden Temple Run", steps: "Steps of Knowledge", moat: "Crossing the Moat", tg1: "Temple Games Event One", tg2: "Temple Games Event Two", tg3: "Temple Games Event Three" };
function simLegendHiddenTemple(teamA, teamB, duration) {
  const roster = [...teamA, ...teamB];
  const TM = { A: teamA, B: teamB };
  const sideOf = sideOfFn(teamA);
  const box = newBox(roster, { event: "", result: "", pendants: 0, puzzles: 0, rooms: 0, artifact: 0, timeBonus: 0, eventsWon: 0 });
  const log = [];
  const wins = { A: 0, B: 0 };
  const artT = { A: null, B: null };
  const roomsBy = { A: 0, B: 0 };
  const bump = (p, v) => { box[p.n].fp += v; };
  const cat = (p, side, label) => {
    if (rnd() < catastropheChance(p, 1) * 2) {
      const c = markCatastrophe(box, p, label, LHT.catastrophe);
      if (c) { log.push({ side, player: p.n, type: "catastrophe", text: `${p.n} ${c.text}, a catastrophe, -5.` }); return true; }
    }
    return false;
  };

  // Slots: each team sends the same number of players to each event, chosen by fit.
  const assign = (team) => {
    const pool = [...team]; const out = {};
    const spec = [
      ["run", 3, (p) => p.dx * 0.4 + p.lk * 0.2 + p.co * 0.2 + p.wi * 0.2],
      ["steps", 2, (p) => p.wi * 0.4 + p.it * 0.4 + p.ch * 0.2],
      ["moat", 2, (p) => p.dx * 0.5 + p.co * 0.5],
      ["tg3", 2, (p) => p.ch * 0.4 + p.lk * 0.3 + p.dx * 0.3],
      ["tg1", 1, (p) => p.st * 0.5 + p.dx * 0.5],
      ["tg2", 1, (p) => p.it * 0.5 + p.co * 0.5],
    ];
    spec.forEach(([k, n, f]) => { pool.sort((a, b) => f(b) - f(a)); out[k] = pool.splice(0, n); });
    return out;
  };
  const slots = { A: assign(teamA), B: assign(teamB) };
  ["A", "B"].forEach((s) => Object.entries(slots[s]).forEach(([k, ps]) => ps.forEach((p) => { box[p.n].event = LHT_LABEL[k]; })));
  const winEvent = (key, side, label) => {
    wins[side]++;
    slots[side][key].forEach((p) => { bump(p, LHT.win); box[p.n].eventsWon++; });
    log.push({ side, type: "event win", text: `${label} goes to {${side}}, a win worth +5 each for ${slots[side][key].length === 1 ? "the competitor" : "each competitor"} on it.` });
  };
  const loseNote = () => {};

  // 1. Crossing the Moat (two per side): combined crossing time, lower wins.
  const moatTime = { A: 0, B: 0 };
  ["A", "B"].forEach((s) => slots[s].moat.forEach((p) => {
    if (cat(p, s, "is swept into the moat and has to be pulled out")) { moatTime[s] += 999; return; }
    moatTime[s] += clamp(40 - p.dx * 0.8 - p.co * 0.6 + rnd() * 6, 18, 70);
  }));
  log.push({ side: "A", type: "moat", text: `Crossing the Moat: {A} totals ${r1(moatTime.A)} seconds and {B} totals ${r1(moatTime.B)} seconds.` });
  winEvent("moat", moatTime.A <= moatTime.B ? "A" : "B", "Crossing the Moat");

  // 2. Steps of Knowledge (two per side): six steps, each a puzzle. More solved wins.
  const solved = { A: 0, B: 0 };
  ["A", "B"].forEach((s) => {
    const climbers = slots[s].steps;
    for (let i = 0; i < 6; i++) {
      const p = climbers[i % climbers.length];
      const ok = rnd() < clamp(0.4 + (p.wi + p.it - 26) * 0.02, 0.15, 0.9);
      if (ok) { solved[s]++; bump(p, LHT.puzzle); box[p.n].puzzles++; log.push({ side: s, player: p.n, type: "puzzle", text: `${p.n} solves step ${i + 1} of the Steps of Knowledge, a puzzle solved worth +2.` }); }
    }
  });
  log.push({ side: "A", type: "steps", text: `Steps of Knowledge: {A} solves ${solved.A} steps and {B} solves ${solved.B}.` });
  winEvent("steps", solved.A === solved.B ? (rnd() < 0.5 ? "A" : "B") : solved.A > solved.B ? "A" : "B", "The Steps of Knowledge");

  // 3-5. Temple Games.
  const sc = (p, w) => Object.entries(w).reduce((t, [k, m]) => t + (p[k] || 0) * m, 0) + luckShift(p.lk) * 6 + rnd() * 6;
  const tgOne = { A: slots.A.tg1.map((p) => sc(p, { st: 0.5, dx: 0.5 })).reduce((a, b) => a + b, 0), B: slots.B.tg1.map((p) => sc(p, { st: 0.5, dx: 0.5 })).reduce((a, b) => a + b, 0) };
  winEvent("tg1", tgOne.A >= tgOne.B ? "A" : "B", "Temple Games Event One");
  const tgTwo = { A: sc(slots.A.tg2[0], { it: 0.5, co: 0.5 }), B: sc(slots.B.tg2[0], { it: 0.5, co: 0.5 }) };
  winEvent("tg2", tgTwo.A >= tgTwo.B ? "A" : "B", "Temple Games Event Two");
  const tgThree = { A: slots.A.tg3.reduce((t, p) => t + sc(p, { ch: 0.4, lk: 0.3, dx: 0.3 }), 0), B: slots.B.tg3.reduce((t, p) => t + sc(p, { ch: 0.4, lk: 0.3, dx: 0.3 }), 0) };
  winEvent("tg3", tgThree.A >= tgThree.B ? "A" : "B", "Temple Games Event Three");

  // 6. The Hidden Temple Run: three per side, one after another, three minutes on the clock, seven rooms to the artifact.
  const runSide = (s) => {
    const team = slots[s].run;
    const st = { elapsed: 0, entered: new Set(), solved: new Set(), pendantsLeft: new Set(LHT.pendantRooms), removed: 0, artifactAt: null, expired: false };
    let lastRunner = null;
    for (let ri = 0; ri < team.length && st.artifactAt === null && !st.expired; ri++) {
      const p = team[ri];
      let carry = false, usedPendant = false;
      lastRunner = p;
      let out = false;
      for (let r = 1; r <= LHT.rooms && !out; r++) {
        if (st.elapsed > LHT.limit) { st.expired = true; break; }
        const first = !st.entered.has(r);
        st.elapsed += first ? clamp(18 - p.dx * 0.25 + rnd() * 6, 8, 26) : 4;
        if (first) { st.entered.add(r); roomsBy[s]++; box[p.n].rooms++; bump(p, LHT.room); }
        if (LHT.puzzleRooms.includes(r) && !st.solved.has(r)) {
          st.elapsed += 12;
          if (rnd() < clamp(0.45 + (p.it + p.wi - 26) * 0.02, 0.15, 0.9)) {
            st.solved.add(r); box[p.n].puzzles++; bump(p, LHT.puzzle);
            log.push({ side: s, player: p.n, type: "puzzle", text: `${p.n} solves the puzzle in room ${r} of the temple, a puzzle solved worth +2.` });
          }
        }
        if (LHT.pendantRooms.includes(r) && st.pendantsLeft.has(r) && !carry) {
          st.pendantsLeft.delete(r); carry = true; box[p.n].pendants++; bump(p, LHT.pendantEarned);
          log.push({ side: s, player: p.n, type: "pendant earned", text: `${p.n} finds a Pendant of Life in room ${r}, a pendant earned worth +3.` });
        }
        if (r === LHT.rooms) {
          if (st.elapsed <= LHT.limit) {
            st.artifactAt = r1(st.elapsed); box[p.n].artifact = 1; bump(p, LHT.artifact);
            const bonus = Math.floor((LHT.limit - st.elapsed) / 10) * LHT.timePer10; box[p.n].timeBonus = bonus; bump(p, bonus);
            log.push({ side: s, player: p.n, type: "artifact", text: `${p.n} recovers the lost artifact with ${r1(LHT.limit - st.elapsed)} seconds to spare, an artifact worth +10 and a time bonus of ${bonus}.` });
          }
          out = true; break;
        }
        if (r > 1 && rnd() < 0.5) {
          const escape = clamp(0.4 + (p.dx + p.st) * 0.015 + luckShift(p.lk) * 0.1, 0.15, 0.85);
          if (rnd() > escape) {
            if (carry && !usedPendant) {
              usedPendant = true; carry = false; bump(p, LHT.pendantUsed);
              log.push({ side: s, player: p.n, type: "pendant used", text: `A temple guard captures ${p.n} in room ${r}, but ${p.n} hands over the Pendant of Life and goes free, a pendant used worth +3.` });
            } else {
              st.removed++; out = true;
              log.push({ side: s, player: p.n, type: "captured", text: `A temple guard captures ${p.n} in room ${r} with no Pendant of Life to spare, and ${p.n} is removed from the temple.` });
              if (st.removed >= 3) { st.expired = true; }
            }
          }
        }
        if (!out && cat(p, s, "is caught by a falling stone trap and carried out of the temple")) { st.removed++; out = true; }
      }
      if (!out && st.artifactAt === null && st.elapsed > LHT.limit) st.expired = true;
      if (ri < team.length - 1 && !st.expired && st.artifactAt === null) {
        log.push({ side: s, type: "next runner", text: `{${s}} sends in the next runner with ${r1(Math.max(0, LHT.limit - st.elapsed))} seconds left on the clock.` });
      }
    }
    if (st.artifactAt === null && st.elapsed >= LHT.limit && !st.expired) st.expired = true;
    if (st.artifactAt === null) log.push({ side: s, type: "run over", text: `{${s}} runs out of time or runners in the Hidden Temple Run without the artifact.` });
    artT[s] = st.artifactAt;
    return st;
  };
  const rA = runSide("A"), rB = runSide("B");
  let runWinner;
  if (artT.A !== null && artT.B !== null) runWinner = artT.A <= artT.B ? "A" : "B";
  else if (artT.A !== null) runWinner = "A";
  else if (artT.B !== null) runWinner = "B";
  else runWinner = roomsBy.A === roomsBy.B ? (rnd() < 0.5 ? "A" : "B") : roomsBy.A > roomsBy.B ? "A" : "B";
  winEvent("run", runWinner, "The Hidden Temple Run");
  log.push({ side: runWinner, type: "run result", text: `Hidden Temple Run: {A} enters ${roomsBy.A} rooms${artT.A !== null ? ` and recovers the artifact in ${artT.A} seconds` : " without the artifact"}. {B} enters ${roomsBy.B} rooms${artT.B !== null ? ` and recovers the artifact in ${artT.B} seconds` : " without the artifact"}.` });

  // Overall: most events won; a tie goes to whoever recovers the artifact fastest.
  let winner;
  if (wins.A !== wins.B) winner = wins.A > wins.B ? "A" : "B";
  else if (artT.A !== null && artT.B !== null) winner = artT.A <= artT.B ? "A" : "B";
  else if (artT.A !== null) winner = "A";
  else if (artT.B !== null) winner = "B";
  else winner = rnd() < 0.5 ? "A" : "B";
  log.push({ side: winner, type: "temple result", text: `Legends of the Hidden Temple: {A} wins ${wins.A} events and {B} wins ${wins.B}. {${winner}} takes the legend.` });

  roster.forEach((p) => { box[p.n].result = sideOf(p) === winner ? "W" : "L"; });
  roster.forEach((p) => { if (box[p.n].eventsWon === undefined) box[p.n].eventsWon = 0; });
  finishBox(box, roster);
  roster.forEach((p) => {
    const b = box[p.n];
    if (!b) return;
    b.fp = r1(b.fp - (b.participation || 0) + 1); b.participation = 1;
  });
  return {
    box, log, winnerTeam: winner, scoreA: fpSum(box, teamA), scoreB: fpSum(box, teamB),
    columns: [
      { k: "event", label: "Event", tip: "The temple event this competitor took part in" }, { k: "eventsWon", label: "Won", tip: "Events won by this competitor's team" },
      { k: "pendants", label: "Pendants", tip: "Pendants of Life earned, +3 each" }, { k: "puzzles", label: "Puzzles", tip: "Puzzles solved, +2 each" },
      { k: "rooms", label: "Rooms", tip: "Rooms entered, +1 each" }, { k: "artifact", label: "Artifact", tip: "Artifact recovered, +10" },
      { k: "timeBonus", label: "Time", tip: "Time remaining bonus, +1 per 10 seconds" }, { k: "participation", label: "Part.", tip: "Participation, +1 each" },
    ],
    teamStats: {
      A: [{ label: "Events won", value: wins.A }, { label: "Artifact time", value: artT.A === null ? "none" : r1(artT.A) }],
      B: [{ label: "Events won", value: wins.B }, { label: "Artifact time", value: artT.B === null ? "none" : r1(artT.B) }],
    },
    resultLine: `Events won ${wins.A} to ${wins.B}. {${winner}} wins the legend.`,
    scoringKey: [
      { label: "Event win", pts: 5 }, { label: "Pendant earned", pts: 3 }, { label: "Pendant used", pts: 3 }, { label: "Puzzle solved", pts: 2 },
      { label: "Room entered", pts: 1 }, { label: "Artifact recovered", pts: 10 }, { label: "Time remaining", pts: "1 per 10 seconds" },
      { label: "Catastrophe", pts: -5 }, { label: "Participation", pts: 1 },
    ],
  };
}


// ---------- Dodgeball Blitz: six a side with six balls, best of five games (first to three wins), 3 to 5 minute games ----------
// Points: hit +3 (the thrower lands the ball); catch +5 (the catcher takes the throw and the thrower is out); dodge +3 (the target slips the ball);
// elimination -2 (the player who is out); final player knockout +10 (the player who removes the last opponent); catastrophe -5 (out for the series).
// A catch revives one eliminated teammate on the catching side. Game clock ends the game early: the side with more players left wins it.
const DB_SERIES_WIN = 3, DB_MAX_GAMES = 5;
function dbOdds(th, tg, weights) {
  const tp = finalPerformance(th, weights), cp = finalPerformance(tg, weights);
  const diff = tp - cp;
  const hitP = clamp(0.09 + diff * 0.01, 0.03, 0.2);
  const catchP = clamp(0.05 - diff * 0.005, 0.01, 0.1);
  return { hitP, catchP };
}
function simDodgeballBlitz(teamA, teamB, weights, duration) {
  const secs = duration === "short" ? 180 : duration === "long" ? 300 : 240; // four minute games by default
  const volleys = Math.round(secs / 10); // each volley is about ten seconds of play
  const roster = [...teamA, ...teamB];
  const TM = { A: teamA, B: teamB };
  const sideOf = sideOfFn(teamA);
  const box = newBox(roster, { games: 0, throws: 0, hits: 0, hitPct: 0, catches: 0, dodges: 0, timesOut: 0, revives: 0, finalPlayer: 0 });
  const log = [];
  const wins = { A: 0, B: 0 };
  const perm = {}; // knocked out for the rest of the series by a catastrophe
  const alive = {};
  const bench = { A: [], B: [] };
  const live = (s) => TM[s].filter((p) => alive[p.n]);
  const award = (p, pts, gameFp) => { box[p.n].fp += pts; gameFp[sideOf(p)] += pts; };

  log.push({ side: "A", type: "series start", text: `Dodgeball Blitz: {A} and {B} each bring six players and six balls. Best of five games, first to three wins. Each game runs ${Math.round(secs / 60)} minutes.` });

  function playGame(g) {
    const gameFp = { A: 0, B: 0 };
    roster.forEach((p) => { alive[p.n] = !perm[p.n]; if (!perm[p.n]) box[p.n].games++; });
    bench.A.length = 0; bench.B.length = 0;
    log.push({ side: "A", type: "game start", text: `Game ${g} begins. Both sides throw on the opening rush.` });

    function knockOut(victim, knocker, s, howText) {
      alive[victim.n] = false;
      box[victim.n].timesOut++;
      award(victim, -2, gameFp);
      bench[sideOf(victim)].push(victim);
      return howText;
    }

    let v = 0;
    while (v < volleys && live("A").length && live("B").length) {
      v++;
      const order = roster.filter((p) => alive[p.n]).sort(() => rnd() - 0.5);
      for (const th of order) {
        if (!alive[th.n]) continue;
        const s = sideOf(th), es = s === "A" ? "B" : "A";
        const targets = live(es);
        if (!targets.length) break;
        if (rnd() > 0.2) continue; // about one throw in five per player per volley, so a game takes minutes

        // catastrophe check: a ball to the face takes the player out for the rest of the series
        if (rnd() < catastropheChance(th, volleys)) {
          const c = markCatastrophe(box, th, "takes a ball to the face and is knocked cold", -5);
          if (c) {
            perm[th.n] = true; alive[th.n] = false; box[th.n].timesOut++;
            gameFp[s] += c.penalty;
            log.push({ side: s, round: g, player: th.n, type: "catastrophe", text: `Game ${g}, volley ${v}: DISASTER, ${th.n} ${c.text} and is out for the series, -5.` });
            continue;
          }
        }

        // out of bounds: a player steps over the line or across the center line before throwing
        if (rnd() < 0.003) {
          knockOut(th, null, s, "out of bounds");
          log.push({ side: s, round: g, player: th.n, type: "out of bounds", text: `Game ${g}, volley ${v}: ${th.n} steps out of bounds and is out, -2.` });
          continue;
        }

        const tg = weightedPick(targets, (t) => 1 / (finalPerformance(t, weights) + 10));
        const o = dbOdds(th, tg, weights);
        box[th.n].throws++;
        const r = rnd();

        if (r < o.hitP) {
          // the throw lands
          box[th.n].hits++;
          award(th, 3, gameFp);
          knockOut(tg, th, es, "hit");
          log.push({ side: s, round: g, player: th.n, victim: tg.n, type: "hit", nth: box[th.n].hits, text: `Game ${g}, volley ${v}: ${th.n} NAILS ${tg.n} with a clean throw. Hit, +3, and ${tg.n} is out, -2.` });
          if (!live(es).length) {
            award(th, 10, gameFp); box[th.n].finalPlayer++;
            log.push({ side: s, round: g, player: th.n, type: "final player", text: `${th.n} knocks out the final player on the court for {${es}}. Final player knockout, +10!` });
          }
        } else if (r < o.hitP + o.catchP) {
          // the target catches the throw: the thrower is out and the catching side revives a teammate
          box[tg.n].catches++;
          award(tg, 5, gameFp);
          knockOut(th, tg, s, "caught");
          let rev = "";
          const back = bench[es].length ? bench[es].splice(Math.floor(rnd() * bench[es].length), 1)[0] : null;
          if (back) { alive[back.n] = true; box[tg.n].revives++; rev = ` ${back.n} is back in the game for {${es}}!`; }
          log.push({ side: es, round: g, player: tg.n, victim: th.n, type: "catch", nth: box[tg.n].catches, text: `Game ${g}, volley ${v}: ${tg.n} CATCHES ${th.n}'s throw and ${th.n} is out! Catch, +5, and -2 for ${th.n}.${rev}` });
          if (!live(s).length) {
            award(tg, 10, gameFp); box[tg.n].finalPlayer++;
            log.push({ side: es, round: g, player: tg.n, type: "final player", text: `${tg.n} catches out the final player on the court for {${s}}. Final player knockout, +10!` });
          }
        } else {
          // the target slips the ball
          if (rnd() < 0.005) {
            // unclean block: the blocking ball is dropped or deflects off the body
            knockOut(tg, null, es, "unclean block");
            log.push({ side: es, round: g, player: tg.n, victim: th.n, type: "unclean block", text: `Game ${g}, volley ${v}: ${tg.n} tries to block ${th.n}'s throw, but the block is unclean and ${tg.n} is out, -2.` });
          } else {
            box[tg.n].dodges++;
            award(tg, 3, gameFp);
            if (rnd() < 0.15) log.push({ side: es, round: g, player: tg.n, victim: th.n, type: "dodge", text: `Game ${g}, volley ${v}: ${tg.n} slips ${th.n}'s throw and takes a dodge, +3.` });
          }
        }
      }
    }

    // game over: sweep, or the clock runs out and the side with more players left wins
    const la = live("A").length, lb = live("B").length;
    let winner;
    if (la === 0 || lb === 0) winner = la > 0 ? "A" : "B";
    else if (la !== lb) winner = la > lb ? "A" : "B";
    else winner = gameFp.A !== gameFp.B ? (gameFp.A > gameFp.B ? "A" : "B") : (rnd() < 0.5 ? "A" : "B");
    if (la && lb) log.push({ side: winner, round: g, type: "time", text: `The clock runs out in game ${g} with {A} on ${la} and {B} on ${lb}. {${winner}} takes the game on players left.` });
    wins[winner]++;
    log.push({ side: winner, round: g, type: "game win", text: `{${winner}} wins game ${g}. The series stands at ${wins.A} to ${wins.B}.` });
  }

  for (let g = 1; g <= DB_MAX_GAMES && wins.A < DB_SERIES_WIN && wins.B < DB_SERIES_WIN; g++) playGame(g);
  const seriesWinner = wins.A > wins.B ? "A" : "B";
  log.push({ side: seriesWinner, type: "series win", text: `{${seriesWinner}} wins the series ${wins[seriesWinner]} games to ${wins[seriesWinner === "A" ? "B" : "A"]}.` });

  roster.forEach((p) => { const b = box[p.n]; b.hitPct = b.throws ? Math.round((b.hits / b.throws) * 100) : 0; });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const count = (team, k) => team.reduce((s, p) => s + box[p.n][k], 0);
  return {
    box, log, winnerTeam: seriesWinner, scoreA: fa, scoreB: fb,
    columns: [{ k: "throws", label: "Throws", tip: "Throws attempted" }, { k: "hits", label: "Hits", tip: "Throws that landed, +3 FP each" }, { k: "hitPct", label: "Hit%", tip: "Throw accuracy" }, { k: "catches", label: "Catches", tip: "Throws caught, +5 FP each and revives a teammate" }, { k: "dodges", label: "Dodges", tip: "Throws slipped, +3 FP each" }, { k: "timesOut", label: "Out", tip: "Times eliminated, -2 FP each" }, { k: "revives", label: "Revives", tip: "Teammates brought back by a catch" }, { k: "finalPlayer", label: "Final", tip: "Final player knockouts, +10 FP each" }],
    teamStats: { A: [{ label: "Games won", value: wins.A }, { label: "Hits", value: count(teamA, "hits") }, { label: "Catches", value: count(teamA, "catches") }], B: [{ label: "Games won", value: wins.B }, { label: "Hits", value: count(teamB, "hits") }, { label: "Catches", value: count(teamB, "catches") }] },
    resultLine: `Games won: ${wins.A} to ${wins.B}`,
    scoringKey: [{ label: "Hit", pts: 3 }, { label: "Catch", pts: 5 }, { label: "Dodge", pts: 3 }, { label: "Eliminated (player out)", pts: -2 }, { label: "Final player knockout", pts: 10 }, { label: "Participation", pts: "1.0-3.0" }, { label: "Catastrophe (out for the series)", pts: -5 }],
  };
}

// Family Feud survey data: question and answer counts from the ProtoQA crowdsourced dev set (iesl/protoqa-data),
// licensed CC BY 4.0. Source paper: Boratko et al. 2020, ProtoQA: A Question Answering Dataset for Prototypical Common-Sense Reasoning (arXiv 2005.00771).
// Each answer's number is how many of roughly 100 people gave that answer. Top eight answers per question kept.
const FF_SURVEY = [{"q": "Name something that is hard to guess about a person you are just meeting?", "a": [["Age", 35], ["Favorite color", 28], ["Name", 12], ["Past", 11], ["Dad's name", 6], ["Weight", 5], ["Underwear", 1]]}, {"q": "What could be some of the reasons you could be called to your kid's school?", "a": [["Misbehavior", 33], ["Fight", 30], ["Disease", 16], ["Bad grades", 6], ["They miss a class", 6], ["Good grades", 2], ["Discussion", 1], ["Tuition fees", 1]]}, {"q": "Name something a monk probably would not own?", "a": [["Gun", 22], ["Sex toy", 18], ["Cellphone", 16], ["Drugs", 11], ["Wife", 9], ["Money", 8], ["Cross", 4], ["Hair", 3]]}, {"q": "Name something that people usually do before they leave the house for work?", "a": [["Bath", 43], ["Have breakfast", 30], ["Dress", 7], ["Grab keys", 7], ["Brush", 5], ["Say gooobye", 4], ["Jogging", 1], ["Pray", 1]]}, {"q": "Name something you are likely making if you buy milk, eggs, sugar and cream?", "a": [["Cake", 75], ["Pie", 9], ["Dessert", 7], ["Pancakes", 6]]}, {"q": "Name a vegetable that is about as big as your head?", "a": [["Pumpkin", 54], ["Cabbage", 21], ["Watermelon", 17], ["Cucumber", 4], ["Cauliflower", 1], ["Potato", 1], ["Tomato", 1]]}, {"q": "Name a luxury people give up while traveling?", "a": [["House", 23], ["Car", 15], ["Tv", 14], ["Bathroom", 12], ["Hotel room", 10], ["Clothes", 8], ["Comfort", 6], ["Wine", 4]]}, {"q": "Name a sport that requires a lot of equipment?", "a": [["Football", 36], ["Hockey", 23], ["Soccer", 14], ["Baseball", 8], ["Golf", 5], ["Motocross", 4], ["Basketball", 2], ["Fencing", 2]]}, {"q": "Name something people might turn their garage into?", "a": [["Room", 29], ["Store", 17], ["Workshop", 11], ["Bar", 10], ["Bedroom", 8], ["Storage", 6]]}, {"q": "Name something that keeps children safe?", "a": [["Seat belt", 40], ["Parents", 14], ["911", 10], ["Cot", 8], ["Locks", 7], ["Watch out", 7], ["Diapers", 5], ["Vaccines", 4]]}, {"q": "Name somewhere that has a pole?", "a": [["Street", 56], ["Strip club", 12], ["North pole", 7], ["Wall", 4], ["Flag", 3], ["Park", 3], ["Golf course", 3], ["Fire station", 2]]}, {"q": "Name something that gets caught in your hair?", "a": [["Gum", 23], ["Hair comb", 21], ["Hook", 16], ["Lice", 10], ["Dust", 10], ["Leaf", 7], ["Dandruff", 6], ["Fingers", 1]]}, {"q": "Name a piece of equipment that you are likely to find at your office and not at home?", "a": [["Printer", 37], ["Desk", 15], ["Computer", 13], ["Stapler", 11], ["Pencil", 10], ["Automatic drip coffee makers", 5], ["Typewriter", 4], ["Soccer", 2]]}, {"q": "Name something that an athelete would not keep in her refrigerator?", "a": [["Pizza", 36], ["Shoes", 24], ["Soda", 24], ["Handbag", 7]]}, {"q": "Name an item of clothing that you would not lend to someone?", "a": [["Underwear", 84], ["Shirt", 5], ["Sock", 5], ["Watch", 3]]}, {"q": "Name a cause you are likely to donate to?", "a": [["Cancer", 34], ["Children", 16], ["Poverty", 10], ["Blood", 7], ["Charity", 7], ["Dead", 6], ["Family emergency", 4], ["Climate warming", 4]]}, {"q": "Name something they give away free to attract customers to a store?", "a": [["Food", 34], ["Samples", 26], ["Coupons", 14], ["Coffee", 7], ["Brochures", 5], ["Fragrance", 4], ["Plastic bags", 4], ["An iphone", 1]]}, {"q": "Name a popular dish made with cheese?", "a": [["Pizza", 27], ["Mac and cheese", 25], ["Cheese burger", 11], ["Cheesecake", 9], ["Lasagna", 8], ["Fondue", 3], ["Cachapa", 2], ["Nachos", 2]]}, {"q": "Name a reason why someone would wear gloves?", "a": [["Cold", 38], ["Cleaning", 12], ["Surgery", 10], ["Protection", 9], ["Work", 8], ["Boxing", 7], ["Not get dirty", 5], ["Hygiene", 3]]}, {"q": "Name a sign that two people are friends?", "a": [["Hug", 35], ["Trust", 19], ["They talk a lot", 12], ["Laughs", 4], ["Calls", 3], ["Greeting", 3], ["They support each other", 2], ["When they treat well", 1]]}, {"q": "Name something around the house that’s often replaced?", "a": [["Light bulbs", 23], ["Toilet paper", 15], ["Broom", 9], ["Food", 8], ["Furniture", 8], ["Curtains", 7], ["Tv", 5], ["Plants", 5]]}, {"q": "Name something parents tell their kids not to do?", "a": [["Antics", 31], ["Smoke", 11], ["Fight", 11], ["Steal", 9], ["Run", 9], ["Lie", 8], ["Tell bad words", 4], ["Talk to strangers", 4]]}, {"q": "Name a job where you have to be awake at night?", "a": [["Vigilant", 63], ["Doctor", 13], ["Bartender", 8], ["Police", 6], ["Fast food", 5], ["Air traffic operator", 1], ["Programmer", 1], ["Taxi", 1]]}, {"q": "Name a complaint people have about their gym instructors?", "a": [["Strict", 41], ["Schedule", 15], ["Bullying", 13], ["Fat", 10], ["They have a bad smell", 7], ["Annoying", 3], ["Character", 1], ["Clothing", 1]]}, {"q": "Name something parents would criticize their children for having?", "a": [["Drugs", 14], ["Bad habits", 12], ["Tattoos", 11], ["Money", 11], ["Lack of time", 10], ["Disorder", 9], ["Guns", 5], ["Gay friends", 4]]}, {"q": "Name something people do with close friends that they wouldn't do with a stranger?", "a": [["Play", 29], ["Tell secrets", 15], ["Hug", 14], ["Drink", 13], ["Sleep together", 8], ["Talk", 6], ["Laugh", 5], ["Have sex", 3]]}, {"q": "Name something people might buy for a house that they would not buy for an apartment?", "a": [["Pruner", 19], ["Pool", 19], ["Chimney", 11], ["Car", 11], ["Dog", 11], ["Piano", 7], ["Grill", 4], ["Courtyard", 4]]}, {"q": "Instead of going to college, name something a person might do after high school?", "a": [["Work", 68], ["Play soccer", 10], ["Courses", 5], ["Sleep", 3], ["Travel", 3], ["Study", 2], ["Serve your country", 2], ["Start a business", 1]]}, {"q": "Name something that people often remember for a long time, even when they get old?", "a": [["First love", 30], ["Parents", 20], ["Name", 14], ["Childhood", 12], ["Birthday", 6], ["Travel", 5], ["Bad experiences", 2], ["Youth", 2]]}, {"q": "Name something that happens in real life but never makes the news?", "a": [["When someone gets hurt", 49], ["Work", 20], ["Everyone is happy", 9], ["Sex", 9], ["Amazon scam", 4], ["Aliens", 3]]}, {"q": "Name something specific that gets jumped?", "a": [["Kangaroo", 30], ["Frog", 15], ["Rabbit", 12], ["Grasshopper", 7], ["Fence", 6], ["Trampoline", 5], ["Basketball", 4], ["Car battery", 3]]}, {"q": "Name something at the store you would find on the same aisle as cereal?", "a": [["Cookies", 39], ["Milk", 26], ["Oats", 13], ["Bread", 3], ["Nuts", 3], ["Chocolate", 2], ["Nutritional bars", 2], ["Spoons", 2]]}, {"q": "Name something you need to make a pizza?", "a": [["Cheese", 47], ["Flour", 32], ["Tomatoes", 13], ["Pepperoni", 2], ["Butter", 1], ["Ham", 1], ["Pasta", 1], ["Yeast", 1]]}, {"q": "Name a word you hear almost every coach say at a high school football game?", "a": [["Go", 29], ["Run", 26], ["Let's go", 12], ["Come on", 8], ["Defense", 5], ["Outside", 5], ["Touchdown", 3], ["Fault", 2]]}, {"q": "Name a reason why a person might prefer to own a cat over a dog?", "a": [["They don't bark", 22], ["Clean", 17], ["Size", 12], ["They're adorable", 9], ["Allergies", 8], ["Mice", 7], ["Freedom", 4], ["They are clever", 3]]}, {"q": "Name an animal that someone might teach to do tricks?", "a": [["Dog", 87], ["Monkey", 8], ["Dolphin", 2], ["Parrot", 2], ["Tiger", 2]]}, {"q": "Name something people do while getting checked by their dentist?", "a": [["Open mouth", 23], ["Close the eyes", 21], ["Think", 15], ["Talk", 10], ["Get nervous", 9], ["Cell phone", 6], ["Wait", 4], ["Watch tv", 3]]}, {"q": "Name a reason why someone might have to pull off to the side of the road while driving?", "a": [["Car breakdown", 28], ["Talking on phone", 15], ["Accident", 12], ["To pee", 10], ["Police", 6], ["For an emergency", 3], ["There is a cow on the road", 3], ["Fall sleep", 3]]}, {"q": "Besides birds, name a pet people keep in an cage?", "a": [["Hamster", 40], ["Monkey", 14], ["Rabbit", 11], ["Snake", 10], ["Parrot", 7], ["Mouse", 5], ["Lion", 4], ["Dog", 4]]}, {"q": "Name a reason why a child may not want to be friends with another child?", "a": [["Bullying", 42], ["Age", 13], ["Hate", 8], ["Shyness", 8], ["Fight", 7], ["Envy", 4], ["Social status", 1], ["The sex of the children", 1]]}, {"q": "Name a job which has a lot of power and influence which is not part of the government?", "a": [["Ceo", 24], ["Attorney", 13], ["Actor", 11], ["Police", 10], ["Doctor", 8], ["Engineer", 5], ["Accountant", 5], ["Pope", 4]]}, {"q": "Name something that would cause you to stop speaking to your best friend?", "a": [["Treason", 43], ["Fight", 20], ["Envy", 11], ["Gossip", 8], ["Debt", 4], ["An emergency", 4], ["Belch", 1]]}, {"q": "Name something people buy that lasts a long time?", "a": [["Phone", 20], ["House", 15], ["Food", 14], ["Car", 9], ["Clothes", 9], ["Fridge", 7], ["Kitchen", 6], ["Shampoo", 5]]}, {"q": "Name an activity that's often depicted in movies though people seldom do it in real life?", "a": [["Murder", 18], ["Skydiving", 14], ["Fight", 12], ["Run", 8], ["Sing", 6], ["Travel", 5], ["Kiss in slow motion", 5], ["Walk alone in the dark", 4]]}, {"q": "Name something scary that people are no longer scared of when they get older?", "a": [["Darkness", 26], ["Ghosts", 14], ["Death", 12], ["Clowns", 9], ["Monsters", 9], ["Boogeyman", 8], ["Spiders", 5], ["Animals", 2]]}, {"q": "Name something that would make someone change their return flight?", "a": [["Emergency", 33], ["Weather", 29], ["Disease", 7], ["Forget something", 6], ["Lag", 6], ["Work", 6], ["Lack of money", 3], ["Bad news", 1]]}, {"q": "Name something a delivery person might see in someone's yard that would prevent them from delivering a package?", "a": [["Dog", 61], ["A dead body", 6], ["Long grass", 4], ["Snake", 3], ["Don't delivery", 3], ["Naked people", 3], ["Guns", 2], ["Dog poop", 2]]}, {"q": "Tell me something a poor person might have which is smaller than most peoples?", "a": [["House", 23], ["Money", 20], ["Food", 9], ["Love", 8], ["Humility", 8], ["Dog", 6], ["Shoes", 5], ["Chair", 3]]}, {"q": "Name something in your life that could cause you to lose weight?", "a": [["Exercise", 35], ["Diet", 30], ["Depression", 12], ["Illness", 6], ["Amino acids", 4], ["Stress", 4], ["Sex", 3], ["Health", 1]]}, {"q": "Name a reason why you might give a waiter a good tip?", "a": [["Good service", 36], ["Good attention", 29], ["Good conduct", 9], ["Amiability", 8], ["Fast service", 5], ["Beauty", 2], ["Courtesy", 2], ["Good deal", 2]]}, {"q": "Name something that you might break on purpose?", "a": [["Glass", 40], ["Paper", 8], ["Eggs", 6], ["Pencil", 6], ["Vase", 6], ["Cookie", 5], ["Mirror", 4], ["Phone", 4]]}, {"q": "Name a place where you might have a long conversation with someone who works there?", "a": [["Bar", 31], ["Hospital", 14], ["Bank", 12], ["Park", 10], ["Office", 9], ["Cloth store", 7], ["Cine", 3], ["Barbershop", 1]]}];

// ---------- Family Feud v3: a full episode script. A fictional host runs the show, asks survey questions, reacts to every answer, and reveals with "Survey says". ----------
// Scoring (fantasy): board answer = survey points / 10 to the player who gives it; face-off control +2 to the representative who takes control;
// steal +3 blanket to the stealing family; Fast Money answer = survey points / 10; Fast Money 200 or more earns +10 each for the whole family;
// strike (wrong answer or X) -2; gaff -2 (no sit-out, participation kept). Round multipliers 1, 2, 3, 3, and sudden death x3 set family points only.
const FF_HOST = "Vern Pickett"; // fictional host, change this one line to rename the host
const FF_MULT = [1, 2, 3, 3, 3];
const FF_GAFFS = [
  "blurts out the wrong word on live television and the whole room goes quiet",
  "answers with a word that is not an answer at all and the host has to stop the show",
  "mixes up the question and answers the wrong survey entirely",
  "laughs so hard at their own answer that the family cannot continue",
  "says the answer out loud before the host has finished reading the question",
];
const opp = (s) => (s === "A" ? "B" : "A");
const ffCap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ffSh = (arr) => [...arr].sort(() => rnd() - 0.5);
const ffN = (v) => (v === 1 ? "1 person" : `${v} people`);

// a survey question from the database, not used earlier in this event
function ffPickQuestion(used) {
  let open = FF_SURVEY.map((_, i) => i).filter((i) => !used.has(i));
  if (!open.length) { used.clear(); open = FF_SURVEY.map((_, i) => i); }
  const qi = open[Math.floor(rnd() * open.length)];
  used.add(qi);
  return { qi, q: FF_SURVEY[qi].q, answers: FF_SURVEY[qi].a.map((x, i) => ({ rank: i + 1, label: ffCap(x[0]), value: x[1] })) };
}
// a wrong answer: a top answer from another survey that is not on this board
function ffWrong(board) {
  const on = new Set(board.answers.map((a) => a.label.toLowerCase()));
  for (let t = 0; t < 80; t++) {
    const qi = Math.floor(rnd() * FF_SURVEY.length);
    if (qi === board.qi) continue;
    const a = ffCap(FF_SURVEY[qi].a[Math.floor(rnd() * FF_SURVEY[qi].a.length)][0]);
    if (!on.has(a.toLowerCase())) return a;
  }
  return "Nothing";
}
// what a player says: { idx: board position or -1 for a strike, said: the words they say }
function ffGuess(perf, board, unavailable, base) {
  const open = board.answers.map((_, i) => i).filter((i) => !unavailable[i]);
  if (open.length && rnd() <= clamp((base == null ? 0.74 : base) + (perf - 10) * 0.03, 0.1, 0.92)) {
    const w = open.map((i) => 1 / Math.pow(board.answers[i].rank, 1.3));
    let t = rnd() * w.reduce((s, x) => s + x, 0), pick = open[open.length - 1];
    for (let k = 0; k < open.length; k++) { t -= w[k]; if (t <= 0) { pick = open[k]; break; } }
    return { idx: pick, said: board.answers[pick].label };
  }
  return { idx: -1, said: ffWrong(board) };
}

// host and studio lines: a big pool of reactions, picked so the same line is not heard twice in a row
const ffRecent = [];
const ffPickOf = (arr) => {
  const fresh = arr.filter((x) => !ffRecent.includes(x));
  const src = fresh.length ? fresh : arr;
  const v = src[Math.floor(rnd() * src.length)];
  ffRecent.push(v);
  if (ffRecent.length > 14) ffRecent.shift();
  return v;
};
const ffBio = (n) => {
  try {
    const b = typeof CHAR_BIOS !== "undefined" && CHAR_BIOS[n] ? String(CHAR_BIOS[n][1] || "") : "";
    const first = b.split(/(?<=[.!?])\s/)[0] || "";
    return first.replace(/[()\[\]{}"]/g, "").replace(/\s+/g, " ").trim().slice(0, 160);
  } catch (e) { return ""; }
};

const FF_TOP_LINES = [
  (l, v) => `Survey says... ${l}! The number one answer, ${ffN(v)}! Somebody call the family, they are about to get rich!`,
  (l, v) => `Ding ding ding! ${l}! Top of the board, ${ffN(v)}! I told you this was a smart bunch!`,
  (l, v) => `Survey says... ${l}! Number one, ${ffN(v)}! That is a big hand, folks, a big, big hand!`,
  (l, v) => `${l}! Right at the top of the board, and ${ffN(v)} said it! Look at the smile on that family!`,
  (l, v) => `Survey says... ${l}! That is the number one answer, and the other family just stared at the floor!`,
  (l, v) => `Number one! ${l}, ${ffN(v)} said it, and I need everybody to stop and appreciate that!`,
  (l, v) => `${l}! The king of the board! ${ffN(v)} gave that answer, and you knew it all along!`,
  (l, v) => `Survey says... ${l}! Top answer! I was expecting something much worse, and you proved me wrong!`,
  (l, v) => `That is number one, ${l}! ${ffN(v)}! Now you are playing Family Feud!`,
  (l, v) => `Survey says... ${l}! The studio is on its feet, ${ffN(v)} said it!`,
  (l, v) => `${l}, top answer, ${ffN(v)}! Well, that just happened, and the board is smiling at you!`,
  (l, v) => `The number one answer! ${l}! ${ffN(v)} said it, and I just want to say, wow!`,
];
const FF_BIG_LINES = [
  (l, v) => `Survey says... ${l}! ${ffN(v)} said that! That is a big score on the board!`,
  (l, v) => `${l}! ${ffN(v)} said it, and the board is lighting up like a pinball machine!`,
  (l, v) => `Survey says... ${l}! ${ffN(v)}, and the family is nodding like they knew it all along!`,
  (l, v) => `${l}, and that is ${ffN(v)} on the board! Big money, big money!`,
  (l, v) => `Survey says... ${l}! ${ffN(v)} said it. The board just gave you a hug!`,
  (l, v) => `${l}! ${ffN(v)}, and that one just went straight into the bank!`,
  (l, v) => `Survey says... ${l}! ${ffN(v)} said that, and I am already writing it on the scoreboard!`,
  (l, v) => `Oh, that is a good one, ${l}! ${ffN(v)} agree with you!`,
];
const FF_MID_LINES = [
  (l, v) => `Survey says... ${l}! ${ffN(v)} said it. That one is on the board, and the family is happy!`,
  (l, v) => `${l}, and that one is on the board with ${ffN(v)} behind it. Nice!`,
  (l, v) => `Survey says... ${l}! ${ffN(v)}, and the board says you are right!`,
  (l, v) => `${l}! ${ffN(v)} said it, and that is a solid answer, no complaints from me!`,
  (l, v) => `Survey says... ${l}! Right there on the board with ${ffN(v)}. Good stuff!`,
  (l, v) => `${l}! A respectable ${ffN(v)} on the board. Keep it coming!`,
  (l, v) => `Survey says... ${l}! ${ffN(v)} said it. The board is nodding along!`,
  (l, v) => `${l}, ${ffN(v)}, on the board! That family is cooking now!`,
];
const FF_SMALL_LINES = [
  (l, v) => `${l}? Only ${ffN(v)} said that, but a point is a point, and the board took it!`,
  (l, v) => `${l}. ${ffN(v)}, which is basically the cousins at the family reunion. It is on the board, though!`,
  (l, v) => `${l}, with ${ffN(v)}. Not a crowd favorite, but the survey respects you!`,
  (l, v) => `Scraped in with ${l}! ${ffN(v)} said it, and the board is grudgingly letting you have it.`,
  (l, v) => `${l}! Only ${ffN(v)}, and the board almost missed it. Good answer!`,
  (l, v) => `Survey says... ${l}! Only ${ffN(v)} said that, but the board does not care how many, it is on there!`,
  (l, v) => `${l}. ${ffN(v)}. Not many, but tell that to the scoreboard!`,
  (l, v) => `Survey says... ${l}! ${ffN(v)}! Smaller than a pinky, but it counts!`,
];
const FF_MISS_LINES = [
  (p, s) => `${p} says "${s}". The board is not impressed. Not on the board!`,
  (p, s) => `"${s}"? I love the confidence, ${p}, but the survey did not go there. Big red X!`,
  (p, s) => `${p} says "${s}"! Folks, I have been doing this a long time, and I have never heard that one.`,
  (p, s) => `"${s}", ${p}? Oh, that is a bold choice. The board says no.`,
  (p, s) => `"${s}"! ${p}, the survey has never once been that creative.`,
  (p, s) => `${p} says "${s}" and the whole family goes quiet. Not on the board.`,
  (p, s) => `"${s}", ${p}? I am going to need a minute with that one. The board says no.`,
  (p, s) => `${p} gives me "${s}" with total confidence. Confidence is not on the board, sadly.`,
  (p, s) => `"${s}"? Somebody in that family just whispered the wrong thing, and it went out live.`,
  (p, s) => `"${s}", ${p}! The audience wants to know where you got that one.`,
  (p, s) => `${p} says "${s}". Nope. The survey is laughing at you.`,
  (p, s) => `"${s}"? Ooh, I like it, but the board does not like it.`,
  (p, s) => `${p}, "${s}"? Honey, the survey just rolled its eyes.`,
  (p, s) => `${p} says "${s}" and the crowd just went, oooh! Not on the board, though.`,
];
const FF_HUDDLE_LINES = [
  (s) => `The {${s}} family puts their heads together. Whisper, whisper, whisper!`,
  (s) => `Hands on heads, the {${s}} family is working it out!`,
  (s) => `The {${s}} huddle is going, and the whole studio is holding its breath!`,
  (s) => `Heads together, the {${s}} family is looking for one answer, and it has to be right!`,
  (s) => `The {${s}} family huddles up, and this is the moment that changes the round!`,
];
const FF_CROWD = [
  "The audience gasps!",
  "The crowd groans and somebody in the back starts laughing!",
  "The audience is on its feet!",
  "Somebody in the front row yells the answer, and it is wrong!",
  "The whole studio goes quiet, waiting for the board!",
  "Somebody in the balcony just screamed the answer, and the host is pretending not to hear it!",
  "The audience is doing the wave, and nobody knows why!",
  "A tiny kid in the front row gets a standing ovation for that answer!",
];
const FF_CALL = [
  (a, b) => `${a} from {A} and ${b} from {B}, come on up to the podium! Quick hands on those buzzers!`,
  (a, b) => `${a} for {A}, ${b} for {B}! Podium, now! Who is going to win the buzz?`,
  (a, b) => `Podium time! ${a} takes the left, ${b} takes the right, and the whole studio is holding its breath!`,
  (a, b) => `The face-off! ${a} from {A} against ${b} from {B}. Hands on the buzzer, eyes on me!`,
  (a, b) => `${a}, ${b}, you two are first up this round. Come on down and show me what you have got!`,
];
const FF_BUZZ = [
  (p) => `${p} hits the buzzer first!`,
  (p) => `Ding! ${p} is first to buzz!`,
  (p) => `${p} gets there first, and the lights go on!`,
  (p) => `Quick hands! ${p} gets the buzz!`,
];
const FF_TURN = [
  (p) => `${p}, you're up! Give me your best answer!`,
  (p) => `${p}, your turn. Do not let the family down!`,
  (p) => `${p}, come on down! The board is waiting, and so is your family!`,
  (p) => `${p}! Let's see what you have got. Remember, no consulting!`,
  (p) => `Next up, ${p}! Give me something the survey will love!`,
  (p) => `${p}, the board is looking at you. What have you got?`,
];
const FF_ANTIC = [
  (n) => `Let's go to the board... ${n} answers up there, and I want to see who finds them!`,
  (n) => `The board is waiting, ${n} answers hiding up there. Let's see who gets them!`,
  (n) => `Here's the board, ${n} answers, and the whole family is staring at it!`,
];
const FF_ROUND_OPEN = [
  (r, s, m, qt) => `Round ${r}, ${m === 1 ? "face value" : "worth " + m + " times"}! ${qt}`,
  (r, s, m, qt) => `Here we go, round ${r}! ${qt}`,
  (r, s, m, qt) => `Round ${r}, and the board is going to tell us a story! ${qt}`,
  (r, s, m, qt) => `We are on to round ${r}! ${qt} Think fast, and think like the survey!`,
  (r, s, m, qt) => `Round ${r}! ${qt} Hands on your hearts, everybody!`,
];
const FF_ROUND_LIGHTNING = [
  (r, s, m, qt) => `Round five, the lightning round! Sudden death, one strike and you are done! ${qt}`,
  (r, s, m, qt) => `The final round, sudden death! One X and it is over! ${qt}`,
];
const FF_STRIKE_STATE = [
  "One X on the board. Be careful, folks.",
  "Two strikes! One more X and the other family gets a shot at this!",
];
const FF_STEAL_CALL = [
  (p, s) => `That is three strikes, folks! {${p}}, you are out of chances. {${s}}, you have one huddle and one answer, and the whole round is on the line!`,
  (p, s) => `Three X's! The board is closed to {${p}}. {${s}}, it is your turn to steal, and the whole round rides on one answer!`,
];
const FF_STEAL_OK = [
  (s, p, l, v) => `They've got it! "${l}" is on the board, and ${ffN(v)} said it! The {${s}} family STEALS the round!`,
  (s, p, l, v) => `Ding! "${l}", ${ffN(v)}, on the board! The {${s}} family just stole it right out from under them!`,
  (s, p, l, v) => `Oh, the huddle called it! "${l}" is on the board, with ${ffN(v)}! The {${s}} family STEALS the round!`,
];
const FF_STEAL_FAIL = [
  (s, p, said) => `The huddle says "${said}". Survey says... no! That is not on the board. {${p}} keeps the points!`,
  (s, p, said) => `"${said}"? Oh, that one stung them. Not on the board. {${p}} keeps the round!`,
  (s, p, said) => `The {${s}} huddle goes with "${said}" and the board says no. {${p}} keeps the points!`,
];
const FF_ROUND_END = [
  (r, s, pts, A, B) => `Round ${r} goes to {${s}} with ${pts} points on the board! The scoreboard says: {A} ${A}, {B} ${B}.`,
  (r, s, pts, A, B) => `That round belongs to {${s}}! ${pts} points, and the family is celebrating! The scoreboard says: {A} ${A}, {B} ${B}.`,
  (r, s, pts, A, B) => `Round ${r} is in the books for {${s}}, with ${pts} points. Scoreboard: {A} ${A}, {B} ${B}.`,
];
const FF_COLOR = [
  "The survey data this year is brutal, and the families are paying for it.",
  "Okay, I have to admit the board is making a fool of somebody tonight.",
  "That is the kind of answer you say when you have no idea but you are very sure.",
  "Somebody in that family is going to be talking about this at dinner for a week.",
  "The studio is loud, the board is loud, and the scoreboard is about to get loud.",
];

function simFamilyFeud(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB];
  const TM = { A: teamA, B: teamB };
  const box = newBox(roster, { faceoffs: 0, faceoffsWon: 0, answers: 0, topAnswers: 0, strikes: 0, steals: 0, stealTries: 0, fastPts: 0 });
  const log = [];
  const pts = { A: 0, B: 0 };
  const wins = { A: 0, B: 0 };
  const out = {};
  const cursor = { A: 0, B: 0 };
  const podiumOrder = { A: ffSh(teamA), B: ffSh(teamB) }; // a different member steps up each round
  const usedQ = new Set();
  const bioSeen = new Set(); // each player gets one bio moment, the first time they step up
  const nextOf = (s) => { const pool = TM[s].filter((p) => !out[p.n]); const arr = pool.length ? pool : TM[s]; return arr[cursor[s]++ % arr.length]; };
  const podium = (s, r) => podiumOrder[s][(r - 1) % podiumOrder[s].length];
  const bestOf = (s) => [...TM[s]].filter((p) => !out[p.n]).sort((x, y) => finalPerformance(y, weights) - finalPerformance(x, weights))[0] || TM[s][0];
  const teamPerf = (s) => { const a = TM[s].filter((p) => !out[p.n]); const arr = a.length ? a : TM[s]; return arr.reduce((t, p) => t + finalPerformance(p, weights), 0) / arr.length; };
  const say = (r, side, player, type, text) => log.push({ side, round: r, player, type, text, raw: "pbp" });
  const crowd = (r, side) => log.push({ side, round: r, type: "crowd", text: ffPickOf(FF_CROWD), raw: "color" });
  const gaff = (p, s, r) => {
    if (rnd() >= catastropheChance(p, 20)) return false;
    box[p.n].fp -= 2;
    say(r, s, p.n, "gaff", `Oh no! ${p.n} ${ffPickOf(FF_GAFFS)}, and that is a -2 gaff!`);
    return true;
  };

  say(0, "A", null, "opening", `Welcome to Family Feud! I am your host, ${FF_HOST}, and tonight two families of five are playing for big points and a shot at Fast Money!`);
  say(0, "A", null, "opening", `Families, let's meet you! On the left, {A}! On the right, {B}! Big smiles, everybody, this is going to be fun!`);

  for (let r = 1; r <= 5; r++) {
    const mult = FF_MULT[r - 1], sudden = r === 5, limit = sudden ? 1 : 3;
    const board = ffPickQuestion(usedQ);
    const revealed = board.answers.map(() => false);
    const credit = [];
    let roundPts = 0;
    const qText = `We asked 100 people: ${board.q}`;

    // the host reads the question and the board sits waiting
    say(r, "A", null, "round start", sudden ? ffPickOf(FF_ROUND_LIGHTNING)(r, "A", mult, qText) : ffPickOf(FF_ROUND_OPEN)(r, "A", mult, qText));
    say(r, "A", null, "anticipation", ffPickOf(FF_ANTIC)(board.answers.length));

    // quiet: the steal line already carries the answer and the count, so the reveal only books it
    const reveal = (i, p, s, quiet) => {
      revealed[i] = true;
      const a = board.answers[i];
      roundPts += a.value * mult;
      box[p.n].answers++;
      box[p.n].fp += a.value / 10;
      credit.push({ p, fpv: a.value / 10 });
      const top = a.rank === 1;
      if (top) { box[p.n].topAnswers++; box[p.n].fp += 3; }
      if (quiet) return;
      const line = top ? ffPickOf(FF_TOP_LINES)(a.label, a.value) : a.value >= 20 ? ffPickOf(FF_BIG_LINES)(a.label, a.value) : a.value >= 8 ? ffPickOf(FF_MID_LINES)(a.label, a.value) : ffPickOf(FF_SMALL_LINES)(a.label, a.value);
      say(r, s, p.n, top ? "reveals the #1 answer" : "correct answer", `${p.n} says "${a.label}". ${line}`);
    };

    // the face-off: one podium player from each family, the first to buzz answers first
    const fa = podium("A", r), fb = podium("B", r);
    box[fa.n].faceoffs++; box[fb.n].faceoffs++;
    say(r, "A", null, "face-off call", ffPickOf(FF_CALL)(fa.n, fb.n));
    const pa = finalPerformance(fa, weights), pb = finalPerformance(fb, weights);
    const first = pa >= pb ? "A" : "B", second = opp(first);
    const fr = first === "A" ? fa : fb, sr = second === "A" ? fa : fb;
    say(r, first, fr.n, "buzz", ffPickOf(FF_BUZZ)(fr.n));
    const g1 = ffGuess(first === "A" ? pa : pb, board, revealed);
    let ctrl = first, decider = fr, ansIdx = g1.idx;
    if (g1.idx !== 0) {
      if (g1.idx < 0) say(r, first, fr.n, "face-off miss", `${fr.n} says "${g1.said}". Not on the board! ${sr.n}, you get a shot at this one!`);
      else say(r, first, fr.n, "face-off", `${fr.n} says "${g1.said}". Can ${sr.n} beat it?`);
      const g2 = ffGuess(first === "A" ? pb : pa, board, revealed);
      if (g2.idx >= 0) say(r, second, sr.n, "face-off", `${sr.n} says "${g2.said}". Higher or not? Let's check the board!`);
      else say(r, second, sr.n, "face-off miss", `${sr.n} says "${g2.said}". Not on the board!`);
      if (g2.idx >= 0 && (g1.idx < 0 || g2.idx < g1.idx)) { ctrl = second; decider = sr; ansIdx = g2.idx; }
      else { ctrl = first; decider = fr; ansIdx = g1.idx; }
      if (ctrl === second) say(r, second, sr.n, "face-off win", `${sr.n} gives the higher answer! {${second}}, you take control of this board!`);
      else say(r, first, fr.n, "face-off win", `${fr.n} holds the higher answer! {${first}}, you take control of this board!`);
    }
    box[decider.n].faceoffsWon++; box[decider.n].fp += 2;
    if (ansIdx >= 0) reveal(ansIdx, decider, ctrl);

    // Play or Pass: the family in control decides who answers the board this round
    const playing = rnd() < 0.8 ? ctrl : opp(ctrl);
    if (playing === ctrl) say(r, ctrl, null, "play", `{${ctrl}}, you have control! You want to PLAY this one? Let's go! {${ctrl}} is answering the board!`);
    else say(r, ctrl, null, "pass", `{${ctrl}} says PASS! {${opp(ctrl)}}, the board is yours. Let's see what you've got!`);

    // playing the board: take turns down the line, no consulting, three strikes ends it
    let strikes = 0, steps = 0;
    while (strikes < limit && revealed.some((x) => !x) && steps < 40) {
      steps++;
      const rep = nextOf(playing);
      if (gaff(rep, playing, r)) continue;
      if (!bioSeen.has(rep.n)) {
        bioSeen.add(rep.n);
        const b = ffBio(rep.n);
        if (b) say(r, playing, rep.n, "bio", `A little about ${rep.n}, folks: ${b}`);
      }
      say(r, playing, rep.n, "turn", ffPickOf(FF_TURN)(rep.n));
      const g = ffGuess(finalPerformance(rep, weights), board, revealed);
      if (g.idx >= 0) reveal(g.idx, rep, playing);
      else {
        strikes++; box[rep.n].strikes++; box[rep.n].fp -= 2;
        say(r, playing, rep.n, `strike ${strikes}`, `${ffPickOf(FF_MISS_LINES)(rep.n, g.said)} Strike ${strikes}, -2.`);
        if (!sudden && strikes <= 2) say(r, playing, null, "strike state", FF_STRIKE_STATE[strikes - 1]);
        if (rnd() < 0.5) crowd(r, playing);
      }
    }

    // the steal: if the playing family runs out of strikes, the other family huddles for one consensus answer
    let roundWinner = playing;
    if (!revealed.every((x) => x) && strikes >= limit) {
      const stealSide = opp(playing);
      const stealer = bestOf(stealSide);
      box[stealer.n].stealTries++;
      say(r, stealSide, null, "steal call", ffPickOf(FF_STEAL_CALL)(playing, stealSide));
      say(r, stealSide, null, "huddle", ffPickOf(FF_HUDDLE_LINES)(stealSide));
      const g = ffGuess(teamPerf(stealSide), board, revealed);
      if (g.idx >= 0) {
        reveal(g.idx, stealer, stealSide, true);
        box[stealer.n].steals++;
        TM[stealSide].forEach((p) => { box[p.n].fp += 3; });
        roundWinner = stealSide;
        say(r, stealSide, stealer.n, "steals the round", ffPickOf(FF_STEAL_OK)(stealSide, stealer.n, g.said, board.answers[g.idx].value));
      } else {
        say(r, stealSide, null, "steal attempt fails", ffPickOf(FF_STEAL_FAIL)(stealSide, playing, g.said));
      }
    }

    pts[roundWinner] += roundPts;
    wins[roundWinner]++;
    say(r, roundWinner, null, "round won", ffPickOf(FF_ROUND_END)(r, roundWinner, roundPts, pts.A, pts.B));
    if (rnd() < 0.35) log.push({ side: roundWinner, round: r, type: "color", text: ffPickOf(FF_COLOR), raw: "color" });
    crowd(r, roundWinner);
  }

  // the family in front after the regular rounds advances to Fast Money
  const champ = pts.A !== pts.B ? (pts.A > pts.B ? "A" : "B") : (rnd() < 0.5 ? "A" : "B");
  const fmPool = [...TM[champ]].filter((p) => !out[p.n]).sort((x, y) => finalPerformance(y, weights) - finalPerformance(x, weights));
  const fm2 = fmPool[0] || TM[champ][0]; // answers first, the other player leaves the stage
  const fm1 = fmPool[1] || TM[champ][1] || fm2;
  say(6, champ, null, "fast money", `Fast Money time! {${champ}} is in front, so ${fm2.n} and ${fm1.n}, you are going to the bonus round! ${fm1.n}, step off the stage and put those headphones on!`);

  // five questions: the first player answers all five in twenty seconds, then the second answers the same five in twenty five, without repeats
  const boards = [];
  for (let k = 0; k < 5; k++) boards.push(ffPickQuestion(usedQ));
  const used = boards.map(() => null);
  const fm2Vals = [], fm1Vals = [];
  for (let k = 0; k < 5; k++) {
    const bd = boards[k];
    say(6, champ, null, "fast money question", `Fast Money question ${k + 1}: We asked 100 people: ${bd.q}`);
    const g = ffGuess(finalPerformance(fm2, weights), bd, bd.answers.map(() => false), 0.6);
    used[k] = g.idx;
    const v = g.idx >= 0 ? bd.answers[g.idx].value : 0;
    fm2Vals.push(v);
    box[fm2.n].fp += v / 10; box[fm2.n].fastPts += v;
    say(6, champ, fm2.n, "fast money answer", g.idx >= 0 ? `${fm2.n} says "${g.said}". Survey says... ${ffN(v)} said it!` : `${fm2.n} says "${g.said}". Survey says... no! Strike, and nothing for that one.`);
  }
  say(6, champ, fm1.n, "fast money switch", `${fm1.n}, come on back! Same five questions, twenty five seconds, and you cannot repeat anything ${fm2.n} said!`);
  for (let k = 0; k < 5; k++) {
    const bd = boards[k];
    say(6, champ, null, "fast money question", `Question ${k + 1}, ${fm1.n}: We asked 100 people: ${bd.q}`);
    const unavailable = bd.answers.map((_, i) => i === used[k]);
    const g = ffGuess(finalPerformance(fm1, weights), bd, unavailable, 0.7);
    const v = g.idx >= 0 ? bd.answers[g.idx].value : 0;
    fm1Vals.push(v);
    box[fm1.n].fp += v / 10; box[fm1.n].fastPts += v;
    say(6, champ, fm1.n, "fast money answer", g.idx >= 0 ? `${fm1.n} says "${g.said}". Survey says... ${ffN(v)} said it!` : `${fm1.n} says "${g.said}". Survey says... no! Nothing for that one.`);
  }
  const fmTotal = fm2Vals.reduce((s, x) => s + x, 0) + fm1Vals.reduce((s, x) => s + x, 0);
  const grand = fmTotal >= 200;
  if (grand) TM[champ].forEach((p) => { box[p.n].fp += 10; });
  say(6, champ, null, "fast money total", `That is the Fast Money board, and the total is ${fmTotal} survey points. ${grand ? "Two hundred or more! Grand prize, and every member of the family gets +10!" : "Just short of two hundred. No grand prize tonight, but what a game!"}`);
  say(6, champ, null, "closing", `That is Family Feud! Family points: {A} ${pts.A}, {B} ${pts.B}. Thanks for playing, {A} and {B}, and we will see you next time!`);

  finishBox(box, roster);
  const fa2 = fpSum(box, teamA), fb2 = fpSum(box, teamB);
  return {
    box, log, winnerTeam: champ, scoreA: fa2, scoreB: fb2,
    columns: [{ k: "faceoffs", label: "Face-offs", tip: "Face-offs played at the podium, one per member" }, { k: "faceoffsWon", label: "FO won", tip: "Face-offs won, +2 FP each" }, { k: "answers", label: "Answers", tip: "Board answers found, survey points / 10" }, { k: "topAnswers", label: "Top ans.", tip: "#1 answers, +3 FP each" }, { k: "strikes", label: "Strikes", tip: "Strikes, -2 FP each" }, { k: "steals", label: "Steals", tip: "Steals, +3 FP to every family member" }, { k: "fastPts", label: "Fast $", tip: "Fast Money survey points" }],
    teamStats: { A: [{ label: "Round wins", value: wins.A }, { label: "Family points", value: pts.A }], B: [{ label: "Round wins", value: wins.B }, { label: "Family points", value: pts.B }] },
    resultLine: `Round wins: ${wins.A} to ${wins.B}. Family points: ${pts.A} to ${pts.B}. Fast Money: ${fmTotal}`,
    scoringKey: [{ label: "Board answer, survey points / 10", pts: "0.1-4.0" }, { label: "Face-off control, fast buzz in", pts: 2 }, { label: "Steal, blanket points to the stealing family", pts: 3 }, { label: "Fast Money answer, survey points / 10", pts: "0-4.0" }, { label: "Fast Money 200 or more, whole family", pts: 10 }, { label: "Strike, wrong answer or X", pts: -2 }, { label: "Gaff", pts: -2 }, { label: "Participation", pts: "1.0-3.0" }],
  };
}

const GUTS_COLUMNS = [
  { k: "event", label: "Event", tip: "The event this competitor ran" }, { k: "result", label: "Result", tip: "W = won the round, L = lost, C = Aggro Crag" },
  { k: "time", label: "Time (s)", tip: "Finish time, lower is better" }, { k: "timeBonus", label: "Time bonus", tip: "0.1 FP per second left on the clock" },
  { k: "eventWin", label: "Event win", tip: "+5 FP for winning the event" }, { k: "actuators", label: "Actuators", tip: "Aggro Crag actuators activated (of 8), +1 FP each" },
  { k: "teamWin", label: "Team win", tip: "+5 FP if your team wins the match on team points" }, { k: "penalty", label: "Catastrophe", tip: "-3 FP" },
  { k: "participation", label: "Part.", tip: "+3 FP for taking part" },
];

function gutsEventScore(p, w) {
  let s = 0;
  Object.entries(w).forEach(([k, mult]) => { s += (p[k] || 0) * mult; });
  return s + luckShift(p.lk) * 9 + rnd() * 7;
}
// Each side has five competitors, run in selection order. Rounds 1-4 each draw one event; competitor i of
// each side meets the other side's competitor i in that event. Round 5 is the Aggro Crag. Every member runs once.
// Team points: round winner side 300, loser side 200; Aggro Crag winner side 725, loser side 550.
// Fantasy points: time bonus 0.1 per second left on the event clock; event win +5; team win +5 (match won on team points);
// catastrophe -3; participation +3; actuators activated +1 each (Aggro Crag has 8 actuators, the last at the peak).
const GUTS_CLOCK = 120, GUTS_CRAG_CLOCK = 180, GUTS_ACTUATORS = 8;
const GUTS_TEAM_PTS = { round: [300, 200], crag: [725, 550] };
function simGuts(teamA5, teamB5, duration) {
  const roster = [...teamA5, ...teamB5];
  const box = newBox(roster, { event: "—", result: "—", time: 0, timeBonus: 0, eventWin: 0, actuators: 0, teamWin: 0, penalty: 0, participation: 3 });
  const log = [];
  const teamPts = { A: 0, B: 0 };
  let winsA = 0, winsB = 0;
  const drawn = GUTS_POOLS.map((pool) => pool[Math.floor(rnd() * pool.length)]);
  const sideOf = sideOfFn(teamA5);
  const timeOf = (score) => r1(clamp(95 - score * 1.4 + rnd() * 1.5, 24, 130));
  drawn.forEach((ev, i) => {
    const a = teamA5[i], b = teamB5[i];
    if (!a || !b) return;
    let sa = gutsEventScore(a, ev.w), sb = gutsEventScore(b, ev.w);
    let cat = null;
    [[a, "A"], [b, "B"]].forEach(([p]) => { if (!cat && rnd() < catastropheChance(p, 5)) cat = p; });
    if (cat === a) sa = -999; if (cat === b) sb = -999;
    const aWins = sa > sb;
    const winner = aWins ? a : b, loser = aWins ? b : a;
    const ws = sideOf(winner), ls = sideOf(loser);
    const tw = timeOf(aWins ? sa : sb), tl = cat === loser ? 0 : timeOf(aWins ? sb : sa);
    const bonus = (t) => (t > 0 && t <= GUTS_CLOCK ? r1(0.1 * (GUTS_CLOCK - t)) : 0);
    const bw = box[winner.n], bl = box[loser.n];
    bw.event = `R${i + 1}: ${ev.n}`; bl.event = `R${i + 1}: ${ev.n}`;
    bw.result = "W"; bl.result = "L";
    bw.time = tw; bl.time = cat === loser ? 0 : tl;
    bw.timeBonus = bonus(tw); bl.timeBonus = bonus(bl.time);
    bw.eventWin = 5;
    teamPts[ws] += GUTS_TEAM_PTS.round[0]; teamPts[ls] += GUTS_TEAM_PTS.round[1];
    if (aWins) winsA++; else winsB++;
    if (cat) {
      const c = markCatastrophe(box, cat, "crashes out of the event and has to be helped off the course", 3);
      log.push({ round: i + 1, event: ev.n, eventDesc: ev.d, side: ws, player: winner.n, loser: loser.n, catastrophe: cat.n, type: "catastrophe",
        text: `Round ${i + 1} — ${ev.n}: DISASTER — ${cat.n} ${c ? c.text : "crashes out"}! (-3 fantasy points). ${winner.n} wins the round for {${ws}} in ${tw} seconds; {${ws}} takes ${GUTS_TEAM_PTS.round[0]} team points and {${ls}} takes ${GUTS_TEAM_PTS.round[1]}.` });
    } else {
      const margin = r1(Math.abs(tl - tw));
      const closeness = margin < 1.5 ? "in a photo finish" : margin > 9 ? "in a runaway" : "by a clear margin";
      log.push({ round: i + 1, event: ev.n, eventDesc: ev.d, side: ws, player: winner.n, loser: loser.n, closeness, winnerTime: tw, loserTime: tl,
        type: `Round ${i + 1} — ${ev.n}: ${winner.n} beats ${loser.n} ${closeness}`,
        text: `Round ${i + 1} — ${ev.n}: ${winner.n} beats ${loser.n} ${closeness}, ${tw} seconds to ${tl}. {${ws}} takes ${GUTS_TEAM_PTS.round[0]} team points and {${ls}} takes ${GUTS_TEAM_PTS.round[1]}.` });
    }
  });
  // Round 5: the Aggro Crag, climbed by the fifth selected competitor of each side
  const cragA = teamA5[4] || teamA5[teamA5.length - 1], cragB = teamB5[4] || teamB5[teamB5.length - 1];
  const cA = cragA.st * 1.2 + cragA.dx * 1.0 + cragA.co * 0.8 + luckShift(cragA.lk) * 12 + rnd() * 9;
  const cB = cragB.st * 1.2 + cragB.dx * 1.0 + cragB.co * 0.8 + luckShift(cragB.lk) * 12 + rnd() * 9;
  const crashA = rnd() < catastropheChance(cragA, 1), crashB = rnd() < catastropheChance(cragB, 1);
  const aClimbs = !crashA && (crashB || cA > cB);
  const cw = aClimbs ? cragA : cragB, cl = aClimbs ? cragB : cragA;
  const ws5 = sideOf(cw), ls5 = sideOf(cl);
  const t5w = r1(80 + rnd() * 30);
  const bw5 = box[cw.n], bl5 = box[cl.n];
  bw5.actuators = GUTS_ACTUATORS; bw5.timeBonus = r1(0.1 * Math.max(0, GUTS_CRAG_CLOCK - t5w));
  bw5.time = t5w; bw5.eventWin += 5;
  bw5.result = bw5.result === "W" ? "W+C" : "C"; bl5.result = bl5.result === "L" ? "L+C" : "C-";
  bw5.event = (bw5.event !== "—" ? bw5.event + " | " : "") + "Aggro Crag";
  bl5.event = (bl5.event !== "—" ? bl5.event + " | " : "") + "Aggro Crag";
  bl5.actuators = Math.max(0, GUTS_ACTUATORS - 1 - Math.floor(rnd() * 4));
  teamPts[ws5] += GUTS_TEAM_PTS.crag[0]; teamPts[ls5] += GUTS_TEAM_PTS.crag[1];
  if (ws5 === "A") winsA++; else winsB++;
  const crashNote = crashA || crashB ? ` ${(crashA ? cragA : cragB).n} crashes on the rock and is out of the climb.` : "";
  if (crashA || crashB) markCatastrophe(box, crashA ? cragA : cragB, "crashes on the Aggro Crag and drops out", 3);
  log.push({ round: 5, event: "The Aggro Crag", eventDesc: "The final climb up the glowing, smoking, radical rock itself", side: ws5, player: cw.n, loser: cl.n, winnerTime: t5w, loserActuators: bl5.actuators,
    type: `Round 5 — The Aggro Crag: ${cw.n} reaches the peak ahead of ${cl.n}`,
    text: `Round 5 — The Aggro Crag: ${cw.n} activates all ${GUTS_ACTUATORS} actuators, including the final one at the peak, in ${t5w} seconds and takes ${GUTS_TEAM_PTS.crag[0]} team points for {${ws5}}. ${cl.n} activates ${bl5.actuators} of ${GUTS_ACTUATORS} and {${ls5}} takes ${GUTS_TEAM_PTS.crag[1]}.${crashNote}` });
  // match result on team points, ties go to the side that won the Crag
  if (teamPts.A !== teamPts.B) teamPts.A > teamPts.B ? roster.forEach(() => {}) : null;
  const winnerTeam = teamPts.A !== teamPts.B ? (teamPts.A > teamPts.B ? "A" : "B") : ws5;
  teamA5.forEach((p) => { if (winnerTeam === "A") box[p.n].teamWin = 5; });
  teamB5.forEach((p) => { if (winnerTeam === "B") box[p.n].teamWin = 5; });
  roster.forEach((p) => {
    const b = box[p.n];
    b.fp = r1(b.timeBonus + b.eventWin + b.teamWin + (b.penalty || 0) + b.participation + b.actuators);
  });
  finishBox(box, roster);
  return {
    box, log, winsA, winsB, cragWinner: cw.n, winnerTeam, teamPts, scoreA: fpSum(box, teamA5), scoreB: fpSum(box, teamB5), eventsDrawn: drawn.map((d) => d.n).concat(["The Aggro Crag"]),
    columns: GUTS_COLUMNS, teamStats: { A: [{ label: "Team points", value: teamPts.A }, { label: "Rounds won", value: winsA }], B: [{ label: "Team points", value: teamPts.B }, { label: "Rounds won", value: winsB }] },
    resultLine: `Team points ${teamPts.A} to ${teamPts.B} — Aggro Crag champion: ${cw.n}`,
    scoringKey: [{ label: "Time bonus (0.1 per second left on the clock)", pts: "0.1/s" }, { label: "Event win", pts: 5 }, { label: "Team win", pts: 5 },
      { label: "Catastrophe", pts: -3 }, { label: "Participation", pts: 3 }, { label: "Actuator activated (Aggro Crag, 8 total)", pts: 1 }],
  };
}

// ============================= TRIVIA TITANS =============================
// Scoring: correct answer +3; difficult answer +5; streak +3 (every 3rd in a row); bonus round +10
const TRIVIA_CATS = ["history", "science", "mythology", "pop culture", "geography", "fandom lore", "literature", "technology"];
function simTrivia(teamA, teamB, duration) {
  const questions = duration === "short" ? 12 : duration === "long" ? 30 : 20;
  const roster = [...teamA, ...teamB];
  const box = newBox(roster, { answered: 0, correct: 0, wrong: 0, diffCorrect: 0, diffAsked: 0, bestStreak: 0, streakBonus: 0, bonusRound: 0, accuracy: 0, avgBuzz: 0 });
  const streak = {}, buzzSum = {}; roster.forEach((p) => { streak[p.n] = 0; buzzSum[p.n] = 0; });
  let correctA = 0, correctB = 0;
  const log = [];
  const idx = { A: 0, B: 0 };
  for (let q = 0; q < questions; q++) {
    const difficult = rnd() < 0.25;
    const category = TRIVIA_CATS[Math.floor(rnd() * TRIVIA_CATS.length)];
    ["A", "B"].forEach((side) => {
      const panel = side === "A" ? teamA : teamB;
      const ans = rnd() < 0.7 ? panel[idx[side]++ % panel.length] : weightedPick(panel, (p) => p.it + p.wi + 2);
      const b = box[ans.n];
      b.answered++; if (difficult) b.diffAsked++;
      const buzz = r1(clamp(8 - (ans.it + ans.wi) / 6 + rnd() * 3, 0.8, 9.5)); buzzSum[ans.n] += buzz;
      let prob = 0.4 + (ans.it * 0.7 + ans.wi * 0.3 - 15) / 45 + luckShift(ans.lk) * 0.15;
      if (difficult) prob -= 0.15;
      if (rnd() < clamp(prob, 0.05, 0.9)) {
        b.correct++; streak[ans.n]++; b.bestStreak = Math.max(b.bestStreak, streak[ans.n]);
        let pts = difficult ? 5 : 3; if (difficult) b.diffCorrect++;
        let streakHit = false;
        if (streak[ans.n] >= 3 && streak[ans.n] % 3 === 0) { pts += 3; b.streakBonus++; streakHit = true; }
        b.fp += pts;
        if (side === "A") correctA++; else correctB++;
        log.push({ side, type: "correct", player: ans.n, difficult, streakHit, category, question: q + 1, nth: b.correct, runFp: r1(b.fp), buzzSeconds: buzz,
          text: `Question ${q + 1} (${category}${difficult ? ", a DIFFICULT one" : ""}): ${ans.n} buzzes in after ${buzz} seconds and gets it RIGHT (+${pts}${streakHit ? ", streak bonus included" : ""}). That is correct answer number ${b.correct} for ${ans.n}.` });
      } else {
        b.wrong++; streak[ans.n] = 0;
        log.push({ side, type: "wrong", player: ans.n, difficult, category, question: q + 1, buzzSeconds: buzz, text: `Question ${q + 1} (${category}${difficult ? ", a DIFFICULT one" : ""}): ${ans.n} buzzes in after ${buzz} seconds and misses it.` });
      }
    });
  }
  const leadingSide = correctA === correctB ? (rnd() < 0.5 ? "A" : "B") : correctA > correctB ? "A" : "B";
  const panel = leadingSide === "A" ? teamA : teamB;
  const closer = weightedPick(panel, (p) => p.it + p.wi + p.lk);
  const bonusProb = 0.5 + (closer.it + closer.wi - 22) / 60 + luckShift(closer.lk) * 0.2;
  const bonusWon = rnd() < clamp(bonusProb, 0.2, 0.85);
  let winner;
  if (bonusWon) { box[closer.n].fp += 10; box[closer.n].bonusRound = 1; winner = leadingSide; } else winner = leadingSide === "A" ? "B" : "A";
  log.push({ side: leadingSide, type: "bonusRound", player: closer.n, won: bonusWon, text: `BONUS ROUND: ${closer.n} steps up for the winner-take-all question and ${bonusWon ? "NAILS it (+10), sealing the win for {" + leadingSide + "}" : "BLOWS it, handing the win to the other side"}.` });
  roster.forEach((p) => {
    const b = box[p.n];
    b.accuracy = b.answered ? Math.round((b.correct / b.answered) * 100) : 0;
    b.avgBuzz = b.answered ? r1(buzzSum[p.n] / b.answered) : 0;
    if (!b.catastrophe && rnd() < catastropheChance(p, 1) * 0.3) markCatastrophe(box, p, "has a total on-stage meltdown and storms off the set");
  });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  return {
    box, correctA, correctB, winner, winnerTeam: winner, log, scoreA: fa, scoreB: fb,
    columns: [{ k: "answered", label: "Asked", tip: "Questions answered" }, { k: "correct", label: "Right", tip: "Correct answers, +3 FP each" }, { k: "wrong", label: "Wrong", tip: "Missed answers" }, { k: "diffCorrect", label: "Hard ✓", tip: "Difficult answers correct, +5 FP each" }, { k: "diffAsked", label: "Hard asked", tip: "Difficult questions faced" }, { k: "accuracy", label: "Acc%", tip: "Accuracy" }, { k: "bestStreak", label: "Best streak", tip: "Longest run of correct answers" }, { k: "streakBonus", label: "Streak bonus", tip: "+3 FP for every third in a row" }, { k: "avgBuzz", label: "Avg buzz (s)", tip: "Average time to buzz in" }, { k: "bonusRound", label: "Bonus", tip: "Bonus round won, +10 FP" }, { k: "participation", label: "Part.", tip: "Participation credit" }],
    teamStats: { A: [{ label: "Correct", value: correctA }], B: [{ label: "Correct", value: correctB }] }, resultLine: `Correct answers: ${correctA} to ${correctB}; bonus round ${bonusWon ? "won" : "lost"} by ${closer.n}`,
    scoringKey: [{ label: "Correct answer", pts: 3 }, { label: "Difficult answer", pts: 5 }, { label: "Streak (every 3rd in a row)", pts: 3 }, { label: "Bonus round", pts: 10 }, { label: "Participation", pts: "1.0-3.0" }, { label: "Catastrophe (meltdown)", pts: "-5 to -14" }],
  };
}

// ============================= BATTLE ROYALE (squad based) =============================
// Teammates fight together and never target each other on purpose. Rare exceptions: accidental friendly fire,
// and (very rarely) a genuinely treacherous character turning on their own squad.
// Scoring: damage +1 per hit; elimination +10; assist +2; loot +2; final 5 +10; final 3 +15; victory +25; friendly fire -5
function betrayalChance(p) {
  const treachery = (20 - p.wi) * 0.5 + (20 - p.ch) * 0.5 + p.at * 0.2;
  return Math.max(0, Math.min(0.02, (treachery - 14) / 300));
}
const BR_COLUMNS = [
  { k: "hits", label: "Hits", tip: "Damaging hits landed, +1 FP each" }, { k: "dmgDealt", label: "Dmg+", tip: "Damage dealt" }, { k: "dmgTaken", label: "Dmg-", tip: "Damage taken" },
  { k: "elims", label: "Elims", tip: "Eliminations, +10 FP each" }, { k: "teamElims", label: "Enemy elims", tip: "Eliminations of opposing squad members" }, { k: "assists", label: "Ast", tip: "Assists, +2 FP each" },
  { k: "loot", label: "Loot", tip: "Supply drops, +2 FP each" }, { k: "friendlyFire", label: "FF", tip: "Accidental friendly-fire eliminations, -5 FP each" }, { k: "betrayals", label: "Betrayals", tip: "Intentional squad betrayals" },
  { k: "zoneDmg", label: "Zone dmg", tip: "Damage taken from the closing zone" }, { k: "roundOut", label: "Out rd", tip: "Round eliminated (0 = survived)" }, { k: "place", label: "Place", tip: "Final placement (final 5 +10, final 3 +15, victory +25)" },
  { k: "participation", label: "Part.", tip: "Participation credit" },
];
function simBattleRoyaleOld(teamA11, teamB11, duration) {
  const rounds = duration === "short" ? 10 : duration === "long" ? 22 : 15;
  const all = [...teamA11, ...teamB11];
  const sideOf = sideOfFn(teamA11);
  const box = newBox(all, { hits: 0, dmgDealt: 0, dmgTaken: 0, elims: 0, teamElims: 0, assists: 0, loot: 0, friendlyFire: 0, betrayals: 0, zoneDmg: 0, roundOut: 0, place: 0 });
  const hp = {}, alive = {}, lastHit = {};
  all.forEach((p) => { hp[p.n] = 55 + p.co * 2.5; alive[p.n] = true; lastHit[p.n] = []; });
  const log = [];
  const eliminatedOrder = [];
  const living = (s) => all.filter((p) => alive[p.n] && (!s || sideOf(p) === s));
  function eliminate(victim, round, how) { alive[victim.n] = false; box[victim.n].roundOut = round; eliminatedOrder.push(victim.n); }
  let round = 0;
  while (round < rounds) {
    round++;
    if (living("A").length === 0 || living("B").length === 0) break;
    const order = [...living()].sort(() => rnd() - 0.5);
    order.forEach((att) => {
      if (!alive[att.n]) return;
      const myS = sideOf(att), enS = myS === "A" ? "B" : "A";
      const enemies = living(enS), allies = living(myS).filter((p) => p.n !== att.n);
      if (!enemies.length) return;
      const b = box[att.n];
      if (rnd() < catastropheChance(att, rounds)) {
        const c = markCatastrophe(box, att, "triggers their own trap and is taken out in a freak catastrophe");
        eliminate(att, round); log.push({ side: myS, round, type: "catastrophe", player: att.n, text: `Round ${round}: DISASTER — ${att.n} ${c.text} (${c.penalty} fantasy points).` });
        return;
      }
      if (rnd() < 0.12) {
        const heal = 12 + Math.floor(rnd() * 14);
        hp[att.n] = Math.min(55 + att.co * 2.5, hp[att.n] + heal); b.loot++; b.fp += 2;
        if (rnd() < 0.5) log.push({ side: myS, round, type: "loot", player: att.n, nth: b.loot, runFp: r1(b.fp), text: `Round ${round}: ${att.n} secures a supply drop (+2) and patches up. That is loot haul number ${b.loot} for ${att.n}.` });
        return;
      }
      const betray = allies.length > 0 && rnd() < betrayalChance(att);
      const misfire = !betray && allies.length > 0 && rnd() < 0.025;
      const pool = betray || misfire ? allies : enemies;
      const target = weightedPick(pool, (t) => 1 / (Math.max(1, hp[t.n]) * 0.03 + 1));
      const perf = finalPerformance(att, { str: 20, con: 20, dex: 20, wis: 10, int: 10, cha: 0, lck: 20 });
      const hit = betray || misfire || rnd() < clamp(0.62 + (perf - 11) / 28, 0.3, 0.92);
      if (!hit) return;
      const dmg = misfire ? 12 : Math.max(5, Math.round(perf * 1.6 + rnd() * 12));
      hp[target.n] -= dmg; b.dmgDealt += dmg; box[target.n].dmgTaken += dmg;
      lastHit[target.n].push({ n: att.n, r: round });
      if (!betray && !misfire) { b.hits++; b.fp += 1; }
      if (hp[target.n] > 0) return;
      eliminate(target, round);
      b.elims++;
      if (betray) {
        b.betrayals++; b.fp += 10;
        log.push({ side: myS, round, type: "BETRAYAL", player: att.n, victim: target.n, betrayal: true, text: `Round ${round}: BETRAYAL — ${att.n} turns on their own squad and eliminates ${target.n}!` });
      } else if (misfire) {
        b.friendlyFire++; b.fp -= 5;
        log.push({ side: myS, round, type: "accidentally friendly fire", player: att.n, victim: target.n, accidental: true, text: `Round ${round}: chaos in the crossfire — ${att.n} accidentally takes out teammate ${target.n} (-5).` });
      } else {
        b.teamElims++; b.fp += 10;
        const helpers = [...new Set(lastHit[target.n].filter((h) => h.n !== att.n && round - h.r <= 2 && alive[h.n] && sideOf(all.find((p) => p.n === h.n)) === myS).map((h) => h.n))];
        let ht = "";
        if (helpers.length) { const h = helpers[0]; box[h].assists++; box[h].fp += 2; ht = `, with squadmate ${h} credited for the assist`; }
        log.push({ side: myS, round, type: "elimination", player: att.n, victim: target.n, assist: helpers[0] || null, nth: b.elims, runFp: r1(b.fp),
          text: `Round ${round}: ${att.n} eliminates ${target.n}${ht}. That is elimination number ${b.elims} for ${att.n}; ${living("A").length} left for {A}, ${living("B").length} for {B}.` });
      }
    });
    // the closing zone hurts everyone after the midpoint
    if (round > rounds * 0.5) {
      const zd = 3 + Math.floor((round - rounds * 0.5) * 1.4);
      living().forEach((p) => {
        hp[p.n] -= zd; box[p.n].dmgTaken += zd; box[p.n].zoneDmg += zd;
        if (hp[p.n] <= 0) { eliminate(p, round); log.push({ side: sideOf(p), round, type: "zone", player: p.n, text: `Round ${round}: the closing zone claims ${p.n}, who is eliminated by the storm.` }); }
      });
    }
  }
  const aLeft = living("A"), bLeft = living("B");
  const survivors = living().sort((a, b) => hp[b.n] - hp[a.n]).map((p) => p.n);
  const finishOrder = [...survivors, ...[...eliminatedOrder].reverse()];
  finishOrder.forEach((n, i) => {
    const place = i + 1; box[n].place = place;
    if (place <= 5) box[n].fp += 10; if (place <= 3) box[n].fp += 15; if (place === 1) box[n].fp += 25;
  });
  let winnerTeam = aLeft.length > bLeft.length ? "A" : bLeft.length > aLeft.length ? "B" : null;
  if (!winnerTeam) {
    const ha = aLeft.reduce((s, p) => s + hp[p.n], 0), hb = bLeft.reduce((s, p) => s + hp[p.n], 0);
    winnerTeam = ha >= hb ? "A" : "B";
  }
  const winSquad = winnerTeam === "A" ? teamA11 : teamB11;
  winSquad.forEach((p) => { box[p.n].fp += 10 / winSquad.length; });
  all.forEach((p) => { if (box[p.n].catastrophe) { /* penalty already applied at the moment it happened */ } });
  log.push({ side: winnerTeam, type: "squad victory", player: null, text: `SQUAD VICTORY: {${winnerTeam}} holds the field with ${Math.max(aLeft.length, bLeft.length)} still standing; ${finishOrder[0]} is the last one up.` });
  finishBox(box, all);
  const fa = fpSum(box, teamA11), fb = fpSum(box, teamB11);
  const tsOf = (team, left) => [{ label: "Survivors", value: `${left.length}/${team.length}` }, { label: "Enemy elims", value: team.reduce((s, p) => s + box[p.n].teamElims, 0) }, { label: "Damage dealt", value: team.reduce((s, p) => s + box[p.n].dmgDealt, 0) }, { label: "Friendly fire", value: team.reduce((s, p) => s + box[p.n].friendlyFire, 0) }];
  return {
    box, log, finishOrder, scoreA: fa, scoreB: fb, champion: finishOrder[0], winnerTeam, survivorsA: aLeft.length, survivorsB: bLeft.length,
    columns: BR_COLUMNS, teamStats: { A: tsOf(teamA11, aLeft), B: tsOf(teamB11, bLeft) }, resultLine: `Survivors: ${aLeft.length} to ${bLeft.length} — last standing: ${finishOrder[0]}`,
    scoringKey: [{ label: "Damaging hit", pts: 1 }, { label: "Elimination", pts: 10 }, { label: "Assist", pts: 2 }, { label: "Loot / supply drop", pts: 2 }, { label: "Final 5", pts: 10 }, { label: "Final 3", pts: 15 }, { label: "Victory (last standing)", pts: 25 }, { label: "Squad victory (split)", pts: 10 }, { label: "Friendly fire", pts: -5 }, { label: "Participation", pts: "1.0-3.0" }, { label: "Catastrophe", pts: "-5 to -14" }],
  };
}

// ============================= BATTLE OF THE BANDS =============================
// Scored across Musical Talent, Appearance and Wow Factor plus a band-chemistry modifier across all 7 roles.
// Scoring: flawless performance +3; missed note -1; technical failure -3; lucky memorable moment +2; chemistry +4 / +5 / -3; judge win +10; crowd favorite +5
function simBattleOfTheBandsOld(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB];
  const box = newBox(roster, { role: "", genre: "", musicalTalent: 0, appearance: 0, wowFactor: 0, setScore: 0, flawless: 0, missedNotes: 0, gearFailures: 0, improv: 0, showstoppers: 0, crowdFav: 0 });
  const log = [];
  const chem = {};
  function playSet(team, side) {
    const roles = assignBandRoles(team);
    const entries = Object.entries(roles);
    let total = 0, mvp = null, mvpScore = -Infinity;
    const genres = [];
    entries.forEach(([roleKey, p]) => {
      const roleLabel = BAND_ROLES.find((r) => r.key === roleKey).label;
      const talent = finalPerformance(p, weights);
      const appearance = (p.ch * 0.6 + p.lk * 0.4) / 4 + (rnd() - 0.5) * 3;
      const wow = luckShift(p.lk) * 8 + (rnd() < 0.15 ? 10 : 0);
      const genre = musicalGenreOf(p);
      genres.push(genre);
      const b = box[p.n];
      b.role = roleLabel; b.genre = genre; b.musicalTalent = r1(talent); b.appearance = r1(appearance); b.wowFactor = r1(wow);
      const combined = talent + appearance + wow;
      b.setScore = r1(combined);
      total += combined;
      if (combined > mvpScore) { mvpScore = combined; mvp = p; }
      const look = appearance > 6 ? "looking absolutely iconic up there" : appearance < 2 ? "with a stage look that is not landing" : "in decent stage form";
      if (rnd() < catastropheChance(p, 1) * 0.6) {
        const c = markCatastrophe(box, p, "freezes solid mid-song and walks off the stage");
        log.push({ side, player: p.n, role: roleLabel, genre, look, moment: "freezes solid mid-song and walks off the stage", crowd: "stunned silence", type: "catastrophe", text: `${p.n} on ${roleLabel}: DISASTER — ${c.text}! (${c.penalty} fantasy points)` });
        return;
      }
      if (talent > 16) {
        b.fp += 3; b.flawless++;
        log.push({ side, player: p.n, role: roleLabel, genre, look, moment: `rips a flawless ${genre} ${roleLabel} part`, crowd: "crowd is losing it", type: `${roleLabel} delivers a flawless ${genre} segment, ${look}`, text: `${p.n} on ${roleLabel}: a flawless ${genre} part (+3), ${look}. Talent rating ${r1(talent)}.` });
      } else if (talent < 4) {
        b.fp -= 1; b.missedNotes++;
        log.push({ side, player: p.n, role: roleLabel, genre, look, moment: `clams a note on the ${roleLabel} part`, crowd: "audience winces", type: `${roleLabel} misses a note, ${look}`, text: `${p.n} on ${roleLabel}: clams a note (-1), ${look}. Talent rating ${r1(talent)}.` });
      } else {
        log.push({ side, player: p.n, role: roleLabel, genre, look, moment: `holds down a steady ${genre} ${roleLabel} part`, crowd: "crowd nodding along", type: `${roleLabel} plays a steady ${genre} part, ${look}`, text: `${p.n} on ${roleLabel}: a steady ${genre} part, ${look}. Talent rating ${r1(talent)}.` });
      }
      if (wow > 12) { b.showstoppers++; log.push({ side, player: p.n, role: roleLabel, moment: "pulls off a jaw-dropping showstopper move mid-song", crowd: "place goes nuts", type: `${roleLabel} pulls off a huge wow-factor moment`, text: `${p.n} on ${roleLabel}: a jaw-dropping showstopper move, wow factor ${r1(wow)}.` }); }
      if (rnd() < 0.12) {
        if (p.lk >= 12) { b.fp += 2; b.improv++; log.push({ side, player: p.n, role: roleLabel, moment: "turns a near-disaster into an unforgettable improvised bit", type: "lucky memorable moment", text: `${p.n} on ${roleLabel}: turns a near-disaster into an unforgettable improvised bit (+2).` }); }
        else { b.fp -= 3; b.gearFailures++; log.push({ side, player: p.n, role: roleLabel, moment: "suffers a gear failure mid-song", crowd: "awkward pause", type: "technical failure", text: `${p.n} on ${roleLabel}: suffers a gear failure mid-song (-3).` }); }
      }
    });
    const uniqueGenres = new Set(genres).size;
    let chemLabel = "Neutral blend";
    if (uniqueGenres <= 2) {
      entries.forEach(([, p]) => (box[p.n].fp += 4)); chemLabel = "Cohesive (+4 each)";
      log.push({ side, type: `tight, cohesive ${genres[0]}-driven sound`, player: null, text: `Band chemistry: a tight, cohesive ${genres[0]}-driven sound; the whole band locks in together (+4 each).` });
    } else if (uniqueGenres >= 4) {
      const avgLuck = team.reduce((s, p) => s + p.lk, 0) / team.length;
      if (avgLuck > 12 && rnd() < 0.5) { entries.forEach(([, p]) => (box[p.n].fp += 5)); chemLabel = "Fusion (+5 each)"; log.push({ side, type: "wildly different styles somehow fuse into something original", player: null, text: "Band chemistry: wildly different styles somehow fuse into something original (+5 each)." }); }
      else { entries.forEach(([, p]) => (box[p.n].fp -= 3)); chemLabel = "Clash (-3 each)"; log.push({ side, type: "clashing styles leave the set feeling disjointed", player: null, text: "Band chemistry: clashing styles leave the set feeling disjointed (-3 each)." }); }
    }
    chem[side] = chemLabel;
    return { total, mvp, roles };
  }
  const setA = playSet(teamA, "A"), setB = playSet(teamB, "B");
  const judgeWinner = setA.total >= setB.total ? "A" : "B";
  (judgeWinner === "A" ? teamA : teamB).forEach((p) => (box[p.n].fp += 10));
  log.push({ side: judgeWinner, type: "judge win", player: null, text: `The judges' total: {A} ${r1(setA.total)}, {B} ${r1(setB.total)}. {${judgeWinner}} wins the judges' vote (+10 each).` });
  const crowdFav = judgeWinner === "A" ? setA.mvp : setB.mvp;
  box[crowdFav.n].fp += 5; box[crowdFav.n].crowdFav = 1;
  log.push({ side: judgeWinner, type: "crowd favorite", player: crowdFav.n, text: `${crowdFav.n} is voted crowd favorite of the night (+5).` });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  return {
    box, log, winnerTeam: judgeWinner, scoreA: fa, scoreB: fb,
    columns: [{ k: "role", label: "Role", tip: "Band role" }, { k: "genre", label: "Genre", tip: "Musical style" }, { k: "musicalTalent", label: "Talent", tip: "Musical talent score" }, { k: "appearance", label: "Look", tip: "Appearance score" }, { k: "wowFactor", label: "Wow", tip: "Wow-factor score" }, { k: "setScore", label: "Set", tip: "Combined judge score" }, { k: "flawless", label: "Flawless", tip: "Flawless performances, +3 FP" }, { k: "showstoppers", label: "Showstop", tip: "Showstopper moments" }, { k: "improv", label: "Improv", tip: "Lucky memorable moments, +2 FP" }, { k: "missedNotes", label: "Missed", tip: "Missed notes, -1 FP" }, { k: "gearFailures", label: "Gear fail", tip: "Technical failures, -3 FP" }, { k: "crowdFav", label: "Crowd fav", tip: "+5 FP" }, { k: "participation", label: "Part.", tip: "Participation credit" }],
    teamStats: { A: [{ label: "Judges' score", value: r1(setA.total) }, { label: "Chemistry", value: chem.A }], B: [{ label: "Judges' score", value: r1(setB.total) }, { label: "Chemistry", value: chem.B }] },
    resultLine: `Judges' total: ${r1(setA.total)} to ${r1(setB.total)}`,
    scoringKey: [{ label: "Flawless performance", pts: 3 }, { label: "Missed note", pts: -1 }, { label: "Technical failure", pts: -3 }, { label: "Lucky memorable moment", pts: 2 }, { label: "Chemistry: cohesive / fusion / clash", pts: "+4 / +5 / -3" }, { label: "Judge win (each member)", pts: 10 }, { label: "Crowd favorite", pts: 5 }, { label: "Participation", pts: "1.0-3.0" }, { label: "Catastrophe (freeze)", pts: "-5 to -14" }],
  };
}

// ============================= HOT DOG EATING CONTEST =============================
// Ten minutes at a long table of Nathan's hot dogs and buns (one unit). Four per team; all eight eat at once.
// Totals are kept in eighths of a dog. Fantasy uses whole dogs only.
// Fantasy points: pace = whole dogs / 10 minutes (x1); team dogs eaten +0.01 per whole dog the team ate, to every member;
// most dogs eaten +10 (eat-off winner if tied); team win +5 to each member of the winning team;
// yellow card -1; red card (reversal of fortune) -5, and the contestant stops eating but keeps their total.
// A vomited dog comes off the count. Team totals tied after ten minutes: one-on-one eat-off between each team's top eater.
const HD_MINUTES = 10, HD_VOMIT_RATE = 0.05, HD_YELLOW_RATE = 0.15;
function simHotDogContest(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB];
  const box = newBox(roster, { dogs: 0, whole: 0, pace: 0, yellow: 0, reversal: 0, victory: 0, teamDogs: 0, teamWin: 0, penalty: 0, rate: 0, stoppedAt: 0 });
  const log = [];
  const sideOf = sideOfFn(teamA);
  const eighths = (x) => Math.floor(x * 8) / 8;
  // weights are percentages of the eater's attributes (keys map to player fields); each eater's rate is drawn once
  const HD_KEY = { str: "st", con: "co", dex: "dx", wis: "wi", int: "it", cha: "ch", lck: "lk" };
  const rateMap = {};
  roster.forEach((p) => {
    const skill = Object.entries(weights).reduce((s, [k, m]) => s + (p[HD_KEY[k]] || 0) * m / 100, 0);
    rateMap[p.n] = clamp(3.2 + (skill + rnd() * 2 - 1) * 0.17, 1, 9);
  });
  const rateOf = (p) => rateMap[p.n];
  const dogsOf = (p) => box[p.n].dogs;
  const say = (side, player, type, text) => log.push({ side, player, type, text, raw: "pbp" });
  roster.forEach((p) => { box[p.n].rate = r1(rateOf(p)); });
  // whole-number caps: each eater's stop minute, if they vomit
  const vomitAt = {}, yellowAt = {};
  roster.forEach((p) => {
    if (rnd() < HD_VOMIT_RATE) vomitAt[p.n] = 1 + Math.floor(rnd() * (HD_MINUTES - 1));
    if (rnd() < HD_YELLOW_RATE) yellowAt[p.n] = 1 + Math.floor(rnd() * HD_MINUTES);
  });
  const cum = {}; roster.forEach((p) => { cum[p.n] = 0; });
  const stopped = {};
  for (let m = 1; m <= HD_MINUTES; m++) {
    roster.forEach((p) => {
      if (stopped[p.n]) return;
      const b = box[p.n];
      const prev = cum[p.n];
      cum[p.n] = prev + rateOf(p) * (0.85 + rnd() * 0.3);
      if (vomitAt[p.n] === m) {
        // vomit: one dog comes off the count, the contestant stops and keeps their total
        const kept = Math.max(0, eighths(cum[p.n] - 1));
        cum[p.n] = kept; stopped[p.n] = m; b.stoppedAt = m;
        b.reversal = 1; b.penalty = -5;
        say(sideOf(p), p.n, "reversal of fortune", `Minute ${m}: ${p.n} ${["cannot hold it down and is pulled from the table", "heaves over the table and is done for the day"][Math.floor(rnd() * 2)]}! One dog comes off the count, and a red card ends the eating for {${sideOf(p)}}. That is a reversal of fortune and a five-point penalty.`);
      }
      if (yellowAt[p.n] === m && !b.yellow) {
        b.yellow = 1;
        say(sideOf(p), p.n, "yellow card", `Minute ${m}: a yellow card for ${p.n} for messy eating. A one-point penalty.`);
      }
    });
    if (m === 5) {
      const lead = roster.filter((p) => !stopped[p.n]).sort((a, b) => cum[b.n] - cum[a.n])[0];
      if (lead) say(sideOf(lead), lead.n, "halfway", `Halfway: ${lead.n} leads the table with ${eighths(cum[lead.n])} hot dogs.`);
    }
  }
  roster.forEach((p) => {
    const b = box[p.n];
    b.dogs = eighths(cum[p.n]);
    b.whole = Math.floor(b.dogs);
    b.pace = r1(b.whole / HD_MINUTES);
  });
  // team totals in eighths, tie at ten minutes resolved by eat-off
  const totA = () => teamA.reduce((s, p) => s + box[p.n].dogs, 0), totB = () => teamB.reduce((s, p) => s + box[p.n].dogs, 0);
  const eatOff = (eaters, label) => {
    // each round, everyone still in the eat-off eats n dogs (five, then one per sudden-death round); those dogs count
    const timeFor = (p, n) => (n * 60) / rateOf(p) * (0.9 + rnd() * 0.2);
    let pool = eaters.slice(), n = 5, round = 0;
    while (true) {
      round++;
      pool.forEach((p) => { box[p.n].dogs = eighths(box[p.n].dogs + n); box[p.n].whole = Math.floor(box[p.n].dogs); });
      const times = pool.map((p) => ({ p, t: timeFor(p, n) })).sort((x, y) => x.t - y.t);
      if (times.length === 1 || times[0].t < times[1].t - 0.01) {
        const w = times[0].p;
        say(sideOf(w), w.n, "eat-off", `${label}: ${w.n} wins the ${n === 5 ? "five-dog" : "sudden-death"} eat-off in ${r1(times[0].t)} seconds.`);
        return w;
      }
      say("A", null, "eat-off", `${label}: a ${n === 5 ? "five-dog" : "sudden-death"} eat-off goes to round ${round + 1}.`);
      pool = times.filter((x) => Math.abs(x.t - times[0].t) < 0.01).map((x) => x.p);
      n = 1;
    }
  };
  // personal "most dogs" tie at the top: eat-off decides the +10
  const top = Math.max(...roster.map((p) => box[p.n].dogs));
  const tiedTop = roster.filter((p) => box[p.n].dogs === top);
  let champ = tiedTop[0];
  if (tiedTop.length > 1) champ = eatOff(tiedTop, "Most dogs tie");
  // team points are total dogs; a tie there goes to a one-on-one eat-off between each team's best eater
  let ta = teamA.reduce((s, p) => s + box[p.n].dogs, 0), tb = teamB.reduce((s, p) => s + box[p.n].dogs, 0);
  let tieSide = null;
  if (ta === tb) {
    const topA = teamA.slice().sort((a, b) => box[b.n].dogs - box[a.n].dogs)[0];
    const topB = teamB.slice().sort((a, b) => box[b.n].dogs - box[a.n].dogs)[0];
    tieSide = sideOf(eatOff([topA, topB], "Team tie"));
    ta = teamA.reduce((s, p) => s + box[p.n].dogs, 0); tb = teamB.reduce((s, p) => s + box[p.n].dogs, 0);
  }
  const winnerTeam = ta !== tb ? (ta > tb ? "A" : "B") : tieSide;
  const winners = winnerTeam === "A" ? teamA : teamB;
  const dogsByTeam = (team) => team.reduce((s, p) => s + box[p.n].whole, 0);
  roster.forEach((p) => { box[p.n].teamDogs = dogsByTeam(sideOf(p) === "A" ? teamA : teamB); });
  winners.forEach((p) => { box[p.n].teamWin = 5; });
  box[champ.n].victory = 10;
  roster.forEach((p) => {
    const b = box[p.n];
    b.fp = r1(b.pace + 0.01 * b.teamDogs + b.victory + b.teamWin + (b.yellow ? -1 : 0) + (b.reversal ? -5 : 0));
  });
  say(winnerTeam, champ.n, "winner", `${champ.n} is the personal champion with ${eighths(box[champ.n].dogs)} hot dogs. {${winnerTeam}} wins the contest, ${eighths(ta)} hot dogs to ${eighths(tb)}.`);
  finishBox(box, roster);
  return {
    box, log, winnerTeam, champion: champ.n, scoreA: fpSum(box, teamA), scoreB: fpSum(box, teamB),
    columns: [
      { k: "dogs", label: "Dogs", tip: "Hot dogs and buns, counted in eighths" },
      { k: "pace", label: "Pace", tip: "Whole dogs per minute, x1 FP" },
      { k: "teamDogs", label: "Team dogs", tip: "Team whole dogs, +0.01 FP each" },
      { k: "victory", label: "Most dogs", tip: "+10 FP for the most dogs eaten" },
      { k: "teamWin", label: "Team win", tip: "+5 FP for the winning team" },
      { k: "yellow", label: "Yellow", tip: "Yellow card, -1 FP" },
      { k: "reversal", label: "Reversal", tip: "Red card, reversal of fortune, -5 FP and eating stops" },
    ],
    teamStats: { A: [{ label: "Team points", value: eighths(ta) }], B: [{ label: "Team points", value: eighths(tb) }] },
    resultLine: `Team points: ${eighths(ta)} to ${eighths(tb)} hot dogs`,
    scoringKey: [{ label: "Pace (whole dogs per minute)", pts: "x1" }, { label: "Team dogs eaten (per whole dog the team ate)", pts: 0.01 },
      { label: "Most dogs eaten", pts: 10 }, { label: "Team win", pts: 5 }, { label: "Yellow card (messy eating)", pts: -1 },
      { label: "Red card (reversal of fortune)", pts: -5 }],
  };
}

// ============================= IRON CHEF =============================
// Two teams of four chefs, one course each: soup or salad, appetizer, main course and sides, dessert. Sixty minutes.
// One secret ingredient must appear in every dish. Three judges score each dish out of 20: taste 10, plating 5, originality 5.
// Team points are the sum of the judge points on all eight dishes (240 is the maximum). Fantasy points are listed in the rulebook.
const IC_COURSES = ["Soup or Salad", "Appetizer", "Main Course and Sides", "Dessert"];
const IC_INGREDIENTS = ["chocolate","bacon","lobster","mushrooms","honey","pineapple","duck","pumpkin","lamb","octopus","apples","peanut butter","squid","watermelon","cactus pear","coconuts","spicy peppers","sardines","marshmallow","wheel of cheese"];
const IC_CENTER = 14, IC_SPREAD = 2.4;
const IC_DQ_RATE = 0.04, IC_UNFINISHED_RATE = 0.08, IC_BURN_RATE = 0.05, IC_FIRE_RATE = 0.01;
const IC_UNFINISHED_PENALTY = 5, IC_ABILITY_RATE = 0.25, IC_BACKFIRE_RATE = 0.3;
const icSkill = (p) => 0.25 * p.it + 0.2 * p.dx + 0.15 * p.wi + 0.15 * p.ch + 0.1 * p.co + 0.1 * p.lk + 0.05 * p.st;
function simIronChef(pickedA, pickedB, weights, duration) {
  const chefsA = pickedA.slice(0, 4), chefsB = pickedB.slice(0, 4);
  const roster = [...chefsA, ...chefsB];
  const sideOf = (p) => (chefsA.includes(p) ? "A" : "B");
  const box = newBox(roster, { pts: 0, taste: 0, perfect: 0, topDish: 0, matchWin: 0, teamWin: 0, ingredient: 0, onTime: 0, technique: 0, catastrophe: 0, late: 0, backfire: 0, judging: 0, skill: 0 });
  const log = [];
  const say = (side, player, type, text) => log.push({ side, player, type, text, raw: "pbp" });
  const ingredient = IC_INGREDIENTS[Math.floor(rnd() * IC_INGREDIENTS.length)];
  say("A", null, "opening", `The secret ingredient is ${ingredient}. Every dish has to feature it.`);
  const dishes = {};
  const cookDish = (p, i) => {
    const b = box[p.n], side = sideOf(p), course = IC_COURSES[i];
    const sk = icSkill(p), qn = (sk - IC_CENTER) / IC_SPREAD;
    b.skill = r1(sk);
    let backfired = false;
    if (rnd() < IC_ABILITY_RATE) {
      backfired = rnd() < IC_BACKFIRE_RATE;
      if (backfired) { b.backfire = -2; say(side, p.n, "ability", `${p.n} uses a special ability at the ${course} and it backfires. Minus 2 points, and the judges take 2 points of taste from the dish.`); }
      else say(side, p.n, "ability", `${p.n} uses a special ability at the ${course} and it works.`);
    }
    const dq = rnd() < IC_DQ_RATE;
    b.ingredient = dq ? -5 : 2;
    if (dq) say(side, p.n, "catastrophe", `${p.n} leaves ${ingredient} out of the ${course}. Disqualified, zero points for the dish.`);
    const fire = rnd() < IC_FIRE_RATE, burned = rnd() < IC_BURN_RATE, unfinished = rnd() < IC_UNFINISHED_RATE;
    if (fire && !dq) say(side, p.n, "catastrophe", `Fire starts at ${p.n}'s ${course} station. The dish cannot be judged.`);
    else if (burned && !dq) say(side, p.n, "catastrophe", `${p.n}'s ${course} is burned. The judges take 3 points of taste from each judge.`);
    if (unfinished && !dq && !fire) say(side, p.n, "penalty", `${p.n} does not finish the ${course} in time. Five fantasy point deduction, and the dish is still judged.`);
    b.onTime = unfinished ? 0 : 1;
    b.catastrophe = (fire || burned) ? -3 : 0;
    b.late = unfinished ? -5 : 0;
    const techChance = clamp(0.1 + 0.02 * p.dx, 0.1, 0.6);
    if (rnd() < techChance) { b.technique = 2; say(side, p.n, "technique", `${p.n} pulls off a successful technique at the ${course}.`); }
    const judges = [];
    let taste = 0;
    if (!dq && !fire) {
      for (let j = 0; j < 3; j++) {
        const noise = (rnd() * 2 - 1) * 2;
        let t = clamp(Math.round(5 + 1.6 * qn + noise), 0, 10);
        if (burned) t = clamp(t - 3, 0, 10);
        if (backfired) t = clamp(t - 2, 0, 10);
        const pl = clamp(Math.round(2.5 + 0.8 * qn + noise * 0.5), 0, 5);
        const orig = clamp(Math.round(2.5 + 0.8 * qn + noise * 0.5), 0, 5);
        const jt = t + pl + orig;
        judges.push(jt); taste += t;
        if (jt === 20) b.perfect += 2;
      }
    }
    const total = judges.reduce((s, x) => s + x, 0);
    b.pts = total; b.taste = taste; b.judging = r1(0.2 * total);
    dishes[p.n] = { p, side, i, course, total, taste, bestJudge: Math.max(0, ...judges), dq, fire };
  };
  chefsA.forEach((p, i) => cookDish(p, i));
  chefsB.forEach((p, i) => cookDish(p, i));
  // presentations alternate between the teams, slot by slot, after a coin toss
  const first = rnd() < 0.5 ? "A" : "B", other = first === "A" ? "B" : "A";
  say("A", null, "coin", `{${first}} wins the coin toss and presents first.`);
  for (let i = 0; i < 4; i++) {
    [first, other].forEach((side) => {
      const p = (side === "A" ? chefsA : chefsB)[i], d = dishes[p.n];
      if (d.dq) say(side, p.n, "presentation", `${p.n} presents the ${d.course}. Disqualified, zero points.`);
      else if (d.fire) say(side, p.n, "presentation", `${p.n} presents the ${d.course}. The dish was lost to fire, zero points.`);
      else say(side, p.n, "presentation", `${p.n} presents the ${d.course}. The judges give it ${d.total} out of 60.`);
    });
  }
  // course matchups: the same course slot from each team, higher dish total wins
  for (let i = 0; i < 4; i++) {
    const a = dishes[chefsA[i].n], b = dishes[chefsB[i].n];
    if (a.total === b.total) say("A", null, "matchWin", `The ${IC_COURSES[i]} matchup is a tie. Nobody takes the matchup.`);
    else {
      const w = a.total > b.total ? a : b, l = w === a ? b : a;
      box[w.p.n].matchWin = 2;
      say(w.side, w.p.n, "matchWin", `${w.p.n} wins the ${IC_COURSES[i]} matchup, ${w.total} to ${l.total}.`);
    }
  }
  // highest single dish in the match
  const all = Object.values(dishes), best = Math.max(0, ...all.map((d) => d.total));
  all.filter((d) => best > 0 && d.total === best).forEach((d) => {
    box[d.p.n].topDish = 3;
    say(d.side, d.p.n, "topDish", `${d.p.n} cooks the highest-scoring dish of the night at ${best} out of 60. Plus 3 points.`);
  });
  // team totals: judge points across all eight dishes, then taste, then best single judge score, then the Chairman
  const teamPts = (side) => all.filter((d) => d.side === side).reduce((s, d) => s + d.total, 0);
  const ta = teamPts("A"), tb = teamPts("B");
  let winnerTeam = ta !== tb ? (ta > tb ? "A" : "B") : null;
  if (!winnerTeam) {
    const tasteOf = (side) => all.filter((d) => d.side === side).reduce((s, d) => s + d.taste, 0);
    const bestOf = (side) => Math.max(0, ...all.filter((d) => d.side === side).map((d) => d.bestJudge));
    if (tasteOf("A") !== tasteOf("B")) winnerTeam = tasteOf("A") > tasteOf("B") ? "A" : "B";
    else if (bestOf("A") !== bestOf("B")) winnerTeam = bestOf("A") > bestOf("B") ? "A" : "B";
    else winnerTeam = rnd() < 0.5 ? "A" : "B";
    say("A", null, "tiebreak", `Teams tied on ${ta} points. Tiebreak goes to {${winnerTeam}} on combined taste, then best single judge score, then the Chairman's vote.`);
  }
  (winnerTeam === "A" ? chefsA : chefsB).forEach((p) => { box[p.n].teamWin = 1; });
  say(winnerTeam, null, "winner", `{${winnerTeam}} wins Iron Chef, ${winnerTeam === "A" ? ta : tb} points out of 240 to ${winnerTeam === "A" ? tb : ta}.`);
  roster.forEach((p) => {
    const b = box[p.n];
    b.fp = r1(b.judging + b.perfect + b.topDish + b.matchWin + b.teamWin + b.ingredient + b.onTime + b.technique + b.catastrophe + b.late + b.backfire);
  });
  finishBox(box, roster);
  return {
    box, log, winnerTeam, scoreA: fpSum(box, chefsA), scoreB: fpSum(box, chefsB),
    columns: [
      { k: "pts", label: "Judge pts", tip: "Judge points out of 60 for the dish, +0.2 FP each" },
      { k: "perfect", label: "Perfect", tip: "A judge gives 20 out of 20, +2 FP" },
      { k: "topDish", label: "Top dish", tip: "Highest-scoring dish, +3 FP" },
      { k: "matchWin", label: "Matchup", tip: "Wins the course matchup, +2 FP" },
      { k: "teamWin", label: "Team win", tip: "Member of the winning team, +1 FP" },
      { k: "ingredient", label: "Ingredient", tip: "Secret ingredient used +2 FP, disqualified -5 FP" },
      { k: "onTime", label: "On time", tip: "Dish finished on time, +1 FP" },
      { k: "technique", label: "Technique", tip: "Successful technique, +2 FP" },
      { k: "catastrophe", label: "Catastrophe", tip: "Burned or fire, -3 FP" }, { k: "late", label: "Late", tip: "Dish unfinished when presented, -5 FP" },
      { k: "backfire", label: "Backfire", tip: "Special ability backfires, -2 FP" },
    ],
    teamStats: { A: [{ label: "Team points", value: ta }], B: [{ label: "Team points", value: tb }] },
    resultLine: `Team points: ${ta} to ${tb} out of 240`,
    scoringKey: [{ label: "Judging point (out of 60 per dish)", pts: 0.2 }, { label: "Perfect judge score (20 out of 20)", pts: 2 },
      { label: "Highest-scoring dish", pts: 3 }, { label: "Course matchup won", pts: 2 }, { label: "Winning team member", pts: 1 },
      { label: "Secret ingredient used", pts: 2 }, { label: "Dish finished on time", pts: 1 }, { label: "Successful technique", pts: 2 },
      { label: "Catastrophe (burned or fire)", pts: -3 }, { label: "Dish unfinished when presented", pts: -5 }, { label: "Secret ingredient missing (disqualified)", pts: -5 },
      { label: "Special ability backfires", pts: -2 }],
  };
}

// ============================= DANCE OFF =============================
// Two crews of five. Five solo battles (dancer i against dancer i), then four crew routines in groups of 2, 3, 4 and 5,
// each answered by the opposing crew. The crowd decides every matchup. Nine matchups, so there are no ties: most matchups wins.
// Fantasy: 0.1 per second dancing; solo complete +3; 1v1 win +3; crew wins the Dance-Off +3 each; freeze stop +1;
// minor stumble -1; major stumble -2; fall -3; collision -3; routine failure or premature exit -4.
const DO_SOLO_SEC = [30, 45], DO_CREW_SEC = [20, 30];
const DO_STEP = { minor: 0.1, major: 0.05, fall: 0.02, collide: 0.02, fail: 0.01 };
const doSkill = (p) => 0.35 * p.dx + 0.25 * p.ch + 0.1 * p.wi + 0.05 * p.it + 0.1 * p.co + 0.1 * p.lk + 0.05 * p.st;
function simDanceOff(pickedA, pickedB, weights, duration) {
  const crewA = pickedA.slice(0, 5), crewB = pickedB.slice(0, 5);
  const roster = [...crewA, ...crewB];
  const sideOf = (p) => (crewA.includes(p) ? "A" : "B");
  const box = newBox(roster, { sec: 0, solo: 0, matchWin: 0, crewWin: 0, freeze: 0, minor: 0, major: 0, fall: 0, collide: 0, fail: 0 });
  const log = [];
  const say = (side, player, type, text) => log.push({ side, player, type, text, raw: "pbp" });
  const wins = { A: 0, B: 0 };
  const crowd = () => (rnd() * 2 - 1) * 3;
  // one dancer performs a solo or a crew routine; returns quality after penalties, or failed
  const perform = (p, solo, inCrew) => {
    const b = box[p.n], side = sideOf(p), sk = doSkill(p);
    const sec = solo ? DO_SOLO_SEC[0] + rnd() * (DO_SOLO_SEC[1] - DO_SOLO_SEC[0]) : DO_CREW_SEC[0] + rnd() * (DO_CREW_SEC[1] - DO_CREW_SEC[0]);
    const f = clamp(1.2 - 0.02 * (p.dx - 10), 0.5, 1.5);
    let q = sk + (rnd() * 2 - 1) * 2;
    if (rnd() < DO_STEP.fail * f) {
      b.fail -= 4; b.sec += sec * 0.4;
      say(side, p.n, "penalty", `${p.n} exits early and the routine fails. Minus 4 points.`);
      return { q: -99, failed: true };
    }
    b.sec += sec;
    if (rnd() < DO_STEP.fall * f) { b.fall -= 3; q -= 3; say(side, p.n, "penalty", `${p.n} falls to the floor. Minus 3 points.`); }
    else if (rnd() < DO_STEP.major * f) { b.major -= 2; q -= 2; say(side, p.n, "penalty", `${p.n} botches a move and the choreography breaks down. Minus 2 points.`); }
    else if (rnd() < DO_STEP.minor * f) { b.minor -= 1; q -= 1; say(side, p.n, "penalty", `${p.n} loses balance for a moment. Minus 1 point.`); }
    if (inCrew && rnd() < DO_STEP.collide * f) { b.collide -= 3; q -= 3; say(side, p.n, "penalty", `${p.n} collides with another dancer. Minus 3 points.`); }
    if (rnd() < clamp(0.6 + 0.02 * (p.dx - 10), 0.4, 0.95)) { b.freeze += 1; say(side, p.n, "freeze", `${p.n} hits the freeze stop as the beat drops.`); }
    if (solo) { b.solo += 3; say(side, p.n, "solo", `${p.n} completes the solo performance. Plus 3 points.`); }
    return { q, failed: false };
  };
  const first = rnd() < 0.5 ? "A" : "B";
  say("A", null, "coin", `The bottle lands on {${first}}, which goes first.`);
  const firstCrew = first === "A" ? crewA : crewB, secondCrew = first === "A" ? crewB : crewA;
  // solo battles: dancer i from each crew, one at a time
  for (let i = 0; i < 5; i++) {
    const a = crewA[i], b = crewB[i];
    const pf = first === "A" ? a : b, ps = first === "A" ? b : a;
    const rf = perform(pf, true, false), rs = perform(ps, true, false);
    const ra = first === "A" ? rf : rs, rb = first === "A" ? rs : rf;
    const w = (ra.q + crowd()) > (rb.q + crowd()) ? a : b;
    box[w.n].matchWin += 3; wins[sideOf(w)]++;
    say(sideOf(w), w.n, "matchup", `The crowd points to ${w.n} in the solo battle against ${w === a ? b.n : a.n}. Plus 3 points.`);
  }
  // crew routines in groups of 2, 3, 4 and 5; the opposing crew answers each one
  const pickGroup = (crew, k) => crew.slice().sort(() => rnd() - 0.5).slice(0, k);
  [2, 3, 4, 5].forEach((k) => {
    const gf = pickGroup(firstCrew, k), gs = pickGroup(secondCrew, k);
    const rf = gf.map((p) => perform(p, false, true)), rs = gs.map((p) => perform(p, false, true));
    const mean = (rs2) => rs2.reduce((s, r) => s + r.q, 0) / rs2.length;
    const sideF = first, sideS = first === "A" ? "B" : "A";
    say(sideF, null, "routine", `${sideF === "A" ? "{A}" : "{B}"} performs a group routine of ${k}.`);
    say(sideS, null, "routine", `${sideS === "A" ? "{A}" : "{B}"} answers with a matching group routine of ${k}.`);
    const ws = (mean(rf) + crowd()) > (mean(rs) + crowd()) ? sideF : sideS;
    wins[ws]++;
    say(ws, null, "matchup", `The crowd sides with {${ws}} in the group of ${k}.`);
  });
  const winnerTeam = wins.A > wins.B ? "A" : "B";
  const loser = winnerTeam === "A" ? "B" : "A";
  (winnerTeam === "A" ? crewA : crewB).forEach((p) => { box[p.n].crewWin = 3; });
  say(winnerTeam, null, "winner", `{${winnerTeam}} wins the Dance-Off, ${wins[winnerTeam]} matchups to ${wins[loser]} out of 9.`);
  roster.forEach((p) => {
    const b = box[p.n];
    b.fp = r1(b.sec * 0.1 + b.solo + b.matchWin + b.crewWin + b.freeze + b.minor + b.major + b.fall + b.collide + b.fail);
  });
  finishBox(box, roster);
  return {
    box, log, winnerTeam, scoreA: fpSum(box, crewA), scoreB: fpSum(box, crewB),
    columns: [
      { k: "sec", label: "Seconds", tip: "Seconds dancing in the circle, 0.1 FP each" },
      { k: "solo", label: "Solo", tip: "Complete solo performance, +3 FP" },
      { k: "matchWin", label: "1v1 win", tip: "Wins the solo battle, +3 FP" },
      { k: "crewWin", label: "Crew win", tip: "Member of the crew that wins the Dance-Off, +3 FP" },
      { k: "freeze", label: "Freeze", tip: "Freeze stop, +1 FP" },
      { k: "minor", label: "Minor", tip: "Minor stumble, -1 FP" },
      { k: "major", label: "Major", tip: "Major stumble or botched move, -2 FP" },
      { k: "fall", label: "Fall", tip: "Unintentional fall, -3 FP" },
      { k: "collide", label: "Collision", tip: "Collision with another dancer, -3 FP" },
      { k: "fail", label: "Failure", tip: "Routine failure or premature exit, -4 FP" },
    ],
    teamStats: { A: [{ label: "Matchups won", value: wins.A }], B: [{ label: "Matchups won", value: wins.B }] },
    resultLine: `Matchups won: ${wins.A} to ${wins.B} out of 9`,
    scoringKey: [{ label: "Every second dancing in the circle", pts: 0.1 }, { label: "Complete solo performance", pts: 3 },
      { label: "Win 1v1 matchup", pts: 3 }, { label: "Crew wins overall Dance-Off", pts: 3 }, { label: "Successful freeze stop", pts: 1 },
      { label: "Minor stumble or loss of balance", pts: -1 }, { label: "Major stumble, botched move or choreography failure", pts: -2 },
      { label: "Fall to the floor unintentionally", pts: -3 }, { label: "Collision with another dancer", pts: -3 },
      { label: "Complete routine failure or premature exit", pts: -4 }],
  };
}

// ============================= LASER TAG =============================
// Team deathmatch, seven a side, ten minutes, friendly fire on. Each player has 3 lives. A hit takes one life and
// deactivates the player for 5 seconds. Losing all lives sends a player to the dead zone. A team wins by eliminating every enemy,
// otherwise the team with the most lives left at time-out wins (a tie on lives goes to enemy hits, then the coin).
const LT_SECONDS = 600, LT_LIVES = 3, LT_COOLDOWN = 5, LT_FRIENDLY_RATE = 0.03;
const ltFireRate = (p) => clamp(0.06 + 0.003 * (p.dx - 10), 0.03, 0.12);
function simLaserTag(pickedA, pickedB, weights, duration) {
  const teamA = pickedA.slice(0, 7), teamB = pickedB.slice(0, 7);
  const roster = [...teamA, ...teamB];
  const sideOf = (p) => (teamA.includes(p) ? "A" : "B");
  const box = newBox(roster, { hits: 0, friendly: 0, elims: 0, headshots: 0, shots: 0, landed: 0, accuracy: 0, lives: 0 });
  const log = [];
  const say = (side, player, type, text) => log.push({ side, player, type, text, raw: "pbp" });
  const st = {};
  roster.forEach((p) => { st[p.n] = { hp: LT_LIVES, cool: 0, alive: true }; });
  const alive = (side) => (side === "A" ? teamA : teamB).filter((p) => st[p.n].alive);
  let over = null;
  for (let t = 0; t < LT_SECONDS && !over; t++) {
    roster.slice().sort(() => rnd() - 0.5).forEach((p) => {
      const s = st[p.n];
      if (!s.alive || over) return;
      if (s.cool > 0) { s.cool--; return; }
      if (rnd() >= ltFireRate(p)) return;
      const b = box[p.n], side = sideOf(p);
      b.shots++;
      const mates = (side === "A" ? teamA : teamB).filter((q) => q !== p && st[q.n].alive && st[q.n].cool === 0);
      const foes = (side === "A" ? teamB : teamA).filter((q) => st[q.n].alive && st[q.n].cool === 0);
      const friendlyShot = mates.length > 0 && rnd() < LT_FRIENDLY_RATE;
      const pool = friendlyShot ? mates : foes;
      if (!pool.length) return;
      const target = pool[Math.floor(rnd() * pool.length)];
      const hitP = clamp(0.3 + 0.015 * (p.dx - 10) + 0.005 * (p.wi - 10), 0.15, 0.6);
      if (rnd() >= hitP) return;
      const ts = st[target.n];
      b.landed++;
      ts.hp -= 1; ts.cool = LT_COOLDOWN;
      if (friendlyShot) {
        b.friendly++;
        say(side, p.n, "friendly", `${p.n} tags a teammate, ${target.n}. Friendly fire, minus 1 point.`);
      } else {
        b.hits++;
        if (rnd() < clamp(0.2 + 0.01 * (p.dx - 10), 0.05, 0.4)) {
          b.headshots++;
          say(side, p.n, "headshot", `${p.n} lands a headband headshot on ${target.n}. Plus 2 points.`);
        }
      }
      if (ts.hp === 0) {
        ts.alive = false;
        if (!friendlyShot) b.elims++;
        say(side, p.n, "elimination", `${target.n} is out of lives and walks to the dead zone${friendlyShot ? "" : `, eliminated by ${p.n}`}.`);
        if (alive("A").length === 0 || alive("B").length === 0) over = alive("A").length === 0 ? "B" : "A";
      }
    });
  }
  let winnerTeam;
  if (over) {
    winnerTeam = over;
    say(winnerTeam, null, "winner", `{${winnerTeam}} eliminates every enemy and wins the match.`);
  } else {
    const livesOf = (team) => team.reduce((s, p) => s + st[p.n].hp, 0);
    const la = livesOf(teamA), lb = livesOf(teamB);
    const hitsOf = (team) => team.reduce((s, p) => s + box[p.n].hits, 0);
    if (la !== lb) winnerTeam = la > lb ? "A" : "B";
    else if (hitsOf(teamA) !== hitsOf(teamB)) winnerTeam = hitsOf(teamA) > hitsOf(teamB) ? "A" : "B";
    else winnerTeam = rnd() < 0.5 ? "A" : "B";
    say("A", null, "timeout", `Time runs out with ${la} lives to ${lb} for the two teams. {${winnerTeam}} wins on lives left.`);
    say(winnerTeam, null, "winner", `{${winnerTeam}} wins the match.`);
  }
  roster.forEach((p) => {
    const b = box[p.n];
    b.lives = st[p.n].hp;
    b.accuracy = b.shots ? r1((b.landed / b.shots) * 100) : 0;
    b.fp = r1(b.hits - b.friendly + b.elims * 3 + b.headshots * 2 + b.accuracy * 0.1 + b.lives * 2);
  });
  finishBox(box, roster);
  const enemiesLeft = (team) => team.filter((p) => st[p.n].alive).length;
  return {
    box, log, winnerTeam, scoreA: fpSum(box, teamA), scoreB: fpSum(box, teamB),
    columns: [
      { k: "hits", label: "Enemy hits", tip: "Enemy hits, 1 FP each" },
      { k: "friendly", label: "Friendly", tip: "Friendly fire hits, minus 1 FP each" },
      { k: "elims", label: "Elims", tip: "Enemies eliminated, 3 FP each" },
      { k: "headshots", label: "Headshots", tip: "Headband hits, 2 FP each" },
      { k: "accuracy", label: "Accuracy", tip: "Landed shots as a percent, times 0.1 FP" },
      { k: "lives", label: "Lives left", tip: "Lives remaining at the end, 2 FP each" },
    ],
    teamStats: { A: [{ label: "Enemies left", value: enemiesLeft(teamA) }, { label: "Lives left", value: teamA.reduce((s, p) => s + st[p.n].hp, 0) }],
      B: [{ label: "Enemies left", value: enemiesLeft(teamB) }, { label: "Lives left", value: teamB.reduce((s, p) => s + st[p.n].hp, 0) }] },
    resultLine: `Players left: ${enemiesLeft(teamA)} to ${enemiesLeft(teamB)}`,
    scoringKey: [{ label: "Enemy hit", pts: 1 }, { label: "Friendly fire", pts: -1 }, { label: "Enemy eliminated", pts: 3 },
      { label: "Shot accuracy (percent times 0.1)", pts: 0.1 }, { label: "Headshot (headband sensor)", pts: 2 },
      { label: "Lives remaining (2 each)", pts: 2 }],
  };
}

// ============================= TOWERING INFERNO =============================
// Scoring: civilian rescued +5; floor cleared +3; objective +5; teammate rescued +5; successful escape +20
function simToweringInferno(teamA, teamB, weights, duration) {
  // Towering Inferno: two franchises, seven firefighters each, 30 minutes, 50 civilians per mirrored building.
  // Shared scenario for both franchises: fire start floor, three objectives, civilian layout.
  const LAST_START = 26, WARN = 28, ATTEMPT = 2, CARRY = 1;
  const roster = [...teamA, ...teamB];
  const box = newBox(roster, { civilians: 0, floors: 0, objectives: 0, assists: 0, teamRescues: 0, escapes: 0, casualties: 0, perished: 0, abandons: 0, incapacitated: 0 });
  const clk = (t) => `${String(Math.floor(t)).padStart(2, "0")}:${String(Math.round((t - Math.floor(t)) * 60) % 60).padStart(2, "0")}`;
  const fire = 1 + Math.floor(rnd() * 100);
  const OBJ_ALL = ["Emergency Generator", "Fire Control Panel", "Emergency Radio", "Medical Supply Cache", "Security Room", "Blocked Stairwell", "Emergency Door", "Hydrant Attachment", "Activate Fire Alarm", "Clear Helipad", "Trapped Elevator", "Art Recovery"];
  const objectives = [];
  const pool = OBJ_ALL.slice();
  while (objectives.length < 3) objectives.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  const TYPES = [
    { label: "child", w: 0.15, base: 85, difficult: false, trapped: false },
    { label: "adult", w: 0.25, base: 80, difficult: false, trapped: false },
    { label: "large adult", w: 0.15, base: 70, difficult: false, trapped: false },
    { label: "elderly person", w: 0.10, base: 65, difficult: false, trapped: false },
    { label: "injured civilian", w: 0.15, base: 65, difficult: false, trapped: false },
    { label: "critically injured civilian", w: 0.05, base: 50, difficult: true, trapped: false },
    { label: "trapped civilian", w: 0.15, base: 80, difficult: true, trapped: true },
  ];
  const layout = [];
  for (let i = 0; i < 50; i++) {
    const r = rnd();
    let acc = 0, ty = TYPES[TYPES.length - 1];
    for (const t of TYPES) { acc += t.w; if (r < acc) { ty = t; break; } }
    layout.push({ id: i + 1, type: ty, floor: 1 + Math.floor(rnd() * 100) });
  }
  const floorCounts = {};
  layout.forEach((c) => (floorCounts[c.floor] = (floorCounts[c.floor] || 0) + 1));
  // Fire spreads one floor each way at 10:00 and two at 20:00.
  const burning = (floor, t) => Math.abs(floor - fire) <= (t >= 20 ? 2 : t >= 10 ? 1 : 0);

  const common = [
    { t: 0, side: null, type: "fire", text: `00:00: The fire starts on floor ${fire}. Both towers are burning on that floor only.` },
    { t: 10, side: null, type: "fire", text: `10:00: The fire spreads one floor above and below. Floors ${fire - 1} to ${fire + 1} are burning in both towers.` },
    { t: 20, side: null, type: "fire", text: `20:00: The fire spreads another floor above and below. Floors ${fire - 2} to ${fire + 2} are burning in both towers.` },
    { t: WARN, side: null, type: "warning", text: `28:00: The evacuation warning sounds. Every firefighter still inside heads for the stairwells.` },
  ];
  common.push({ t: 0, side: null, type: "objective list", text: `Objectives in play in both towers: ${objectives.join(", ")}.` });

  function runSide(team, side) {
    const civs = layout.map((c) => ({ ...c, status: "alive", freed: false }));
    const left = { ...floorCounts };
    const clocks = {}, downed = {};
    const pts = { score: 0, rescued: 0, floors: 0, objectives: 0, teamRescues: 0, perished: 0, lost: 0, escapes: 0, casualties: 0 };
    const out = [];
    const add = (t, type, text, player) => out.push({ t, side, type, player: player || null, text });
    const objLeft = objectives.slice();
    let alarm = false;
    team.forEach((p) => { clocks[p.n] = 0; downed[p.n] = false; box[p.n].fp += 2; });

    for (let guard = 0; guard < 2000; guard++) {
      const actors = team.filter((p) => !downed[p.n] && clocks[p.n] < LAST_START);
      if (!actors.length) break;
      const p = actors.reduce((a, b) => (clocks[b.n] < clocks[a.n] ? b : a));
      const t = clocks[p.n];
      const alive = civs.filter((c) => c.status === "alive");
      const stuck = team.filter((q) => downed[q.n]);

      // 1. recover a downed teammate
      if (stuck.length && rnd() < 0.5) {
        const v = stuck[0];
        clocks[p.n] += ATTEMPT;
        downed[v.n] = false;
        box[v.n].fp -= 2;
        box[p.n].fp += 3; box[p.n].teamRescues++;
        pts.score += 5; pts.teamRescues++;
        add(t, "teammate rescued", `${clk(t)} {${side}}: ${p.n} hauls the downed ${v.n} out of the smoke (+3). That is a teammate rescue for ${p.n}.`, p.n);
        continue;
      }

      // 2. objectives (each completed once, failed attempts are retried later)
      if (objLeft.length && (!alive.length || rnd() < 0.15)) {
        const o = objLeft.shift();
        clocks[p.n] += ATTEMPT;
        if (rnd() < 0.6) {
          box[p.n].objectives++; box[p.n].fp += 2; pts.score += 5; pts.objectives++;
          let assist = "";
          const helpers = team.filter((q) => q.n !== p.n && !downed[q.n] && clocks[q.n] < LAST_START);
          if (helpers.length && rnd() < 0.5) { const h = helpers[0]; box[h.n].assists++; box[h.n].fp += 1; assist = ` ${h.n} assists (+1).`; }
          if (o === "Activate Fire Alarm") alarm = true;
          add(t, "objective", `${clk(t)} {${side}}: ${p.n} completes the ${o} (+2).${assist}${o === "Activate Fire Alarm" ? " The alarm shifts every untrapped civilian toward a stairwell." : ""}`, p.n);
        } else {
          objLeft.push(o);
        }
        continue;
      }

      // 3. civilian rescue
      if (!alive.length) { clocks[p.n] = LAST_START; continue; }
      const c = weightedPick(alive, (x) => (burning(x.floor, t) ? 0.5 : 1));
      const burnFl = burning(c.floor, t);
      clocks[p.n] += ATTEMPT;
      if (c.type.trapped && !c.freed) {
        if (rnd() < 0.6) { c.freed = true; add(t, "freed", `${clk(t)} {${side}}: ${p.n} frees the trapped civilian ${c.id} on floor ${c.floor}. The rescue can begin next.`, p.n); }
        else add(t, "trapped attempt", `${clk(t)} {${side}}: ${p.n} fails to free the trapped civilian ${c.id} on floor ${c.floor}.`, p.n);
      } else {
        const chance = Math.max(5, Math.min(95, c.type.base - (burnFl ? 15 : 0) + (alarm && !c.type.trapped ? 15 : 0)));
        if (rnd() * 100 < chance) {
          c.status = "rescued"; clocks[p.n] += CARRY;
          pts.score += 5; pts.rescued++; box[p.n].civilians++;
          box[p.n].fp += 2 + (c.type.difficult ? 1 : 0) + (burnFl ? 1 : 0);
          if (c.type.difficult || burnFl) add(t, "rescued", `${clk(t)} {${side}}: ${p.n} brings out the ${c.type.label} from floor ${c.floor}${burnFl ? ", a burning floor" : ""} (+${2 + (c.type.difficult ? 1 : 0) + (burnFl ? 1 : 0)}).`, p.n);
          left[c.floor]--;
          if (left[c.floor] === 0) { pts.score += 3; pts.floors++; box[p.n].floors++; box[p.n].fp += 1; add(t, "floor cleared", `${clk(t)} {${side}}: Floor ${c.floor} is completely cleared (+1 for ${p.n}, +3 team).`, p.n); }
        } else if (burnFl && rnd() < 0.3) {
          c.status = "perished"; pts.perished++; box[p.n].perished++; box[p.n].fp -= 5;
          add(t, "perished", `${clk(t)} {${side}}: ${c.type.label.charAt(0).toUpperCase() + c.type.label.slice(1)} ${c.id} dies on burning floor ${c.floor}. That is a preventable rescue failure for ${p.n} (-5).`, p.n);
        } else if (burnFl && rnd() < 0.25) {
          c.status = "unaccounted"; box[p.n].abandons++; box[p.n].fp -= 3;
          add(t, "abandoned", `${clk(t)} {${side}}: ${p.n} has to abandon the ${c.type.label} on burning floor ${c.floor} (-3).`, p.n);
        }
      }
      // injury check after every attempt
      if (rnd() < (burnFl ? 0.05 : 0.01)) {
        downed[p.n] = true; box[p.n].incapacitated++;
        add(t, "injury", `${clk(t)} {${side}}: ${p.n} is overcome by smoke and goes down.`, p.n);
      }
    }

    // exit: anyone left downed is a casualty; everyone else makes it out 90% of the time
    team.forEach((p) => {
      if (!downed[p.n] && rnd() < 0.9) { box[p.n].escapes++; box[p.n].fp += 2; pts.escapes++; }
      else { box[p.n].casualties++; box[p.n].fp -= 8; pts.casualties++; pts.score -= 15; add(WARN, "casualty", `${clk(WARN)} {${side}}: ${p.n} ${downed[p.n] ? "is still inside, incapacitated, at the deadline" : "does not make it out before the deadline"} and is a casualty (-8, team -15).`, p.n); }
    });
    if (pts.escapes === team.length && pts.casualties === 0) { pts.score += 20; add(WARN, "escape bonus", `{${side}}: all ${team.length} firefighters escape. The team earns the +20 escape bonus.`); }
    else add(WARN, "no escape bonus", `{${side}}: ${pts.escapes} of ${team.length} firefighters escape. No +20 escape bonus.`);

    // civilians still not rescued at the deadline
    civs.forEach((c) => {
      if (c.status === "perished") pts.score -= 10;
      else if (c.status !== "rescued") { pts.score -= 5; pts.lost++; }
    });
    add(30, "final", `30:00: ${side === "A" ? "Franchise A" : "Franchise B"} ends with ${pts.rescued} of 50 civilians rescued, ${pts.perished} confirmed dead, and ${pts.lost - pts.perished < 0 ? 0 : pts.lost - pts.perished} unaccounted for.`);
    return { pts, out };
  }

  const A = runSide(teamA, "A"), B = runSide(teamB, "B");
  const log = [...common, ...A.out, ...B.out].sort((x, y) => x.t - y.t);
  finishBox(box, roster);
  const scoreA = r1(A.pts.score), scoreB = r1(B.pts.score);
  const row = (s) => [
    { label: "Team points", value: r1(s.score) },
    { label: "Civilians rescued", value: `${s.rescued} of 50` },
    { label: "Civilians lost", value: s.lost },
    { label: "Floors cleared", value: s.floors },
    { label: "Firefighters escaped", value: `${s.escapes} of 7` },
    { label: "Casualties", value: s.casualties },
  ];
  return {
    box, log,
    winnerTeam: scoreA >= scoreB ? "A" : "B", scoreA, scoreB,
    columns: [
      { k: "civilians", label: "Rescued", tip: "Civilians rescued, +2 FP each (+1 difficult, +1 burning floor)" },
      { k: "floors", label: "Floors", tip: "Floors cleared, +1 FP each" },
      { k: "objectives", label: "Objectives", tip: "Objectives completed, +2 FP each" },
      { k: "teamRescues", label: "Teammates", tip: "Teammates rescued, +3 FP each" },
      { k: "escapes", label: "Escapes", tip: "Escaped the building, +2 FP each" },
      { k: "casualties", label: "Casualties", tip: "Casualty, -8 FP" },
    ],
    teamStats: { A: row(A.pts), B: row(B.pts) },
    resultLine: `Team points: ${scoreA} to ${scoreB}`,
    scoringKey: [
      { label: "Firefighter enters building", pts: 2 }, { label: "Civilian rescued", pts: 2 },
      { label: "Difficult civilian rescued", pts: 1 }, { label: "Rescued from a burning floor", pts: 1 },
      { label: "Floor cleared", pts: 1 }, { label: "Objective completed", pts: 2 },
      { label: "Objective assist", pts: 1 }, { label: "Teammate rescued", pts: 3 },
      { label: "Escapes the building", pts: 2 }, { label: "Incapacitated and rescued", pts: -2 },
      { label: "Casualty", pts: -8 }, { label: "Abandons a civilian", pts: -3 },
      { label: "Preventable failure causing a death", pts: -5 },
    ],
  };
}

// ============================= DODGEBALL BLITZ =============================
// Scoring: hit +3; catch +5; dodge streak +3 (every 3 straight dodges); elimination +5; final player +10
function simDodgeballBlitzOld(teamA, teamB, weights, duration) {
  const volleys = duration === "short" ? 5 : duration === "long" ? 12 : 8;
  const roster = [...teamA, ...teamB];
  const sideOf = sideOfFn(teamA);
  const box = newBox(roster, { throws: 0, hits: 0, hitPct: 0, elims: 0, catches: 0, dodges: 0, bestDodgeStreak: 0, streakBonus: 0, timesOut: 0, revives: 0, roundOut: 0, finalPlayer: 0 });
  const alive = {}, dstreak = {};
  roster.forEach((p) => { alive[p.n] = true; dstreak[p.n] = 0; });
  const benchA = [], benchB = [];
  const log = [];
  const liveOf = (s) => roster.filter((p) => alive[p.n] && sideOf(p) === s);
  let v = 0;
  while (v < volleys && liveOf("A").length && liveOf("B").length) {
    v++;
    const order = roster.filter((p) => alive[p.n]).sort(() => rnd() - 0.5);
    order.forEach((th) => {
      if (!alive[th.n]) return;
      const s = sideOf(th), es = s === "A" ? "B" : "A";
      const targets = liveOf(es);
      if (!targets.length) return;
      if (rnd() < catastropheChance(th, volleys)) {
        const c = markCatastrophe(box, th, "takes a ball to the face and is knocked cold");
        alive[th.n] = false; box[th.n].roundOut = v; box[th.n].timesOut++; (s === "A" ? benchA : benchB).push(th);
        log.push({ side: s, round: v, player: th.n, type: "catastrophe", text: `Volley ${v}: DISASTER — ${th.n} ${c.text} (${c.penalty} fantasy points).` });
        return;
      }
      const tg = weightedPick(targets, (t) => 1 / (finalPerformance(t, weights) + 10));
      const tp = finalPerformance(th, weights), cp = finalPerformance(tg, weights);
      box[th.n].throws++;
      if (cp > tp - 2 && rnd() < 0.25) {
        box[tg.n].catches++; box[tg.n].fp += 5; alive[th.n] = false; box[th.n].timesOut++; box[th.n].roundOut = v; (s === "A" ? benchA : benchB).push(th);
        let rev = "";
        const bench = es === "A" ? benchA : benchB;
        const back = bench.find((p) => !box[p.n].catastrophe && !alive[p.n]);
        if (back) { alive[back.n] = true; bench.splice(bench.indexOf(back), 1); box[tg.n].revives++; rev = ` ${back.n} is brought back into the game!`; }
        dstreak[tg.n]++;
        log.push({ side: es, round: v, player: tg.n, victim: th.n, type: "catches it — thrower is out!", nth: box[tg.n].catches, runFp: r1(box[tg.n].fp), text: `Volley ${v}: ${tg.n} CATCHES ${th.n}'s throw (+5) and ${th.n} is out! That is catch number ${box[tg.n].catches} for ${tg.n}.${rev}` });
      } else if (tp > cp) {
        box[th.n].hits++; box[th.n].elims++; box[th.n].fp += 3 + 5; alive[tg.n] = false; box[tg.n].timesOut++; box[tg.n].roundOut = v; (es === "A" ? benchA : benchB).push(tg); dstreak[th.n] = Math.max(0, dstreak[th.n]);
        dstreak[tg.n] = 0;
        log.push({ side: s, round: v, player: th.n, victim: tg.n, type: "lands the hit — eliminated", nth: box[th.n].hits, runFp: r1(box[th.n].fp), text: `Volley ${v}: ${th.n} NAILS ${tg.n} (hit +3, elimination +5). That is hit number ${box[th.n].hits} for ${th.n}; ${liveOf("A").length} left for {A}, ${liveOf("B").length} for {B}.` });
      } else {
        box[tg.n].dodges++; dstreak[tg.n]++;
        box[tg.n].bestDodgeStreak = Math.max(box[tg.n].bestDodgeStreak, dstreak[tg.n]);
        let bt = "";
        if (dstreak[tg.n] % 3 === 0) { box[tg.n].fp += 3; box[tg.n].streakBonus++; bt = ` That is ${dstreak[tg.n]} dodges in a row (+3)!`; }
        if (bt || rnd() < 0.15) log.push({ side: es, round: v, player: tg.n, victim: th.n, type: "dodges the throw", runFp: r1(box[tg.n].fp), text: `Volley ${v}: ${tg.n} slips ${th.n}'s throw.${bt}` });
      }
    });
  }
  const la = liveOf("A").length, lb = liveOf("B").length;
  const winSide = la === lb ? ((teamA.reduce((s, p) => s + box[p.n].hits, 0) >= teamB.reduce((s, p) => s + box[p.n].hits, 0)) ? "A" : "B") : la > lb ? "A" : "B";
  const winners = liveOf(winSide);
  if (winners.length) {
    const fin = winners.length === 1 ? winners[0] : [...winners].sort((a, b) => box[b.n].fp - box[a.n].fp)[0];
    box[fin.n].fp += 10; box[fin.n].finalPlayer = 1;
    log.push({ side: winSide, round: v, player: fin.n, type: "last player standing", text: `${fin.n} is the final player on the court for {${winSide}} (+10)! {${winSide}} wins with ${winners.length} still standing.` });
  }
  roster.forEach((p) => { const b = box[p.n]; b.hitPct = b.throws ? Math.round((b.hits / b.throws) * 100) : 0; });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  return {
    box, log, winnerTeam: winSide, scoreA: fa, scoreB: fb,
    columns: [{ k: "throws", label: "Throws", tip: "Throws attempted" }, { k: "hits", label: "Hits", tip: "Hits, +3 FP each" }, { k: "hitPct", label: "Hit%", tip: "Throw accuracy" }, { k: "elims", label: "Elims", tip: "Eliminations, +5 FP each" }, { k: "catches", label: "Catches", tip: "Catches, +5 FP each" }, { k: "dodges", label: "Dodges", tip: "Throws dodged" }, { k: "bestDodgeStreak", label: "Dodge streak", tip: "Longest dodge streak" }, { k: "streakBonus", label: "Streak bonus", tip: "+3 FP per 3 dodges in a row" }, { k: "revives", label: "Revives", tip: "Teammates brought back by catches" }, { k: "timesOut", label: "Times out", tip: "Times eliminated" }, { k: "roundOut", label: "Out vol.", tip: "Volley of final elimination (0 = survived)" }, { k: "finalPlayer", label: "Final", tip: "Final player bonus +10 FP" }, { k: "participation", label: "Part.", tip: "Participation credit" }],
    teamStats: { A: [{ label: "Players left", value: `${la}/${teamA.length}` }, { label: "Hits", value: teamA.reduce((s, p) => s + box[p.n].hits, 0) }, { label: "Catches", value: teamA.reduce((s, p) => s + box[p.n].catches, 0) }], B: [{ label: "Players left", value: `${lb}/${teamB.length}` }, { label: "Hits", value: teamB.reduce((s, p) => s + box[p.n].hits, 0) }, { label: "Catches", value: teamB.reduce((s, p) => s + box[p.n].catches, 0) }] },
    resultLine: `Players left standing: ${la} to ${lb}`,
    scoringKey: [{ label: "Hit", pts: 3 }, { label: "Catch", pts: 5 }, { label: "Dodge streak (every 3)", pts: 3 }, { label: "Elimination", pts: 5 }, { label: "Final player", pts: 10 }, { label: "Participation", pts: "1.0-3.0" }, { label: "Catastrophe (knocked cold)", pts: "-5 to -14" }],
  };
}

// ============================= FAMILY FEUD =============================
// Scoring: correct answer +3; top answer +5 (on top); steal +8; winning round +10 (split across the team)
function simFamilyFeudOld(teamA, teamB, weights, duration) {
  const rounds = duration === "short" ? 4 : duration === "long" ? 8 : 6;
  const roster = [...teamA, ...teamB];
  const box = newBox(roster, { answers: 0, topAnswers: 0, strikes: 0, stealTries: 0, steals: 0, faceoffs: 0, faceoffsWon: 0, roundShare: 0 });
  const log = [];
  const idx = { A: 0, B: 0 };
  let wonA = 0, wonB = 0, boardsA = 0, boardsB = 0;
  const out = {};
  const nextOf = (team, side) => { const a = team.filter((p) => !out[p.n]); const pool = a.length ? a : team; return pool[idx[side]++ % pool.length]; };
  for (let r = 1; r <= rounds; r++) {
    const fa = nextOf(teamA, "A"), fb = nextOf(teamB, "B");
    box[fa.n].faceoffs++; box[fb.n].faceoffs++;
    const pa = finalPerformance(fa, weights), pb = finalPerformance(fb, weights);
    const ctrl = pa >= pb ? "A" : "B";
    const fw = ctrl === "A" ? fa : fb, fl = ctrl === "A" ? fb : fa;
    box[fw.n].faceoffsWon++;
    log.push({ side: ctrl, round: r, player: fw.n, victim: fl.n, type: "face-off", text: `Round ${r} face-off: ${fw.n} beats ${fl.n} to the buzzer and takes control for {${ctrl}}.` });
    const board = 4; let revealed = 0, strikes = 0, topSeen = false, resolved = false;
    const ctrlTeam = ctrl === "A" ? teamA : teamB;
    while (strikes < 3 && !resolved) {
      const ans = nextOf(ctrlTeam, ctrl);
      const perf = finalPerformance(ans, weights);
      if (rnd() < catastropheChance(ans, rounds * 3)) {
        const c = markCatastrophe(box, ans, "blurts out something so awful the host stops the show");
        out[ans.n] = true; strikes++;
        log.push({ side: ctrl, round: r, player: ans.n, type: "catastrophe", text: `Round ${r}: DISASTER — ${ans.n} ${c.text} (${c.penalty} fantasy points). That is a strike.` });
        continue;
      }
      if (perf > 9) {
        revealed++; box[ans.n].answers++; box[ans.n].fp += 3;
        let top = false;
        if (!topSeen && (perf > 16 || revealed === 1 && rnd() < 0.3)) { top = true; topSeen = true; box[ans.n].topAnswers++; box[ans.n].fp += 5; }
        log.push({ side: ctrl, round: r, player: ans.n, type: top ? "reveals the #1 answer" : "correct answer", nth: box[ans.n].answers, runFp: r1(box[ans.n].fp), text: `Round ${r}: ${ans.n} ${top ? "hits the #1 ANSWER (+3, +5 top answer)" : "finds a board answer (+3)"}. ${revealed} of ${board} revealed.` });
        if (revealed >= board) resolved = true;
      } else {
        strikes++; box[ans.n].strikes++;
        log.push({ side: ctrl, round: r, player: ans.n, type: `strike ${strikes}`, text: `Round ${r}: ${ans.n} gets a big red X! Strike ${strikes}.` });
      }
    }
    let roundWinner = ctrl;
    if (resolved) { if (ctrl === "A") boardsA++; else boardsB++; }
    else {
      const stealSide = ctrl === "A" ? "B" : "A";
      const st = nextOf(stealSide === "A" ? teamA : teamB, stealSide);
      box[st.n].stealTries++;
      const sp = finalPerformance(st, weights);
      if (sp > 8) { box[st.n].steals++; box[st.n].fp += 8; roundWinner = stealSide; log.push({ side: stealSide, round: r, player: st.n, type: "steals the round!", nth: box[st.n].steals, runFp: r1(box[st.n].fp), text: `Round ${r}: ${st.n} STEALS the round for {${stealSide}} (+8)!` }); }
      else log.push({ side: stealSide, round: r, player: st.n, type: "steal attempt fails", text: `Round ${r}: ${st.n} tries the steal and misses. {${ctrl}} keeps the round.` });
    }
    const wt = roundWinner === "A" ? teamA : teamB;
    wt.forEach((p) => { box[p.n].fp += 10 / wt.length; box[p.n].roundShare = r1(box[p.n].roundShare + 10 / wt.length); });
    if (roundWinner === "A") wonA++; else wonB++;
    log.push({ side: roundWinner, round: r, type: "round won", text: `Round ${r} goes to {${roundWinner}} (+10 split across the team). Rounds: {A} ${wonA}, {B} ${wonB}.` });
  }
  finishBox(box, roster);
  const fa2 = fpSum(box, teamA), fb2 = fpSum(box, teamB);
  return {
    box, log, winnerTeam: wonA === wonB ? (fa2 >= fb2 ? "A" : "B") : wonA > wonB ? "A" : "B", scoreA: fa2, scoreB: fb2,
    columns: [{ k: "faceoffs", label: "Face-offs", tip: "Face-offs played" }, { k: "faceoffsWon", label: "FO won", tip: "Face-offs won" }, { k: "answers", label: "Answers", tip: "Board answers found, +3 FP each" }, { k: "topAnswers", label: "Top ans.", tip: "#1 answers, +5 FP each" }, { k: "strikes", label: "Strikes", tip: "Strikes given" }, { k: "stealTries", label: "Steal tries", tip: "Steal attempts" }, { k: "steals", label: "Steals", tip: "Successful steals, +8 FP each" }, { k: "roundShare", label: "Round pts", tip: "Share of the +10 round-win bonus" }, { k: "participation", label: "Part.", tip: "Participation credit" }],
    teamStats: { A: [{ label: "Rounds won", value: wonA }, { label: "Boards cleared", value: boardsA }], B: [{ label: "Rounds won", value: wonB }, { label: "Boards cleared", value: boardsB }] },
    resultLine: `Rounds won: ${wonA} to ${wonB}`,
    scoringKey: [{ label: "Correct answer", pts: 3 }, { label: "Top answer (extra)", pts: 5 }, { label: "Steal", pts: 8 }, { label: "Winning round (split across team)", pts: 10 }, { label: "Participation", pts: "1.0-3.0" }, { label: "Catastrophe (on-air disaster)", pts: "-5 to -14" }],
  };
}

// ============================= SHARK TANK (official rules) =============================
// Two teams of four entrepreneurs. Six alternating presentations, three per team, each with two presenters from that team.
// Five angel investors judge each pitch. Fantasy: pitch quality +3 to +8 (rated Below Average to Exceptional), investor interest +3 per investor (max +15),
// deal secured +10 (once per presentation, a joint deal counts once), investment value $1 = 0.000001 points, no deal and disaster -5 (event judge).
// Every point above is paid to both presenters of that pitch. No participation points, since the rules do not list them.
// Investors are fictional angels, not real people.
const ST_INVESTORS = ["Vivian Hale", "Dorian Pike", "Marisol Quinn", "Theo Strand", "Ingrid Vance"];
// fictional panel with the personalities of the show: interest and check size multiply the base odds, eq shifts the equity asked
const ST_PERSONA = {
  "Vivian Hale": { interest: 0.8, check: 1.0, eq: 5 },    // the numbers shark: blunt, tough on equity, quick to say I'm out
  "Dorian Pike": { interest: 1.1, check: 1.4, eq: 0 },    // the big-bet tech investor: writes the biggest checks
  "Marisol Quinn": { interest: 1.2, check: 1.0, eq: -3 }, // the brand and fashion eye: generous, loves a strong brand
  "Theo Strand": { interest: 1.0, check: 0.9, eq: 0 },    // the steady operator: careful checks, asks about delivery
  "Ingrid Vance": { interest: 1.15, check: 0.9, eq: -2 }, // the product and retail expert: fair on equity for consumer goods
};

// Specific pitches for well-known characters. A pitch for one of these names is drawn from its list.
const ST_CHAR_PITCH = {
  "Mario Mario": ["a turbo plunger that clears any pipe in one stomp", "a pipe-wrench set that fits every warp pipe in the kingdom"],
  "Luigi Mario": ["a ghost-proof flashlight for hunting clogged drains", "a mansion-grade vacuum that sucks up anything, including Boos"],
  "Wolverine": ["a kitchen knife set forged from adamantium that never needs sharpening", "a claw-shaped paring knife for slicing bagels and meat alike"],
  "Batman": ["a utility-belt cheese grater with a built-in grappling hook", "a midnight-black smoke alarm that shows up only when you need it"],
  "Superman": ["a solar-powered blender that makes smoothies in seconds", "a heat-vision toaster with a spotless record"],
  "Ironman": ["a self-heating espresso machine with voice control", "an AI-powered thermostat that learns your schedule"],
  "Thor": ["a thunder-charged lightning rod for your home", "a hammer-shaped nutcracker that never misses"],
  "The Incredible Hulk": ["a stress-ball line that never stops bouncing back", "a bench press with a self-adjusting weight stack"],
  "Spiderman": ["a web-slinging laundry line that folds clothes as it goes", "a grip-glove set for climbing stairs in a hurry"],
  "Captain America": ["a shield-shaped frying pan with a lifetime warranty", "a red-white-and-blue patriotic barbecue set"],
  "Harry Potter": ["a broomstick-powered tennis racket that always returns the ball", "a wand-shaped toothbrush with a built-in timer"],
  "Hermione Granger": ["a color-coded study planner with a built-in memory charm", "a self-organizing library catalog for your whole home"],
  "Albus Dumbledore": ["a lemon-drop candy line with a surprising flavor each time", "a telescope that predicts the weather"],
  "Rubeus Hagrid": ["a pet-food line for dragons and other large creatures", "a hand-carved cuckoo clock that wakes you at dawn"],
  "Lord Voldemort": ["a dark-cloaked luxury moisturizer that makes you fear your own reflection", "a pocketknife that remembers everything it has cut"],
  "Goku": ["a training weight set that gets heavier the harder you push", "a cloud-shaped bean bag that flies you to the store"],
  "Vegeta": ["an elite gym membership with a no-quit guarantee", "a prestige gravity chamber for your garage"],
  "Pikachu": ["a lightning-charged phone charger that lasts all week", "an electric fondue set that cooks in seconds"],
  "Darth Vader": ["a breathing-mask air purifier with a rhythmic hum", "a sleek black intercom system for your whole empire"],
  "Yoda": ["a fitness-training app that teaches patience and balance", "a small mossy plant set that grows wisdom"],
  "Han Solo": ["a fast-freight shipping company that gets it there in twelve parsecs", "a dice-based poker table that never loses"],
  "Bugs Bunny": ["a carrot-flavored energy drink in six wacky flavors", "a hole-in-the-wall waiting room with a surprise exit"],
  "Daffy Duck": ["a self-stirring flame-proof cooking pan", "a golf-ball-shaped trophy case that wins every time"],
  "Popeye": ["a spinach-powered blender that tastes like a steak", "a boat-sized anchor for a backyard pool"],
  "Sherlock Holmes": ["a magnifying glass subscription for every clue you ever miss", "a pipe-tobacco shop with a secret detective room"],
  "Ronald McDonald": ["a burger-shaped mattress for an extra-cozy night", "a golden fry-shaped flashlight"],
  "Mr. Clean": ["a bald-head-proof hair shampoo that gleams", "a self-scrubbing bathtub with a shiny finish"],
  "Kool-Aid Man": ["a wall-smashing lemonade pitcher that walks", "a party-punch cooler that refills itself"],
  "Gandalf the White": ["a fireworks display for birthday parties that also lights your path", "a pipe-weed subscription with a wizard's guarantee"],
  "Hercules": ["a twelve-labor fitness program with a new trial each week", "a heavy-duty garden hose for mythical hydras"],
  "Zeus": ["a lightning-rod patio umbrella for stormy weather", "a thunderbolt-powered hair dryer"],
  "Medusa": ["a snake-shaped hairpiece for bold personalities", "a mirror-polished snakeskin wallet that stares back"],
  "Dr. Doom": ["an iron-clad cookware line that never scratches", "a royal-blue stealth ottoman with built-in charger"],
  "Joker": ["a laughing gas-powered confetti cannon for parties", "a joy-buzzer toothbrush with a sinister grin"],
  "Harley Quinn": ["a mallet-shaped pizza cutter with a bounce", "a neon-pink roller skate for two"],
  "Wonder woman": ["a golden lasso for keeping your snacks in one place", "a tiara-shaped cake pan with a tiara built in"],
  "Indiana Jones": ["a bullwhip-powered pasta maker", "an ancient-artifact insurance plan"],
  "John Wick": ["a pencil that writes perfectly every time", "a dog-training course with a no-nonsense policy"],
  "Rocky Balboa": ["a meat-tenderizer that works like a boxing glove", "a raw-egg protein drink with a rocky road flavor"],
  "Kirby": ["a pink-puffy pillow that inhales your dust", "a sandwich-shaped mini-fridge that swallows your leftovers"],
  "Link": ["a fairy-powered lantern that lights any dark room", "a hylian shield-shaped cutting board"],
  "Princess Zelda": ["a royal-blue wand that waves away the dust", "a triforce-patterned tea set for two"],
  "Master Chief": ["a helmet-mounted HUD that tells you the score", "a titanium armor kit for weekend warriors"],
  "Kratos": ["a blade-on-a-chain pot hanger that never tangles", "a godly-strength wheelbarrow with a fire-breathing wheel"],
  "Pac-Man": ["a dot-eating vacuum that cleans up every crumb", "a maze-patterned doormat that tracks your steps"],
  "Groot": ["a tree-trunk sofa that grows a new branch every year", "a one-word friendship bracelet that says I am Groot"],
  "Deadpool": ["a talking-taco food truck with a nonstop fourth wall", "a chimichanga-flavored energy bar with lots of commentary"],
  "Spock": ["a logic-based budget app that never gets emotional", "a vulcan-patterned sweater set for a crisp climate"],
  "Scotty": ["a transporter-powered luggage service", "a warp-speed microwave that heats in a blink"],
  "Chewbacca": ["a fur-coat line for sub-zero escape pods", "a bowcaster-shaped hockey stick"],
  "T-800": ["a terminator-grade padlock set that cannot be opened", "a shotgun-shaped leaf blower"],
  "Optimus Prime": ["a semi-truck-shaped moving van that drives itself", "a transforming garden shed with a rescue crew"],
  "Baymax": ["a soft health-check robot that gives hugs on demand", "an inflatable first-aid kit with a friendly voice"],
  "Bender Bending Rodriguez": ["a bending-unit robotic cocktail bartender", "a shiny metal grill that sings while it cooks"],
  "Donkey Kong": ["a banana-bunch organic juice bar", "a barrel-shaped rolling suitcase with a big punch"],
  "Captain Falcon": ["a racing-suit line for drivers in a hurry", "a falcon-punch sports drink with a jolt"],
  "Shrek": ["a swamp-scented candle that smells like home", "an onion-flavored ogre-sized trail mix"],
  "Puss in Boots": ["a leather-boot line with extra swagger", "a feline-friendly cape set for the cat lover"],
  "Pinocchio": ["an honesty-detecting nose sensor for job interviews", "a wooden marionette rocking chair"],
};
const ST_TEAM_PITCH = {
  "Egypt": ["a pyramid-shaped mattress that keeps you cool all night", "a gold-plated sarcophagus-style sleeping pod", "a sundial-powered alarm clock with a scarab charm"],
  "Ancient Greek": ["a laurel-crown fashion line for the modern athlete", "a bronze-shield cookware set that never dents", "a labyrinth-themed escape room for families"],
  "Mythical Creatures": ["a cave-dwelling bed-and-breakfast with monster-friendly service", "a moss-coated sofa that breathes with you", "a legendary-creature pet grooming kit"],
  "Folk Heroes": ["a frontier-style log cabin kit you assemble in a day", "a cowboy-hat-shaped cooking pot with a lasso handle", "a tall-tale gift shop with a warranty for every story"],
  "Middle Earth": ["a hobbit-sized pipe weed cabinet with a fireplace", "a ring-shaped wireless earbud case with a dramatic reveal", "a forest-trail hiking boot made from elven leather"],
  "Protagonists": ["a deerstalker-hat fashion line for detectives", "a knight's-table dining set for six", "a Victorian gentleman's shaving kit with a secret compartment"],
  "Hogwarts": ["a self-stirring cauldron for school lunches", "a broomstick-powered gym bag that flies to class", "a house-colors sweatshirt line for every common room"],
  "Far Far Away": ["a fairy-tale bedtime story subscription", "a gingerbread-house kit with a sturdy structure", "a shoe-shaped storage ottoman for every cupboard"],
  "Justice League": ["a super-strong vacuum for the whole neighborhood", "a hero-grade laundry detergent that cleans in one pass", "a crime-alert home security system with a cape-shaped siren"],
  "Batman Villains": ["a riddle-based puzzle game for the whole family", "a cat-burglar-style home security system that always gets in", "a toxic-free garden planter with a ruthless fan club"],
  "DC Villains": ["a world-conquest-scale catering company", "a doomsday-proof emergency preparedness kit", "a mind-control-free productivity app"],
  "DC Heroes": ["a mystic-grade meditation app with a spellbook library", "a grappling-hook gym kit for the weekend warrior", "a sword-and-shield home decor line"],
  "Avengers": ["a team-assembled meal-prep service", "an AI butler that runs your whole home", "a multiverse-proof insurance plan"],
  "X-men": ["a mutant-friendly school for gifted kids", "a sunglasses line that blocks mind reading", "a home gym for super-powered training"],
  "Marvel Heroes": ["a web-slinging rope-and-harness for window washers", "a stretchy-fabric athletic line", "a spectral-glow flashlight for haunted houses"],
  "Marvel Villains": ["a hostile-takeover real estate company", "a mind-stone-powered luxury watch", "a symbiote-based cleaning service with a sticky finish"],
  "Disney Characters": ["a wish-granting gift card for birthday parties", "a sparkling snow-globe line for the holidays", "a jungle-themed kids' playground kit"],
  "Dragonball": ["a super-saiyan gym membership with power-level tracking", "a capsule-sized storage locker for your whole apartment", "a dragon-ball-shaped throw pillow line"],
  "Looney Tunes": ["an exploding-cake bakery with a no-refund policy", "a rocket-powered roller skate for short trips", "a trapdoor-equipped laundry chute for quick escapes"],
  "Cartoons": ["a turtle-shell backpack with a pizza dispenser", "a gadget-filled tool bag with a built-in alarm", "a rescue-ready planet-saving recycling program"],
  "Movie Monsters": ["a bat-friendly apartment with vampire-approved hours", "a marshmallow-shaped bean bag that never sinks", "a haunted-house tour with a jump-scare guarantee"],
  "WWE": ["a championship-belt-shaped trophy cabinet", "a steel-chair furniture line for the whole family", "a body-slam-proof mattress with a bounce"],
  "Movie Heroes": ["a bullwhip-tough leather jacket line", "a matrix-style virtual reality headset", "a training montage fitness program"],
  "Commercial Mascots": ["a mascot-shaped drive-through restaurant", "a bunny-powered battery subscription", "a giant-green-mascot cleaning supply line"],
  "Aliens": ["a phone-home long-distance calling service", "a probe-proof dental cleaning kit", "a tentacled fry-cook appliance"],
  "Star Wars": ["a lightsaber-shaped barbecue tool set", "a moisture-farm-grade water filter", "a droid-run cleaning service with a fancy beeping voice"],
  "Star Trek": ["a warp-speed express coffee bar", "a holodeck-based vacation package", "a transporter-enabled moving company"],
  "Robots": ["a self-folding laundry robot for the whole home", "a giant-fighting-robot toy line for kids", "a voice-activated kitchen assistant with a hug setting"],
  "Video Games": ["a power-up-themed coffee subscription", "a speedrun-friendly gaming chair", "a princess-rescue event planner"],
  "Mushroom Kingdom": ["a power-up-shaped energy snack line", "a warp-pipe plumbing service for every home", "a mushroom-shaped cushion that bounces you higher"],
  "Pokemon": ["a Poke Ball-shaped storage drawer system", "a monster-catching backpack with a bright light", "a battle-ready fitness tracker that evolves with you"],
  "Super Smash Bros": ["a fighting-game arcade bar with a smash-hit menu", "a power-up snack box with a surprise every week", "a stage-builder kit for backyard parties"],
};
function stPitchFor(name) {
  const specific = ST_CHAR_PITCH[name];
  if (specific && specific.length) return specific[Math.floor(rnd() * specific.length)];
  const pool = (typeof POOL_BY_NAME !== "undefined" && POOL_BY_NAME[name]) || null;
  const team = pool ? pool.team : "";
  const list = ST_TEAM_PITCH[team] || ["a brand-new product line for fans of this character"];
  return list[Math.floor(rnd() * list.length)] + " from " + name;
}

const ST_ORDER = [
  { n: 1, side: "A", pair: [0] }, { n: 2, side: "B", pair: [0] }, { n: 3, side: "A", pair: [1, 2] },
  { n: 4, side: "B", pair: [1, 2] }, { n: 5, side: "A", pair: [3] }, { n: 6, side: "B", pair: [3] },
];
const ST_QUALITY = { 3: "Below Average", 4: "Average", 5: "Good", 6: "Very Good", 7: "Excellent", 8: "Exceptional" };
const stFmt = (x) => Math.round(x).toLocaleString("en-US");

function simSharkTank(teamA, teamB, weights, duration) {
  const T = { A: teamA.slice(0, 4), B: teamB.slice(0, 4) };
  const roster = [...T.A, ...T.B];
  const box = newBox(roster, { pitches: 0, interest: 0, deals: 0, capital: 0, catastrophes: 0, pitchQ: 0, bestPres: -99 });
  const log = [];
  const say = (t, side, player, type, text) => log.push({ side, round: t, player, type, text, raw: "pbp" });
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const tally = { A: { deals: 0, capital: 0 }, B: { deals: 0, capital: 0 } };

  ST_ORDER.forEach((pres) => {
    const snapMem = pres.pair.map((i) => T[pres.side][i]).filter(Boolean);
    const snapFp = snapMem.map((p) => box[p.n].fp);
    try {
    const members = pres.pair.map((i) => T[pres.side][i]).filter(Boolean);
    if (members.length < 1) return;
    const names = members.map((p) => p.n);
    const who = names.join(" and ");
    const pv = members.map((p) => finalPerformance(p, weights) + (rnd() - 0.5) * 3);
    const avg = pv.reduce((s, x) => s + x, 0) / pv.length;
    const q = clamp(Math.round(5.5 + (avg - 15) / 3 + (rnd() - 0.5) * 2), 3, 8);
    // the pitch belongs to the lead presenter: the one with the stronger performance this round
    const lead = members.length === 2 && pv[1] > pv[0] ? members[1] : members[0];
    const idea = stPitchFor(lead.n);
    say(pres.n, pres.side, lead.n, "pitch start", `Presentation ${pres.n} for {${pres.side}}: ${who} pitch ${idea} to the five investors. ${lead.n} leads the pitch.`);

    // a disaster can sink the pitch: the event judge awards the penalty, and a failed deal alone does not
    const disasterChance = clamp(0.02 + (12 - avg) * 0.01, 0.01, 0.1);
    const disaster = rnd() < disasterChance;
    const qualityLine = `The pitch lands as ${ST_QUALITY[q]}, worth ${q} points to each presenter.`;
    say(pres.n, pres.side, names[0], "pitch quality", qualityLine);
    members.forEach((p) => { box[p.n].pitches++; box[p.n].fp += q; box[p.n].pitchQ += q; });

    // each investor decides on their own
    const interest = ST_INVESTORS.map((inv) => ({ inv, yes: rnd() < clamp((0.25 + (avg - 12) * 0.03 + (q - 5) * 0.05) * ST_PERSONA[inv].interest, 0.05, 0.9) }));
    const interested = interest.filter((x) => x.yes).map((x) => x.inv);
    interest.filter((x) => !x.yes).forEach((x) => say(pres.n, pres.side, names[0], "reject", `${x.inv}: "I'm out!"`));
    interested.forEach((inv) => {
      say(pres.n, pres.side, names[0], "interest", `${inv} shows genuine interest in the business. Three points for each presenter.`);
      members.forEach((p) => { box[p.n].interest++; box[p.n].fp += 3; });
    });

    if (disaster) {
      say(pres.n, pres.side, names[0], "disaster", `The pitch collapses in a disaster and nobody offers a deal. The event judge awards a five point penalty to each presenter.`);
      members.forEach((p) => { box[p.n].catastrophes++; box[p.n].fp -= 5; });
      return;
    }
    if (!interested.length) {
      say(pres.n, pres.side, names[0], "no deal", `Nobody on the panel offers a deal. No deal for ${who}.`);
      return;
    }

    // offers: each interested investor may make one; some pool their money into a joint offer
    const offerers = interested.filter(() => rnd() < 0.8);
    if (!offerers.length) {
      say(pres.n, pres.side, names[0], "no deal", `The interested investors stay on the fence and make no offer. No deal for ${who}.`);
      return;
    }
    const base = 25000 * Math.round(clamp(4 + (q - 3) * 1.5 + rnd() * 6, 2, 20));
    let eq = clamp(Math.round(5 + rnd() * 25), 5, 40);
    const joint = offerers.length >= 2 && rnd() < 0.2;
    const invs = joint ? offerers.slice(0, 2) : [offerers[0]];
    const offer = joint ? invs.map((inv) => ({ inv, amt: Math.round(base / 2 / 25000) * 25000 })) : [{ inv: invs[0], amt: Math.max(25000, Math.round((base * ST_PERSONA[invs[0]].check) / 25000) * 25000) }];
    const offerAmt = offer.reduce((s, o) => s + o.amt, 0);
    if (!joint) eq = clamp(eq + ST_PERSONA[invs[0]].eq, 5, 40);
    const offerText = joint
      ? `${invs[0]} and ${invs[1]} offer $${stFmt(offerAmt)} together for ${eq} percent equity.`
      : `${invs[0]} offers $${stFmt(offerAmt)} for ${eq} percent equity.`;
    say(pres.n, pres.side, names[0], "offer", offerText);

    // the entrepreneurs accept, counter or reject
    const roll = rnd();
    const acceptP = clamp(0.5 + (q - 5) * 0.05, 0.2, 0.85);
    let finalAmt = offerAmt, dealReached = false;
    if (roll < acceptP) {
      dealReached = true;
      say(pres.n, pres.side, names[0], "accept", `${who} accept the offer.`);
    } else if (roll < acceptP + 0.3) {
      const counterAmt = Math.round((offerAmt * (1.05 + rnd() * 0.25)) / 25000) * 25000;
      say(pres.n, pres.side, names[0], "counter", `${who} counter at $${stFmt(counterAmt)}. The investors talk it over.`);
      if (rnd() < 0.6) {
        finalAmt = Math.round(((offerAmt + counterAmt) / 2) / 25000) * 25000;
        dealReached = true;
        say(pres.n, pres.side, names[0], "negotiation", `They settle on $${stFmt(finalAmt)}.`);
      } else {
        say(pres.n, pres.side, names[0], "walk away", `The investors walk away from the counter. No deal for ${who}.`);
      }
    } else {
      say(pres.n, pres.side, names[0], "reject offer", `${who} reject the offer. No deal.`);
    }

    if (dealReached) {
      const dealEq = eq;
      say(pres.n, pres.side, names[0], "deal", `Handshake! ${who}, with ${invs.join(" and ")}, shake on $${stFmt(finalAmt)} for ${dealEq} percent equity. The deal is final.`);
      members.forEach((p) => {
        box[p.n].deals++; box[p.n].capital += finalAmt;
        box[p.n].fp += 10 + finalAmt * 0.000001;
      });
      tally[pres.side].deals++; tally[pres.side].capital += finalAmt;
    }
    } finally {
      snapMem.forEach((p, k) => { box[p.n].bestPres = Math.max(box[p.n].bestPres, box[p.n].fp - snapFp[k]); });
    }
  });

  const scoreA = fpSum(box, T.A), scoreB = fpSum(box, T.B);
  const bestA = Math.max(...T.A.map((p) => box[p.n].bestPres)), bestB = Math.max(...T.B.map((p) => box[p.n].bestPres));
  const pqA = T.A.reduce((x, p) => x + box[p.n].pitchQ, 0), pqB = T.B.reduce((x, p) => x + box[p.n].pitchQ, 0);
  const pickSide = (a, b) => (a !== b ? (a > b ? "A" : "B") : null);
  // the team that secures the most investor money wins; ties fall back to fantasy points, then the other tie-breakers
  const winnerTeam = pickSide(tally.A.capital, tally.B.capital) || pickSide(scoreA, scoreB) || pickSide(tally.A.deals, tally.B.deals)
    || pickSide(bestA, bestB) || pickSide(pqA, pqB) || "A";
  say(6, winnerTeam, null, "result", `The Shark Tank is over. {${winnerTeam}} takes the win with ${stFmt(winnerTeam === "A" ? scoreA : scoreB)} points.`);
  roster.forEach((p) => { if (box[p.n]) box[p.n].participation = 0; });

  return {
    box, log, winnerTeam, scoreA, scoreB,
    columns: [
      { k: "pitches", label: "Pitches", tip: "Presentations made" },
      { k: "interest", label: "Interest", tip: "Investor interest, +3 each" },
      { k: "deals", label: "Deals", tip: "Deals secured, +10 each" },
      { k: "capital", label: "Capital", tip: "Dollars secured, $1 = 0.000001 points" },
      { k: "catastrophes", label: "Penalties", tip: "Disasters, -5 each" },
    ],
    teamStats: {
      A: [{ label: "Deals", value: tally.A.deals }, { label: "Capital", value: stFmt(tally.A.capital) }],
      B: [{ label: "Deals", value: tally.B.deals }, { label: "Capital", value: stFmt(tally.B.capital) }],
    },
    resultLine: `Deals: ${tally.A.deals} for {A}, ${tally.B.deals} for {B}. Capital: $${stFmt(tally.A.capital)} to $${stFmt(tally.B.capital)}`,
    scoringKey: [
      { label: "Pitch quality (Below Average to Exceptional)", pts: "+3 to +8" },
      { label: "Investor interest (per investor, max 15)", pts: 3 },
      { label: "Deal secured (once per presentation)", pts: 10 },
      { label: "Investment value, $1 = 0.000001", pts: "0.000001 per dollar" },
      { label: "Catastrophe (judge's call only, a no-deal scores zero)", pts: -5 },
    ],
  };
}

// ============================= BOXING / MMA RUMBLE (official rules) =============================
// Six fighters a side. The opening bouts pair fighter i from each side. Each bout has one winner, who advances and stays eligible,
// and one loser, who is out. Later bouts pair a surviving fighter from each side at random. A team wins when the other team has no fighters left.
// Bouts: five 3-minute rounds, three judges, 10-point must. A knockdown can end the bout by KO or TKO at once.
// Fantasy: fight appearance +5, participation +2. A decision win pays +10. A finish win pays its finish value instead of +10: KO +10, TKO +8, corner or referee stoppage +8, doctor stoppage or technical decision +5.
// Punch thrown +0.05, landed +0.25, power landed +0.4, avoided +0.05. Official round won +2. Knockdown scored +5, suffered -5, no knockdowns suffered +3.
// Fouls: warning -1 (first foul), point deduction -3 (third foul), low blow -2, headbutt -2, excessive holding -2, elbow -3, after the bell -3, on a downed opponent -5,
// unsportsmanlike conduct -3. Disqualification loss -10. Fight of the Night +5 to both fighters of the most exciting bout.
// Participation +2 for every rostered fighter.
const BX_FINISH = { KO: 10, TKO: 8, "corner stoppage": 8, "referee stoppage": 8, "doctor stoppage": 5, "technical decision": 5 };

function simBoxing(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB];
  const box = newBox(roster, { bouts: 0, wins: 0, koWins: 0, tkoWins: 0, roundsWon: 0, punchesLanded: 0, knockdownsScored: 0, knockdownsSuffered: 0, fouls: 0 });
  const log = [];
  const say = (r, side, player, type, text) => log.push({ side, round: r, player, type, text, raw: "pbp" });
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const alive = { A: teamA.slice(0, 6), B: teamB.slice(0, 6) };
  const pending = [];
  for (let i = 0; i < Math.min(alive.A.length, alive.B.length); i++) pending.push([alive.A[i], alive.B[i]]);
  const bouts = [];

  // one bout between a (side A) and b (side B). Returns the winner index, method and each fighter's tally.
  function runBout(n, a, b, opening) {
    const fs = [a, b].map((p, i) => ({ p, side: i === 0 ? "A" : "B", scoredKd: 0, sufferedKd: 0, fouls: 0, foulPts: 0, thrown: 0, landed: 0, power: 0, avoided: 0, roundsWon: 0 }));
    const label = opening ? "Opening bout" : "Bout";
    say(n, "A", null, "bout start", `${label} ${n}: ${a.n} for {A} against ${b.n} for {B}. Five rounds, three minutes each, and the loser is out of the rumble!`);
    let ended = null;
    for (let rd = 1; rd <= 5 && !ended; rd++) {
      const pv = [0, 1].map((i) => finalPerformance(fs[i].p, weights) + (rnd() - 0.5) * 3);
      const thrown = [0, 1].map((i) => Math.max(10, Math.round(24 + rnd() * 14 + (pv[i] - 14) * 0.5)));
      const landed = [0, 1].map((i) => Math.round(thrown[i] * clamp(0.34 + (pv[i] - pv[1 - i]) * 0.012, 0.15, 0.7)));
      const power = [0, 1].map((i) => Math.round(landed[i] * (0.2 + rnd() * 0.15)));
      const kd = [0, 1].map((i) => rnd() < clamp(0.02 + (pv[1 - i] - pv[i]) * 0.012, 0.005, 0.12));
      [0, 1].forEach((i) => {
        const f = fs[i], o = 1 - i;
        f.thrown += thrown[i]; f.landed += landed[i]; f.power += power[i]; f.avoided += thrown[o] - landed[o];
        if (kd[i]) { f.sufferedKd++; fs[o].scoredKd++; }
      });
      // fouls
      [0, 1].forEach((i) => {
        const f = fs[i];
        const roll = rnd();
        let foul = null;
        if (roll < 0.012) foul = ["a low blow", -2];
        else if (roll < 0.021) foul = ["a headbutt", -2];
        else if (roll < 0.029) foul = ["an elbow", -3];
        else if (roll < 0.035) foul = ["a punch after the bell", -3];
        else if (roll < 0.045) foul = ["excessive holding", -2];
        else if (roll < 0.049) foul = ["unsportsmanlike conduct", -3];
        else if (kd[1 - i] && roll < 0.06) foul = ["a punch on a fighter who is down", -5];
        if (!foul) return;
        f.fouls++; f.foulPts += foul[1];
        let note = "";
        if (f.fouls === 1) { f.foulPts -= 1; note = " The referee issues a warning."; }
        if (f.fouls === 3) { f.foulPts -= 3; note = " The referee deducts a point."; }
        say(n, f.side, f.p.n, "foul", `Foul! ${f.p.n} throws ${foul[0]}.${note}`);
        if (f.fouls >= 5) ended = { w: 1 - i, method: "DQ" };
      });
      // the judges score the round on the 10-point must
      const score = (i) => pv[i] + landed[i] * 0.04 + (kd[1 - i] ? 2 : 0) + (rnd() - 0.5) * 4;
      const votes = [0, 1, 2].map(() => (score(0) >= score(1) ? 0 : 1));
      const rw = votes.filter((v) => v === 0).length >= 2 ? 0 : 1;
      fs[rw].roundsWon++;
      const down = kd[0] ? `${fs[0].p.n} hits the canvas! The referee starts the count.` : kd[1] ? `${fs[1].p.n} hits the canvas! The referee starts the count.` : "";
      say(n, fs[rw].side, fs[rw].p.n, "round", `${down} Round ${rd} goes to ${fs[rw].p.n}, ${votes.filter((v) => v === rw).length} cards to nothing.`.trim());
      // knockdowns can end the bout
      for (let i = 0; i < 2 && !ended; i++) {
        if (!kd[i]) continue;
        const o = fs[1 - i];
        if (fs[i].sufferedKd >= 2 && rnd() < 0.6) ended = { w: 1 - i, method: "TKO" };
        else if (rnd() < 0.2) ended = { w: 1 - i, method: "KO" };
        if (ended) say(n, o.side, o.p.n, "ko", `${ended.method === "KO" ? "KO!" : "TKO!"} ${fs[i].p.n} cannot continue and the bout is over. ${o.p.n} wins!`);
      }
      // stoppages after the third round
      if (!ended && rd === 3 && rnd() < 0.03) {
        const lead = fs[0].roundsWon === fs[1].roundsWon ? (rnd() < 0.5 ? 0 : 1) : (fs[0].roundsWon > fs[1].roundsWon ? 0 : 1);
        const m = rnd();
        const method = m < 0.4 ? "corner stoppage" : m < 0.7 ? "referee stoppage" : m < 0.85 ? "doctor stoppage" : "technical decision";
        ended = { w: lead, method };
        say(n, fs[lead].side, fs[lead].p.n, "stoppage", `The bout is stopped, a ${method}. On the cards ${fs[lead].p.n} is ahead, and ${fs[lead].p.n} takes it!`);
      }
    }
    const w = ended ? ended.w : (fs[0].roundsWon > fs[1].roundsWon ? 0 : 1);
    const method = ended ? ended.method : "decision";
    if (!ended) say(n, fs[w].side, fs[w].p.n, "decision", `${fs[w].p.n} wins on the cards, ${fs[w].roundsWon} rounds to ${fs[1 - w].roundsWon}!`);
    return { n, w, method, fs, excitement: fs[0].sufferedKd + fs[1].sufferedKd + fs[0].landed / 40 + fs[1].landed / 40 + (method === "decision" ? 0 : 2) };
  }

  function apply(res) {
    res.fs.forEach((f, i) => {
      const b = box[f.p.n];
      b.bouts++;
      b.fp += 5;
      b.punchesLanded += f.landed;
      b.fp += f.thrown * 0.05 + f.landed * 0.25 + f.power * 0.4 + f.avoided * 0.05;
      b.roundsWon += f.roundsWon; b.fp += 2 * f.roundsWon;
      b.knockdownsScored += f.scoredKd; b.fp += 5 * f.scoredKd;
      b.knockdownsSuffered += f.sufferedKd; b.fp -= 5 * f.sufferedKd;
      if (f.sufferedKd === 0) b.fp += 3;
      b.fouls += f.fouls; b.fp += f.foulPts;
      if (i === res.w) {
        b.wins++;
        if (res.method === "KO") b.koWins++;
        if (res.method === "TKO") b.tkoWins++;
        // a finish pays its finish value instead of the plain win bonus; a decision pays +10
        b.fp += BX_FINISH[res.method] !== undefined ? BX_FINISH[res.method] : 10;
      } else if (res.method === "DQ") {
        b.fp -= 10;
      }
    });
  }

  let n = 0;
  while (alive.A.length && alive.B.length) {
    n++;
    let a, b;
    if (pending.length) [a, b] = pending.shift();
    else { a = pick(alive.A); b = pick(alive.B); }
    const res = runBout(n, a, b, n <= Math.min(teamA.length, teamB.length, 6));
    apply(res);
    bouts.push(res);
    const W = res.fs[res.w], L = res.fs[1 - res.w];
    alive[L.side] = alive[L.side].filter((p) => p !== L.p);
    say(n, W.side, W.p.n, "advance", `${W.p.n} advances and stays in the rumble. ${L.p.n} is out for {${L.side}}.`);
  }
  const champ = alive.A.length ? "A" : "B";

  // Fight of the Night: the most exciting bout, both fighters get the bonus
  if (bouts.length) {
    const best = bouts.reduce((x, y) => (y.excitement > x.excitement ? y : x));
    best.fs.forEach((f) => { box[f.p.n].fp += 5; });
    say(best.n, best.fs[0].side, best.fs[0].p.n, "fight of the night", `Fight of the Night goes to ${best.fs[0].p.n} and ${best.fs[1].p.n}! Five points each for that one!`);
  }
  say(n, champ, null, "champion", `That is the Boxing Rumble! {${champ}} still has fighters standing, and the other team is out of the tournament!`);

  roster.forEach((p) => { if (box[p.n]) { box[p.n].participation = 2; box[p.n].fp += 2; } });
  return {
    box, log, winnerTeam: champ, scoreA: fpSum(box, teamA), scoreB: fpSum(box, teamB),
    columns: [
      { k: "bouts", label: "Bouts", tip: "Bouts fought" },
      { k: "wins", label: "Wins", tip: "Bouts won, +10 FP each" },
      { k: "koWins", label: "KO", tip: "KO victories, +10 FP each" },
      { k: "tkoWins", label: "TKO", tip: "TKO victories, +8 FP each" },
      { k: "roundsWon", label: "Rounds", tip: "Official rounds won, +2 FP each" },
      { k: "punchesLanded", label: "Landed", tip: "Punches landed, +0.25 FP each" },
      { k: "knockdownsScored", label: "KD for", tip: "Knockdowns scored, +5 FP each" },
      { k: "knockdownsSuffered", label: "KD against", tip: "Knockdowns suffered, -5 FP each" },
      { k: "fouls", label: "Fouls", tip: "Fouls committed" },
    ],
    teamStats: { A: [{ label: "Fighters left", value: alive.A.length }], B: [{ label: "Fighters left", value: alive.B.length }] },
    resultLine: `Fighters left: ${alive.A.length} for {A}, ${alive.B.length} for {B}. Bouts fought: ${n}`,
    scoringKey: [
      { label: "Fight appearance", pts: 5 }, { label: "Participation", pts: 2 }, { label: "Decision win (finish victories pay their finish value instead)", pts: 10 }, { label: "KO victory (replaces decision win)", pts: 10 }, { label: "TKO victory (replaces decision win)", pts: 8 },
      { label: "Corner or referee stoppage victory (replaces decision win)", pts: 8 }, { label: "Doctor stoppage or technical decision victory (replaces decision win)", pts: 5 },
      { label: "Official round won", pts: 2 }, { label: "Knockdown scored", pts: 5 }, { label: "Knockdown suffered", pts: -5 },
      { label: "No knockdowns suffered", pts: 3 }, { label: "Punch thrown, landed, power, avoided", pts: "0.05 to 0.4" },
      { label: "Fouls and deductions", pts: "-1 to -5" }, { label: "Disqualification loss", pts: -10 }, { label: "Fight of the Night (each fighter)", pts: 5 },
    ],
  };
}


// ============================= ROYAL RUMBLE (team rules) =============================
// Two teams of 11. The first two entrants, A1 and B1, start. Then entries alternate A and B at timed intervals.
// Eliminations happen when a fighter is thrown out. The last fighter standing wins. Fantasy scoring follows the summary of the rules:
// Elimination +5; assist +2 (30% of eliminations); self-elimination -3 (no credit to anyone); eliminating a teammate -1 (the +5 still applies);
// milestone bonuses when the ring first reaches 10, 6, 4 and 3 fighters, +3, +5, +7, +9 to every fighter still in; runner-up +12; winner +20;
// signature move +1 (max 3 per fighter); catastrophe -2 and elimination (a trip, fall or top-rope slip), no credit to anyone.
// Double elimination: two fighters go out at once, and the eliminator is credited with both.
const RR_CAT_RATE = 0.004; // per fighter per interval
const RR_MILESTONES = [{ at: 10, pts: 3 }, { at: 6, pts: 5 }, { at: 4, pts: 7 }, { at: 3, pts: 9 }];

function simRoyalRumble(teamA, teamB, weights, duration) {
  const A = teamA.slice(0, 11), B = teamB.slice(0, 11);
  const roster = [...A, ...B];
  const box = newBox(roster, { entries: 0, elims: 0, assists: 0, selfElims: 0, teamElims: 0, specials: 0, catastrophes: 0, intervalsIn: 0, placement: 0 });
  const log = [];
  const say = (t, side, player, type, text) => log.push({ side, round: t, player, type, text, raw: "pbp" });
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const ring = [];                      // { p, side, pv }
  const out = [];                       // eliminated order
  const pend = { A: A.slice(), B: B.slice() };
  const order = [];
  for (let i = 0; i < Math.max(A.length, B.length); i++) {
    if (A[i]) order.push({ p: A[i], side: "A" });
    if (B[i]) order.push({ p: B[i], side: "B" });
  }
  const entrants = order.slice();       // timeline, A1 and B1 start, then alternate
  const milestoneDone = {};
  let t = 0;

  function enter(e, timeLabel) {
    ring.push({ p: e.p, side: e.side });
    box[e.p.n].entries++;
    say(timeLabel, e.side, e.p.n, "entry", `${e.p.n} enters the ring for {${e.side}}.`);
  }
  // starting pair
  enter(entrants.shift(), 0);
  enter(entrants.shift(), 0);

  function eliminate(victim, eliminator, why) {
    const idx = ring.indexOf(victim);
    if (idx >= 0) ring.splice(idx, 1);
    out.push(victim);
  }

  while (true) {
    t++;
    // interval entry
    if (entrants.length) enter(entrants.shift(), t);

    // catastrophe: a trip over his own feet, a fall out, or a slip on the top rope that tops him out. Elimination with no credit to anyone.
    ring.slice().forEach((f) => {
      if (ring.length < 2 || !ring.includes(f)) return;
      if (rnd() < RR_CAT_RATE) {
        const b = box[f.p.n];
        b.catastrophes++; b.fp -= 2;
        const lines = [
          `${f.p.n} trips over his own feet and tumbles out of the ring! A catastrophe costs two points, and nobody gets credit.`,
          `${f.p.n} slips on the top rope, tops out over it, and is gone! A catastrophe costs two points, and nobody gets credit.`,
        ];
        say(t, f.side, f.p.n, "catastrophe", lines[Math.floor(rnd() * lines.length)]);
        eliminate(f, null, "catastrophe");
      }
    });

    // signature moves
    ring.forEach((f) => {
      const b = box[f.p.n];
      if (b.specials < 3 && rnd() < 0.08) {
        b.specials++; b.fp += 1;
        say(t, f.side, f.p.n, "special", `${f.p.n} hits a signature finishing move on a rival. A bonus point.`);
      }
    });

    // elimination attempts: 0 to 2 per interval, only with at least two fighters in the ring
    const attempts = ring.length >= 2 ? (rnd() < 0.4 ? 0 : rnd() < 0.75 ? 1 : 2) : 0;
    for (let k = 0; k < attempts && ring.length >= 2; k++) {
      // eliminee weighted toward low performance
      const weighted = ring.map((f) => ({ f, w: 1 / Math.max(3, finalPerformance(f.p, weights) + 6) }));
      const tot = weighted.reduce((s, x) => s + x.w, 0);
      let r = rnd() * tot, victim = weighted[0].f;
      for (const x of weighted) { r -= x.w; if (r <= 0) { victim = x.f; break; } }
      const others = ring.filter((f) => f !== victim);
      if (rnd() < 0.05) {
        // self-elimination: no credit to anyone
        box[victim.p.n].selfElims++; box[victim.p.n].fp -= 3;
        say(t, victim.side, victim.p.n, "self elimination", `${victim.p.n} goes over the top rope on his own and is out. A self-elimination costs three points.`);
        eliminate(victim, null, "self");
        continue;
      }
      // eliminator weighted toward high performance
      const foes = others.filter((f) => f.side !== victim.side);
      const pool = foes.length && rnd() < 0.9 ? foes : others;
      const wt = pool.map((f) => ({ f, w: Math.max(3, finalPerformance(f.p, weights) + 6) }));
      const tot2 = wt.reduce((s, x) => s + x.w, 0);
      let r2 = rnd() * tot2, elim = wt[0].f;
      for (const x of wt) { r2 -= x.w; if (r2 <= 0) { elim = x.f; break; } }
      const teamHit = elim.side === victim.side;
      box[elim.p.n].elims++;
      box[elim.p.n].fp += 5;
      if (teamHit) { box[elim.p.n].teamElims++; box[elim.p.n].fp -= 1; }
      // assist
      const helpers = others.filter((f) => f !== elim);
      if (helpers.length && rnd() < 0.3) {
        const h = pick(helpers);
        box[h.p.n].assists++; box[h.p.n].fp += 2;
        say(t, h.side, h.p.n, "assist", `${h.p.n} helps ${elim.p.n} throw ${victim.p.n} over the ropes. Assist!`);
      }
      say(t, elim.side, elim.p.n, "elimination", teamHit
        ? `${elim.p.n} throws out ${victim.p.n}, a teammate! Five points, minus one for the friendly fire.`
        : `${elim.p.n} throws ${victim.p.n} over the top rope and out of the rumble! Five points for ${elim.p.n}.`);
      eliminate(victim, elim, "elim");
      if (ring.length >= 2 && rnd() < 0.03) {
        // double elimination: the eliminator goes over the ropes at the same moment. Credited with the elimination (+5, already paid) and a self-elimination (-3).
        box[elim.p.n].selfElims++; box[elim.p.n].fp -= 3;
        say(t, elim.side, elim.p.n, "double elimination", `${elim.p.n} goes over the ropes with ${victim.p.n}! Both are out at the same moment. That is a self-elimination for ${elim.p.n}, costing three points.`);
        eliminate(elim, null, "double");
      }
      if (ring.length < 2) break;
    }

    ring.forEach((f) => { box[f.p.n].intervalsIn++; });

    // milestones, once per threshold, to every fighter still in
    const inCount = ring.length;
    RR_MILESTONES.forEach((m) => {
      if (inCount <= m.at && !milestoneDone[m.at] && ring.length > 0) {
        milestoneDone[m.at] = true;
        ring.forEach((f) => { box[f.p.n].fp += m.pts; });
        say(t, "A", null, "milestone", `Only ${inCount} fighters remain. Every fighter still in the ring banks ${m.pts} points!`);
      }
    });

    // end: the last one standing wins once everyone has entered
    if (entrants.length === 0 && ring.length <= 1) break;
    if (t > 200) break; // safety
  }

  const winner = ring[0] || out[out.length - 1];
  const runnerUp = out.length ? out[out.length - 1] : null;
  if (winner) {
    box[winner.p.n].fp += 20; box[winner.p.n].placement = 1;
    say(t, winner.side, winner.p.n, "winner", `${winner.p.n} is the last one standing and wins the Royal Rumble for {${winner.side}}! Twenty points!`);
  }
  if (runnerUp && runnerUp !== winner) {
    box[runnerUp.p.n].fp += 12; box[runnerUp.p.n].placement = 2;
    say(t, runnerUp.side, runnerUp.p.n, "runner up", `${runnerUp.p.n} was the last one out and takes the runner-up points. Twelve for the second spot.`);
  }
  out.forEach((f, i) => { box[f.p.n].placement = out.length - i + 1; });
  const champ = winner ? winner.side : "A";
  roster.forEach((p) => { if (box[p.n]) box[p.n].participation = 0; });

  return {
    box, log, winnerTeam: champ, scoreA: fpSum(box, A), scoreB: fpSum(box, B),
    columns: [
      { k: "elims", label: "Elims", tip: "Eliminations, +5 FP each" },
      { k: "assists", label: "Assists", tip: "Assists, +2 FP each" },
      { k: "specials", label: "Moves", tip: "Signature moves, +1 FP each, max 3" },
      { k: "selfElims", label: "Self-out", tip: "Self-eliminations, -3 FP each" },
      { k: "catastrophes", label: "Catastrophes", tip: "Trips, falls and top-rope slips, -2 FP each, eliminated" },
      { k: "intervalsIn", label: "Time in", tip: "Intervals spent in the ring" },
      { k: "placement", label: "Place", tip: "Finish position in the rumble" },
    ],
    teamStats: {
      A: [{ label: "Still in", value: ring.filter((f) => f.side === "A").length }],
      B: [{ label: "Still in", value: ring.filter((f) => f.side === "B").length }],
    },
    resultLine: `Winner: ${winner ? winner.p.n : "none"} for {${champ}}. Intervals: ${t}`,
    scoringKey: [
      { label: "Entry", pts: 0 }, { label: "Elimination", pts: 5 }, { label: "Assist (30% of eliminations)", pts: 2 },
      { label: "Self-elimination", pts: -3 }, { label: "Eliminating a teammate", pts: -1 },
      { label: "Milestone 10 fighters", pts: 3 }, { label: "Milestone 6 fighters", pts: 5 },
      { label: "Milestone 4 fighters", pts: 7 }, { label: "Milestone 3 fighters", pts: 9 },
      { label: "Runner-up", pts: 12 }, { label: "Winner", pts: 20 },
      { label: "Signature move (max 3)", pts: 1 }, { label: "Catastrophe (elimination)", pts: -2 }, { label: "Double elimination (eliminator also goes out: +5 elimination, -3 self-elimination)", pts: 2 },
    ],
  };
}


// ============================= ROAST BATTLE =============================
// Scoring: successful roast +3; knockout line +8; crowd reaction +3; round win +5
// ============================= ROAST BATTLE (official rules) =============================
// Six competitors a side, five rounds, first team to three round wins takes the title. Rounds stop once decided.
// 1 Opening Shots (1 v 1, four 60 second turns) | 2 Tag Team Takedown (2 v 2, four 90 second team turns)
// 3 The Rhyming Round (1 v 1, four verses) | 4 The Prop Roast (1 v 1, four turns, three random props each)
// 5 The Final Word (1 v 1, six 10 second exchanges). Three judges vote each round by majority; a round never ties.
// Scoring (fantasy): successful punchline +3, KO punchline +4, round victory +5 to each member who performed,
// crowd eruption +2, creative wordplay +2, improvisation bonus +3, participation +2, catastrophe -3
// (joke bomb, fall, fail, repeated joke). A catastrophe zeroes participation, the house rule.
const RS_FORMATS = {
  opening: { name: "Opening Shots", n: 1, fit: (p) => p.ch + p.it * 0.5 },
  tag: { name: "Tag Team Takedown", n: 2, fit: (p) => p.ch + p.wi },
  rhyme: { name: "The Rhyming Round", n: 1, fit: (p) => p.it * 1.5 + p.ch * 0.5 },
  prop: { name: "The Prop Roast", n: 1, fit: (p) => p.dx + p.it },
  final: { name: "The Final Word", n: 1, fit: (p) => p.wi + p.ch },
};
const RS_ORDER = ["tag", "rhyme", "prop", "final", "opening"]; // captains fill the hardest formats first
const RS_ANGLES = ["their hairline", "their famous catchphrase", "their origin story", "their track record of failure", "their costume", "their sidekick", "their most embarrassing defeat", "their ego", "their voice", "their questionable life choices"];
const RS_PROPS = ["a rubber chicken", "a traffic cone", "a garden gnome", "a leaf blower", "a ukulele", "a stack of unpaid parking tickets", "a deflated beach ball", "a fancy umbrella", "a bowling pin", "a single rollerskate"];
const RS_KO = [
  (p, t, a) => `${p} turns to ${t} and goes after ${a}. Knockout punchline! The room comes unglued!`,
  (p, t, a) => `${p} buries ${t} over ${a}, and the whole building is on its feet. That is a knockout!`,
];
const RS_PUNCH = [
  (p, t, a) => `${p} works ${t} over about ${a}. Clean punchline, and the room laughs!`,
  (p, t, a) => `${p} hits ${t} square in ${a}. The laugh lands, and ${t} has to take it on the chin!`,
  (p, t, a) => `${p} takes a swing at ${a} and it connects. Solid punchline on ${t}!`,
];
const RS_DUD = [
  (p, t, a) => `${p} takes a shot at ${t} about ${a}. Polite applause, but no punch.`,
  (p, t, a) => `${p} gets a small chuckle with a joke about ${a}. It works, but it does not sting ${t}.`,
];
const RS_BOMB = [
  (p, t, a) => `${p} swings at ${t} over ${a} and it is a joke bomb. Dead silence in the room!`,
  (p, t, a) => `${p} goes for ${a}, the joke dies on the way out, and somebody coughs in the back!`,
];
const RS_FALL = [
  (p) => `${p} trips over a stage cable on the way to the mic and goes down hard. Disaster!`,
  (p) => `${p} slips on a spilled drink, grabs the mic stand, and takes the stand down with them!`,
];
const RS_REPEAT = [
  (p, t) => `${p} recycles an old joke on ${t}, and the room knows it. Repeated material is a catastrophe!`,
];
const RS_CROWD = ["The crowd erupts!", "The room is screaming!", "The crowd loses it!"];
const RS_WORDPLAY = [
  (p, t, a) => `${p} twists a rhyme about ${a} into a double meaning. Creative wordplay, and ${t} knows it!`,
  (p, t) => `A clever pun from ${p} on ${t}. The judges write that one down!`,
];
const RS_IMPROV = [
  (p, t, prop) => `${p} grabs ${prop} and turns it into a metaphor for ${t}. Improv bonus!`,
  (p, t, prop) => `${p} holds up ${prop} like it is evidence, and the room loves the bit!`,
];
const RS_LOST = [
  (p) => `${p} freezes for too long and the exchange is lost. No points on that one.`,
];

function rsPick(arr) { return arr[Math.floor(rnd() * arr.length)]; }

// the captain's lineup: each format takes the best fit left on the roster, a little luck in the draw
function rsLineup(team) {
  const pool = [...team];
  const out = {};
  RS_ORDER.forEach((k) => {
    const f = RS_FORMATS[k];
    const ranked = pool.map((p) => ({ p, s: f.fit(p) + (rnd() - 0.5) * 3 })).sort((x, y) => y.s - x.s);
    const take = ranked.slice(0, f.n).map((x) => x.p);
    take.forEach((p) => pool.splice(pool.indexOf(p), 1));
    out[k] = take.length ? take : [team[0]];
  });
  return out;
}

function simRoastBattle(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB];
  const TM = { A: teamA, B: teamB };
  const box = newBox(roster, { roasts: 0, punchlines: 0, koPunchlines: 0, crowdPops: 0, wordplay: 0, improv: 0, roundWins: 0, catastrophes: 0, lostExchanges: 0, rounds: 0 });
  const log = [];
  const performed = new Set();
  const wins = { A: 0, B: 0 };
  const lineup = { A: rsLineup(teamA), B: rsLineup(teamB) };
  const say = (r, side, player, type, text) => log.push({ side, round: r, player, type, text, raw: "pbp" });
  const stage = (p) => { performed.add(p.n); box[p.n].rounds++; };

  // one joke from p at t. Returns the value that the judges see (0 for a catastrophe).
  function joke(r, side, p, t, fmt, prop) {
    const b = box[p.n];
    stage(p);
    b.roasts++;
    const angle = rsPick(RS_ANGLES);
    if (rnd() < catastropheChance(p, 4)) {
      b.catastrophes++; b.fp -= 3; if (!b.catastrophe) b.catastrophe = "fell on stage";
      say(r, side, p.n, "catastrophe", rsPick(RS_FALL)(p.n));
      return 0;
    }
    const perf = finalPerformance(p, weights);
    if (perf < 12.5) {
      b.catastrophes++; b.fp -= 3; if (!b.catastrophe) b.catastrophe = "joke bomb";
      say(r, side, p.n, "catastrophe", rsPick(RS_BOMB)(p.n, t.n, angle));
      return 0;
    }
    if (rnd() < 0.015) {
      b.catastrophes++; b.fp -= 3; if (!b.catastrophe) b.catastrophe = "repeated joke";
      say(r, side, p.n, "catastrophe", rsPick(RS_REPEAT)(p.n, t.n));
      return 0;
    }
    let text;
    if (perf >= 19.5) {
      b.koPunchlines++; b.fp += 4;
      text = rsPick(RS_KO)(p.n, t.n, angle);
    } else if (perf >= 14.5) {
      b.punchlines++; b.fp += 3;
      text = rsPick(RS_PUNCH)(p.n, t.n, angle);
    } else {
      text = rsPick(RS_DUD)(p.n, t.n, angle);
    }
    if (perf >= 17.5) { b.crowdPops++; b.fp += 2; text += " " + rsPick(RS_CROWD); }
    if (perf >= 14.5 && (fmt === "rhyme" || rnd() < 0.12)) { b.wordplay++; b.fp += 2; text += " " + rsPick(RS_WORDPLAY)(p.n, t.n, angle); }
    if (fmt === "prop" && perf >= 14.5) { b.improv++; b.fp += 3; text += " " + rsPick(RS_IMPROV)(p.n, t.n, prop); }
    say(r, side, p.n, "roast", text);
    return perf;
  }

  // three judges, each votes alone; the round goes to the side with two votes
  function judge(r, sumA, sumB) {
    let va = 0, vb = 0;
    for (let j = 0; j < 3; j++) {
      const a = sumA + (rnd() + rnd() + rnd() - 1.5) * 6, b = sumB + (rnd() + rnd() + rnd() - 1.5) * 6;
      if (a >= b) va++; else vb++;
    }
    return { winner: va >= 2 ? "A" : "B", va, vb };
  }
  function closeRound(r, name, sumA, sumB, winners) {
    const j = judge(r, sumA, sumB);
    wins[j.winner]++;
    winners.forEach((p) => { box[p.n].roundWins++; box[p.n].fp += 5; });
    say(r, j.winner, null, "round won", `The judges vote ${j.va} to ${j.vb}. Round ${r}, ${name}, goes to {${j.winner}}! Rounds now: {A} ${wins.A}, {B} ${wins.B}.`);
    return j;
  }

  for (let r = 1; r <= 5 && wins.A < 3 && wins.B < 3; r++) {
    const A = lineup.A, B = lineup.B;
    let sumA = 0, sumB = 0, winners = [];
    if (r === 1) {
      const name = RS_FORMATS.opening.name, a = A.opening[0], b = B.opening[0];
      say(r, "A", null, "round start", `Round 1, ${name}! ${a.n} for {A} against ${b.n} for {B}. Sixty seconds a turn, and no mercy!`);
      [[A, a, b, "A"], [B, b, a, "B"], [A, a, b, "A"], [B, b, a, "B"]].forEach(([, p, t, s]) => {
        const v = joke(r, s, p, t, "opening");
        if (s === "A") sumA += v; else sumB += v;
      });
      winners = [];
      const j = closeRound(r, name, sumA, sumB, []);
      const wp = j.winner === "A" ? a : b; winners = [wp];
      box[wp.n].roundWins++; box[wp.n].fp += 5;
    } else if (r === 2) {
      const name = RS_FORMATS.tag.name, aa = A.tag, bb = B.tag;
      say(r, "A", null, "round start", `Round 2, ${name}! ${aa.map((p) => p.n).join(" and ")} for {A} against ${bb.map((p) => p.n).join(" and ")} for {B}. Ninety seconds a team turn, and it is teamwork or nothing!`);
      [["A", aa, bb], ["B", bb, aa], ["A", aa, bb], ["B", bb, aa]].forEach(([s, team, opp]) => {
        team.forEach((p, i) => {
          const v = joke(r, s, p, opp[i % opp.length], "tag");
          if (s === "A") sumA += v; else sumB += v;
        });
      });
      const j = judge(r, sumA, sumB);
      wins[j.winner]++;
      const won = j.winner === "A" ? aa : bb;
      won.forEach((p) => { box[p.n].roundWins++; box[p.n].fp += 5; });
      say(r, j.winner, null, "round won", `The judges vote ${j.va} to ${j.vb}. Round 2, ${name}, goes to {${j.winner}}! Rounds now: {A} ${wins.A}, {B} ${wins.B}.`);
    } else if (r === 3) {
      const name = RS_FORMATS.rhyme.name, a = A.rhyme[0], b = B.rhyme[0];
      say(r, "A", null, "round start", `Round 3, ${name}! ${a.n} for {A} against ${b.n} for {B}. Four verses, the beat is on, and the rhymes had better hit!`);
      [[a, b, "A"], [b, a, "B"], [a, b, "A"], [b, a, "B"]].forEach(([p, t, s]) => {
        const v = joke(r, s, p, t, "rhyme");
        if (s === "A") sumA += v; else sumB += v;
      });
      const j = judge(r, sumA, sumB);
      wins[j.winner]++;
      const wp = j.winner === "A" ? a : b; box[wp.n].roundWins++; box[wp.n].fp += 5;
      say(r, j.winner, null, "round won", `The judges vote ${j.va} to ${j.vb}. Round 3, ${name}, goes to {${j.winner}}! Rounds now: {A} ${wins.A}, {B} ${wins.B}.`);
    } else if (r === 4) {
      const name = RS_FORMATS.prop.name, a = A.prop[0], b = B.prop[0];
      say(r, "A", null, "round start", `Round 4, ${name}! ${a.n} for {A} against ${b.n} for {B}. Three random props each and thirty seconds of prep. Use them, do not throw them!`);
      [[a, b, "A"], [b, a, "B"], [a, b, "A"], [b, a, "B"]].forEach(([p, t, s]) => {
        const v = joke(r, s, p, t, "prop", rsPick(RS_PROPS));
        if (s === "A") sumA += v; else sumB += v;
      });
      const j = judge(r, sumA, sumB);
      wins[j.winner]++;
      const wp = j.winner === "A" ? a : b; box[wp.n].roundWins++; box[wp.n].fp += 5;
      say(r, j.winner, null, "round won", `The judges vote ${j.va} to ${j.vb}. Round 4, ${name}, goes to {${j.winner}}! Rounds now: {A} ${wins.A}, {B} ${wins.B}.`);
    } else {
      const name = RS_FORMATS.final.name, a = A.final[0], b = B.final[0];
      say(r, "A", null, "round start", `Round 5, ${name}! ${a.n} for {A} against ${b.n} for {B}. Six exchanges of ten seconds. No setups, only punchlines!`);
      for (let k = 0; k < 6; k++) {
        const s = k % 2 === 0 ? "A" : "B", p = s === "A" ? a : b, t = s === "A" ? b : a;
        if (rnd() < 0.08) {
          box[p.n].lostExchanges++; box[p.n].rounds += 0; stage(p);
          say(r, s, p.n, "lost exchange", rsPick(RS_LOST)(p.n));
          continue;
        }
        const v = joke(r, s, p, t, "final");
        if (s === "A") sumA += v; else sumB += v;
      }
      const j = judge(r, sumA, sumB);
      wins[j.winner]++;
      const wp = j.winner === "A" ? a : b; box[wp.n].roundWins++; box[wp.n].fp += 5;
      say(r, j.winner, null, "round won", `The judges vote ${j.va} to ${j.vb}. Round 5, ${name}, goes to {${j.winner}}! Rounds now: {A} ${wins.A}, {B} ${wins.B}.`);
    }
  }

  const champ = wins.A > wins.B ? "A" : "B";
  say(5, champ, null, "champion", `That is the Roast Battle! {${champ}} takes three rounds and the title. Rounds: {A} ${wins.A}, {B} ${wins.B}. Thank you, roasters, and goodnight!`);

  finishBox(box, roster);
  // flat participation of +2 for every rostered competitor, since the whole lineup is in the battle; only a catastrophe zeroes it
  roster.forEach((p) => {
    const b = box[p.n];
    if (!b || b.catastrophe) return;
    b.fp = r1(b.fp - b.participation + 2); b.participation = 2;
  });
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  return {
    box, log, winnerTeam: champ, scoreA: fa, scoreB: fb,
    columns: [
      { k: "roasts", label: "Jokes", tip: "Jokes delivered" },
      { k: "punchlines", label: "Punch", tip: "Successful punchlines, +3 FP each" },
      { k: "koPunchlines", label: "KO", tip: "Knockout punchlines, +4 FP each" },
      { k: "crowdPops", label: "Crowd", tip: "Crowd eruptions, +2 FP each" },
      { k: "wordplay", label: "Wordplay", tip: "Creative wordplay, +2 FP each" },
      { k: "improv", label: "Improv", tip: "Improvisation bonus, +3 FP each (Prop Roast)" },
      { k: "roundWins", label: "Rounds", tip: "Rounds won, +5 FP each" },
      { k: "catastrophes", label: "Bombs", tip: "Catastrophes: joke bombs, falls, repeated jokes, -3 FP each" },
    ],
    teamStats: { A: [{ label: "Rounds won", value: wins.A }], B: [{ label: "Rounds won", value: wins.B }] },
    resultLine: `Rounds won: ${wins.A} to ${wins.B}`,
    scoringKey: [
      { label: "Successful punchline", pts: 3 }, { label: "KO punchline", pts: 4 }, { label: "Round victory, each performer", pts: 5 },
      { label: "Crowd eruption", pts: 2 }, { label: "Creative wordplay", pts: 2 }, { label: "Improvisation bonus", pts: 3 },
      { label: "Participation", pts: 2 }, { label: "Catastrophe, joke bomb, fall, fail, repeated joke", pts: -3 },
    ],
  };
}

// ============================= HOLLYWOOD SQUARES =============================
// 11 per side: 9 celebrities fill the tic-tac-toe board, 2 are the contestants. Contestants play against the OPPOSING
// team's board. Each square gives a true-or-false statement (honest or a deliberate bluff). A correct call claims the square.
// Scoring: correct answer +3; square claimed +2 (by contestant, or held by the celebrity who fooled them); three-in-row +10; winning round +10
function simHollywoodSquares(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB];
  const box = newBox(roster, { role: "", calls: 0, correct: 0, wrong: 0, squares: 0, statements: 0, bluffs: 0, fooled: 0, honest: 0, threeInRow: 0, roundShare: 0 });
  const log = [];
  function setup(team) {
    const sorted = [...team].sort((a, b) => (b.wi + b.it) - (a.wi + a.it));
    const contestants = sorted.slice(0, 2), celebrities = sorted.slice(2, 11);
    contestants.forEach((p) => (box[p.n].role = "Contestant"));
    celebrities.forEach((p) => (box[p.n].role = "Square"));
    return { contestants, celebrities };
  }
  const A = setup(teamA), B = setup(teamB);
  const WIN_LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const tally = { A: { claimed: 0, held: 0 }, B: { claimed: 0, held: 0 } };
  function playBoard(contestants, celebrities, side, oppSide) {
    const claimed = Array(9).fill(null);
    let three = false;
    for (let turn = 0; turn < 9; turn++) {
      const open = claimed.map((c, i) => (c === null ? i : -1)).filter((i) => i >= 0);
      if (!open.length) break;
      const contestant = contestants[turn % contestants.length];
      const sq = open[Math.floor(rnd() * open.length)];
      const celeb = celebrities[sq % celebrities.length];
      const bluffing = rnd() < 0.45;
      const bq = finalPerformance(celeb, weights), rq = finalPerformance(contestant, weights);
      const correct = rq + (rnd() - 0.5) * 6 > bq;
      box[celeb.n].statements++; box[contestant.n].calls++;
      if (bluffing) box[celeb.n].bluffs++; else box[celeb.n].honest++;
      const st = bluffing ? "a deliberate bluff" : "an honest answer";
      if (correct) {
        claimed[sq] = "contestant"; tally[side].claimed++;
        box[contestant.n].correct++; box[contestant.n].squares++; box[contestant.n].fp += 5;
        log.push({ side, player: contestant.n, opponent: celeb.n, square: sq + 1, statementType: st, nth: box[contestant.n].correct, runFp: r1(box[contestant.n].fp), type: `${contestant.n} sees through ${celeb.n} giving ${st} and claims square ${sq + 1}`,
          text: `${contestant.n} reads ${celeb.n}'s statement on square ${sq + 1} (${st}) correctly and claims the square (+3 correct, +2 square). That is correct call number ${box[contestant.n].correct} for ${contestant.n}.` });
      } else {
        claimed[sq] = "square"; tally[side].held++;
        box[contestant.n].wrong++;
        box[celeb.n].squares++; box[celeb.n].fp += 2; if (bluffing) box[celeb.n].fooled++;
        log.push({ side: oppSide, player: celeb.n, opponent: contestant.n, square: sq + 1, statementType: st, nth: box[celeb.n].squares, runFp: r1(box[celeb.n].fp), type: `${celeb.n} baits ${contestant.n} into the wrong call and holds square ${sq + 1}`,
          text: `${celeb.n} delivers ${st} on square ${sq + 1}, ${contestant.n} calls it wrong, and ${celeb.n} holds the square (+2).` });
      }
      for (const line of WIN_LINES) {
        if (line.every((i) => claimed[i] === "contestant")) {
          three = true;
          contestants.forEach((p) => { box[p.n].fp += 5; box[p.n].threeInRow++; });
          log.push({ side, player: contestant.n, type: `${contestants.map((p) => p.n).join(" and ")} complete a three-in-a-row across squares ${line.map((i) => i + 1).join(", ")}`, text: `THREE IN A ROW! ${contestants.map((p) => p.n).join(" and ")} complete squares ${line.map((i) => i + 1).join(", ")} (+10 split between them).` });
          break;
        }
      }
      if (three) break;
    }
    return three;
  }
  const aWon = playBoard(A.contestants, B.celebrities, "A", "B");
  const bWon = playBoard(B.contestants, A.celebrities, "B", "A");
  const pre = { A: fpSum(box, teamA), B: fpSum(box, teamB) };
  let winnerTeam;
  if (aWon && !bWon) winnerTeam = "A"; else if (bWon && !aWon) winnerTeam = "B"; else winnerTeam = pre.A >= pre.B ? "A" : "B";
  const wt = winnerTeam === "A" ? teamA : teamB;
  wt.forEach((p) => { box[p.n].fp += 10 / wt.length; box[p.n].roundShare = r1(10 / wt.length); });
  log.push({ side: winnerTeam, player: null, type: "takes the round", text: `{${winnerTeam}} takes the round${(aWon && !bWon) || (bWon && !aWon) ? " with the only three-in-a-row" : " on points"} (+10 split across the team).` });
  roster.forEach((p) => { if (rnd() < catastropheChance(p, 1) * 0.4) markCatastrophe(box, p, "has a complete on-air meltdown and has to be replaced mid-show"); });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  return {
    box, log, winnerTeam, scoreA: fa, scoreB: fb,
    columns: [{ k: "role", label: "Role", tip: "Contestant or celebrity square" }, { k: "calls", label: "Calls", tip: "True/false calls made" }, { k: "correct", label: "Correct", tip: "Correct calls, +3 FP each" }, { k: "wrong", label: "Wrong", tip: "Wrong calls" }, { k: "squares", label: "Squares", tip: "Squares claimed or held, +2 FP each" }, { k: "statements", label: "Statements", tip: "Statements delivered as a celebrity" }, { k: "bluffs", label: "Bluffs", tip: "Deliberate bluffs" }, { k: "fooled", label: "Fooled", tip: "Contestants successfully fooled" }, { k: "threeInRow", label: "3-in-row", tip: "Three-in-a-row, +10 split" }, { k: "roundShare", label: "Round pts", tip: "Share of the +10 winning-round bonus" }, { k: "participation", label: "Part.", tip: "Participation credit" }],
    teamStats: { A: [{ label: "Squares claimed", value: tally.A.claimed }, { label: "Squares held by celebs", value: tally.B.held }, { label: "Three-in-a-row", value: aWon ? "Yes" : "No" }], B: [{ label: "Squares claimed", value: tally.B.claimed }, { label: "Squares held by celebs", value: tally.A.held }, { label: "Three-in-a-row", value: bWon ? "Yes" : "No" }] },
    resultLine: `Three-in-a-row: ${aWon ? "first team" : "no"} / ${bWon ? "second team" : "no"}`,
    scoringKey: [{ label: "Correct answer", pts: 3 }, { label: "Square claimed / held", pts: 2 }, { label: "Three-in-a-row (split)", pts: 10 }, { label: "Winning round (split across team)", pts: 10 }, { label: "Participation", pts: "1.0-3.0" }, { label: "Catastrophe (on-air meltdown)", pts: "-5 to -14" }],
  };
}

// ============================= NINJA WARRIOR =============================
// 8 obstacles, checkpoint after #4, difficult obstacles at 5, 7 and 8.
// Scoring: obstacle +3; difficult obstacle +5; checkpoint +5; course completion +20; fastest time +10
function simNinjaWarrior(teamA, teamB, weights) {
  const N = 8, HARD = [5, 7, 8], CP = 4;
  const roster = [...teamA, ...teamB];
  const sideOf = sideOfFn(teamA);
  const box = newBox(roster, { cleared: 0, hardCleared: 0, checkpoint: 0, stumbles: 0, fellAt: 0, completed: 0, time: 0, fastest: 0 });
  const log = [];
  const runs = roster.map((p) => {
    const b = box[p.n], side = sideOf(p);
    let t = 0, fell = false;
    for (let o = 1; o <= N; o++) {
      const hard = HARD.includes(o);
      const perf = finalPerformance(p, weights) - (hard ? 2.5 : 0);
      if (rnd() < catastropheChance(p, N)) {
        const c = markCatastrophe(box, p, "takes a brutal fall and has to be helped off the course");
        b.fellAt = o; fell = true;
        log.push({ side, player: p.n, obstacle: o, type: "catastrophe", text: `Obstacle ${o}: DISASTER — ${p.n} ${c.text} (${c.penalty} fantasy points).` });
        break;
      }
      if (perf > 15) {
        b.cleared++; b.fp += hard ? 5 : 3; if (hard) b.hardCleared++;
        t += r1(5.5 + (24 - perf) * 0.25 + rnd());
        if (perf > 21) log.push({ side, player: p.n, obstacle: o, type: "flashy style-point move", text: `Obstacle ${o}${hard ? " (a DIFFICULT one)" : ""}: ${p.n} flies through with a flashy style-point move (+${hard ? 5 : 3}).` });
        else if (hard || o === CP) log.push({ side, player: p.n, obstacle: o, type: "clears", runFp: r1(b.fp), text: `Obstacle ${o}${hard ? " (a DIFFICULT one)" : ""}: ${p.n} clears it (+${hard ? 5 : 3}). That is ${b.cleared} cleared so far.` });
        if (o === CP) { b.checkpoint = 1; b.fp += 5; log.push({ side, player: p.n, obstacle: o, type: "checkpoint", text: `${p.n} slaps the halfway checkpoint after ${r1(t)} seconds (+5)!` }); }
      } else if (perf > 8) {
        b.stumbles++; t += r1(9 + rnd() * 4);
        b.cleared++; b.fp += hard ? 5 : 3; if (hard) b.hardCleared++;
        if (o === CP) { b.checkpoint = 1; b.fp += 5; }
        log.push({ side, player: p.n, obstacle: o, type: `fails obstacle ${o}, resets`, text: `Obstacle ${o}${hard ? " (a DIFFICULT one)" : ""}: ${p.n} wobbles and nearly goes in, scrapes through the second attempt (+${hard ? 5 : 3}) but loses time.` });
      } else {
        b.fellAt = o; fell = true;
        log.push({ side, player: p.n, obstacle: o, type: `falls at obstacle ${o}`, text: `Obstacle ${o}${hard ? " (a DIFFICULT one)" : ""}: ${p.n} FALLS into the water after clearing ${b.cleared}.` });
        break;
      }
    }
    if (!fell && b.cleared >= N) { b.completed = 1; b.fp += 20; b.time = r1(t); log.push({ side, player: p.n, type: "completes the entire course!", text: `${p.n} COMPLETES the entire course in ${r1(t)} seconds (+20)!` }); }
    return { p, cleared: b.cleared, time: t, completed: b.completed };
  });
  const finishers = runs.filter((r) => r.completed).sort((a, b) => a.time - b.time);
  const fastest = finishers[0] || [...runs].filter((r) => !box[r.p.n].catastrophe).sort((a, b) => b.cleared - a.cleared)[0];
  if (fastest) {
    box[fastest.p.n].fp += 10; box[fastest.p.n].fastest = 1;
    log.push({ side: sideOf(fastest.p), player: fastest.p.n, type: "fastest time of the night", text: finishers.length ? `${fastest.p.n} posts the fastest time of the night, ${r1(fastest.time)} seconds (+10)!` : `Nobody finishes, so ${fastest.p.n} takes the fastest-run bonus (+10) for getting the farthest with ${fastest.cleared} obstacles.` });
  }
  finishBox(box, roster);
  const order = [...runs].sort((a, b) => (b.completed - a.completed) || (b.cleared - a.cleared) || (a.time - b.time)).map((r) => r.p.n);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const comp = (team) => team.filter((p) => box[p.n].completed).length;
  return {
    box, log, finishOrder: order, scoreA: fa, scoreB: fb, winnerTeam: fa >= fb ? "A" : "B",
    columns: [{ k: "cleared", label: "Cleared", tip: "Obstacles cleared of 8" }, { k: "hardCleared", label: "Hard ✓", tip: "Difficult obstacles cleared (5, 7, 8), +5 FP each" }, { k: "checkpoint", label: "Checkpoint", tip: "Halfway checkpoint, +5 FP" }, { k: "stumbles", label: "Stumbles", tip: "Near-falls that cost time" }, { k: "fellAt", label: "Fell at", tip: "Obstacle where the run ended (0 = none)" }, { k: "completed", label: "Complete", tip: "Course completion, +20 FP" }, { k: "time", label: "Time (s)", tip: "Course time for finishers" }, { k: "fastest", label: "Fastest", tip: "+10 FP" }, { k: "participation", label: "Part.", tip: "Participation credit" }],
    teamStats: { A: [{ label: "Course completions", value: comp(teamA) }, { label: "Obstacles cleared", value: teamA.reduce((s, p) => s + box[p.n].cleared, 0) }], B: [{ label: "Course completions", value: comp(teamB) }, { label: "Obstacles cleared", value: teamB.reduce((s, p) => s + box[p.n].cleared, 0) }] },
    resultLine: `Course completions: ${comp(teamA)} to ${comp(teamB)}`,
    scoringKey: [{ label: "Obstacle", pts: 3 }, { label: "Difficult obstacle (5, 7, 8)", pts: 5 }, { label: "Checkpoint (after #4)", pts: 5 }, { label: "Course completion", pts: 20 }, { label: "Fastest time", pts: 10 }, { label: "Participation", pts: "1.0-3.0" }, { label: "Catastrophe (injury fall)", pts: "-5 to -14" }],
  };
}

// ============================= CAPTURE THE FLAG =============================
// 11 v 11. Each team guards 3 flags and must steal and return all 3 enemy flags to win a match. Best of 3 matches.
// Eliminated players respawn at the start of the next round. Captains pick offense/defense every round.
// All combat is legal except time-stop and universe-destroying powers (doing it = disqualification).
// A dropped flag stays on the course until it is picked up and carried home, or sent back to its stand by a defender.
// Scoring: enemy elimination +3; flag steal +10; flag return +15; winning capture +10; time of possession +0.01 per second.
const CTF_COLUMNS = [
  { k: "role", label: "Role", tip: "Most-used assignment (OFF / DEF)" },
  { k: "top", label: "TOP", fmt: "mmss", tip: "Time of possession while carrying a flag, +0.01 FP per second" },
  { k: "elims", label: "Elims", tip: "Enemies eliminated, +3 FP each" }, { k: "deaths", label: "Elim'd", tip: "Times eliminated" },
  { k: "steals", label: "Steals", tip: "Flags stolen off the enemy stand, +10 FP each" }, { k: "returns", label: "Returns", tip: "Flags carried home and scored, +15 FP each" },
  { k: "recoveries", label: "Recoveries", tip: "Dropped flags sent back to their stand by a defender, +15 FP each" }, { k: "winCaps", label: "Win caps", tip: "Match-winning captures, +10 FP each" },
  { k: "carrierKills", label: "Carrier kills", tip: "Enemy flag carriers eliminated" }, { k: "supers", label: "Supers", tip: "Super ability used (one temporary advantage per match)" },
  { k: "participation", label: "Part.", tip: "Participation credit" },
];
const CTF_KEY = [{ label: "Enemy elimination", pts: 3 }, { label: "Flag steal", pts: 10 }, { label: "Flag return (carry home, or send your dropped flag back)", pts: 15 }, { label: "Winning capture", pts: 10 }, { label: "Time of possession (per second)", pts: 0.01 }, { label: "Participation", pts: 2 }, { label: "Catastrophe (banned power DQ / injury)", pts: "-5 to -14" }];

function simCaptureFlag(teamA, teamB, weights, duration) {
  const W = weights;
  const roster = [...teamA, ...teamB];
  const sideOf = sideOfFn(teamA);
  const teams = { A: teamA, B: teamB };
  const roundsPerMatch = duration === "short" ? 5 : duration === "long" ? 9 : 7;
  const TICK = 15, TICKS = 5;
  const box = newBox(roster, { role: "", top: 0, elims: 0, deaths: 0, steals: 0, returns: 0, recoveries: 0, winCaps: 0, carrierKills: 0, supers: 0, offRounds: 0, defRounds: 0 });
  const out = {};
  const log = [];
  const wins = { A: 0, B: 0 };
  const teamTop = { A: 0, B: 0 }, teamElims = { A: 0, B: 0 }, teamCaps = { A: 0, B: 0 }, teamSupers = { A: 0, B: 0 };
  const matchLines = [];
  let clockSeconds = 0;
  const opp = (s) => (s === "A" ? "B" : "A");
  const perfCache = {};
  const perf = (p) => finalPerformance(p, W);

  function playMatch(mNo) {
    const flags = { A: [1, 2, 3].map((id) => ({ id, owner: "A", state: "home", by: null, ticks: 0 })), B: [1, 2, 3].map((id) => ({ id, owner: "B", state: "home", by: null, ticks: 0 })) };
    const supersUsed = {}; roster.forEach((p) => (supersUsed[p.n] = false));
    const dead = {};
    const capturedBy = { A: 0, B: 0 }; // flags captured BY side
    const mTop = { A: 0, B: 0 };
    let matchWinner = null, winCapBy = null;
    const tag = `Match ${mNo}`;
    function aliveOf(s) { return teams[s].filter((p) => !out[p.n] && !dead[p.n]); }
    function fight(a, d, ctx) {
      let pa = perf(a), pd = perf(d);
      [[a, "pa"], [d, "pd"]].forEach(([p, w]) => {
        const foe = p === a ? pd : pa;
        if (!supersUsed[p.n] && foe > (p === a ? pa : pd) && rnd() < 0.35) {
          supersUsed[p.n] = true; box[p.n].supers++; teamSupers[sideOf(p)]++;
          if (p === a) pa += 4; else pd += 4;
          if (rnd() < 0.55) log.push({ side: sideOf(p), match: mNo, round: ctx.round, player: p.n, victim: p === a ? d.n : a.n, type: "super", text: `${tag}, round ${ctx.round}: ${p.n} unleashes a super ability for one temporary edge against ${p === a ? d.n : a.n}.` });
        }
      });
      const pw = 1 / (1 + Math.exp(-(pa - pd) / 3.2));
      return rnd() < pw ? a : d;
    }
    function eliminate(winner, loser, ctx) {
      dead[loser.n] = true; box[loser.n].deaths++;
      box[winner.n].elims++; box[winner.n].fp += 0; teamElims[sideOf(winner)]++;
      const carried = Object.values(flags).flat().filter((f) => f.state === "carried" && f.by === loser.n);
      carried.forEach((f) => { f.state = "dropped"; f.by = null; box[winner.n].carrierKills++; });
      if (carried.length) {
        log.push({ side: sideOf(winner), match: mNo, round: ctx.round, player: winner.n, victim: loser.n, type: "drop", nth: box[winner.n].elims, text: `${tag}, round ${ctx.round}: ${winner.n} eliminates flag carrier ${loser.n}! The flag is DROPPED on the course and anyone can grab it. That is elimination number ${box[winner.n].elims} for ${winner.n}.` });
      } else if (rnd() < 0.5 || box[winner.n].elims % 3 === 0) {
        log.push({ side: sideOf(winner), match: mNo, round: ctx.round, player: winner.n, victim: loser.n, type: "elim", nth: box[winner.n].elims, text: `${tag}, round ${ctx.round}: ${winner.n} eliminates ${loser.n} (+3). That is elimination number ${box[winner.n].elims} for ${winner.n}.` });
      }
    }
    for (let r = 1; r <= roundsPerMatch && !matchWinner; r++) {
      // respawn
      Object.keys(dead).forEach((k) => delete dead[k]);
      const ctx = { round: r };
      // catastrophes: attempting a banned power or a crushing injury
      roster.forEach((p) => {
        if (out[p.n]) return;
        if (rnd() < catastropheChance(p, roundsPerMatch * 2) * 0.7) {
          const ban = rnd() < 0.5;
          const c = markCatastrophe(box, p, ban ? "tries to freeze time (a banned power) and is disqualified from the event" : "is knocked unconscious by a crushing blow and carried off the course");
          out[p.n] = true;
          Object.values(flags).flat().forEach((f) => { if (f.state === "carried" && f.by === p.n) { f.state = "dropped"; f.by = null; } });
          log.push({ side: sideOf(p), match: mNo, round: r, player: p.n, type: "catastrophe", text: `${tag}, round ${r}: DISASTER — ${p.n} ${c.text}! (${c.penalty} fantasy points)` });
        }
      });
      // captains pick offense and defense
      const assign = {};
      ["A", "B"].forEach((s) => {
        const al = aliveOf(s);
        const cap = [...teams[s]].filter((p) => !out[p.n]).sort((a, b) => (b.wi + b.ch + b.it) - (a.wi + a.ch + a.it))[0];
        const trailing = capturedBy[s] < capturedBy[opp(s)];
        const offN = clamp(Math.round(al.length * (0.45 + (trailing ? 0.15 : 0) + ((cap ? cap.wi : 11) - 11) * 0.008)), Math.min(2, al.length), Math.max(2, al.length - 2));
        const ranked = [...al].sort((a, b) => (b.dx * 1.2 + b.st * 0.5 + b.ch * 0.3 + b.lk * 0.3) - (a.dx * 1.2 + a.st * 0.5 + a.ch * 0.3 + a.lk * 0.3));
        assign[s] = { off: ranked.slice(0, offN).map((p) => p.n), def: ranked.slice(offN).map((p) => p.n) };
        assign[s].off.forEach((n) => box[n].offRounds++); assign[s].def.forEach((n) => box[n].defRounds++);
        if (r === 1 || trailing) log.push({ side: s, match: mNo, round: r, player: cap ? cap.n : null, type: "captains", text: `${tag}, round ${r}: captain ${cap ? cap.n : "?"} sends ${offN} to attack and keeps ${al.length - offN} home to guard for {${s}}.` });
      });
      for (let t = 1; t <= TICKS && !matchWinner; t++) {
        clockSeconds += TICK;
        const engaged = {};
        // 1. carriers push for home
        ["A", "B"].forEach((owner) => {
          flags[owner].filter((f) => f.state === "carried").forEach((f) => {
            const c = roster.find((p) => p.n === f.by);
            if (!c || dead[c.n] || out[c.n]) return;
            const cs = sideOf(c);
            f.ticks++;
            const defs = aliveOf(owner).filter((d) => !engaged[d.n]);
            const escorts = aliveOf(cs).filter((p) => p.n !== c.n && assign[cs].off.includes(p.n)).length;
            if (defs.length && rnd() < clamp(0.8 - escorts * 0.05, 0.35, 0.85)) {
              const d = weightedPick(defs, (x) => x.wi + x.dx + 4);
              engaged[d.n] = true;
              const w = fight(c, d, ctx);
              if (w === c) eliminate(c, d, ctx); else { eliminate(d, c, ctx); return; }
            }
            // time of possession for this tick
            const full = f.ticks > 1 ? TICK : TICK * 0.55;
            box[c.n].top += full; mTop[cs] += full; teamTop[cs] += full;
            if (f.ticks >= 2 && !dead[c.n]) {
              f.state = "captured"; capturedBy[cs]++; teamCaps[cs]++;
              box[c.n].returns++; box[c.n].fp += 15;
              const last = capturedBy[cs] >= 3;
              if (last) { box[c.n].winCaps++; box[c.n].fp += 10; matchWinner = cs; winCapBy = c.n; }
              log.push({ side: cs, match: mNo, round: r, player: c.n, type: last ? "winCap" : "score", nth: box[c.n].returns, runFp: r1(box[c.n].fp + 0), topNow: Math.round(box[c.n].top), text: `${tag}, round ${r}: ${c.n} carries the flag HOME for {${cs}} (+15)${last ? ` and it is the THIRD flag: WINNING CAPTURE (+10)!` : `! That is capture ${capturedBy[cs]} of 3 for {${cs}}.`} ${c.n} has held flags for ${Math.round(box[c.n].top)} seconds in total.` });
            }
          });
        });
        if (matchWinner) break;
        // 2. dropped flags: teammates of the thief pick them up, or defenders send them back
        ["A", "B"].forEach((owner) => {
          flags[owner].filter((f) => f.state === "dropped").forEach((f) => {
            const thieves = aliveOf(opp(owner)).filter((p) => !engaged[p.n] && !Object.values(flags).flat().some((g) => g.state === "carried" && g.by === p.n));
            const defs = aliveOf(owner).filter((p) => !engaged[p.n]);
            const defFirst = rnd() < 0.5;
            const tryDef = () => { if (defs.length && rnd() < 0.65) { const d = weightedPick(defs, (x) => x.dx + x.st + 3); engaged[d.n] = true; f.state = "home"; f.by = null; f.ticks = 0; box[d.n].recoveries++; log.push({ side: owner, match: mNo, round: r, player: d.n, type: "recover", nth: box[d.n].recoveries, runFp: r1(box[d.n].fp), text: `${tag}, round ${r}: ${d.n} gets to the dropped flag first and sends it back to its stand for {${owner}}. Recoveries score nothing for the player.` }); return true; } return false; };
            const tryThief = () => { if (thieves.length && rnd() < 0.6) { const th = weightedPick(thieves, (x) => x.dx + x.wi + 3); engaged[th.n] = true; f.state = "carried"; f.by = th.n; f.ticks = Math.max(1, f.ticks); log.push({ side: sideOf(th), match: mNo, round: r, player: th.n, type: "pickup", text: `${tag}, round ${r}: ${th.n} scoops up the dropped flag and keeps the run going for {${sideOf(th)}}!` }); box[th.n].top += TICK * 0.5; mTop[sideOf(th)] += TICK * 0.5; teamTop[sideOf(th)] += TICK * 0.5; return true; } return false; };
            if (defFirst) { if (!tryDef()) tryThief(); } else { if (!tryThief()) tryDef(); }
          });
        });
        // 3. infiltration: attackers try to get past the guards and steal
        ["A", "B"].forEach((s) => {
          const es = opp(s);
          const attackers = assign[s].off.map((n) => roster.find((p) => p.n === n)).filter((p) => p && !dead[p.n] && !out[p.n] && !Object.values(flags).flat().some((g) => g.state === "carried" && g.by === p.n));
          attackers.sort(() => rnd() - 0.5).forEach((a) => {
            if (dead[a.n]) return;
            const home = flags[es].filter((f) => f.state === "home");
            if (!home.length) return;
            const defs = aliveOf(es).filter((d) => !engaged[d.n]);
            let alive = true;
            if (defs.length) {
              const d = weightedPick(defs, (x) => x.wi + x.dx + (assign[es].def.includes(x.n) ? 6 : 0) + 3);
              engaged[d.n] = true;
              const w = fight(a, d, ctx);
              if (w === a) eliminate(a, d, ctx); else { eliminate(d, a, ctx); alive = false; }
            }
            if (alive && rnd() < clamp(0.5 + (perf(a) - 11) / 28, 0.25, 0.85)) {
              const f = flags[es].find((x) => x.state === "home");
              if (!f) return;
              f.state = "carried"; f.by = a.n; f.ticks = 0;
              box[a.n].steals++; box[a.n].fp += 10; box[a.n].top += TICK * 0.5; mTop[s] += TICK * 0.5; teamTop[s] += TICK * 0.5;
              log.push({ side: s, match: mNo, round: r, player: a.n, type: "steal", nth: box[a.n].steals, runFp: r1(box[a.n].fp), text: `${tag}, round ${r}: ${a.n} slips through and STEALS one of {${es}}'s flags (+10)! That is steal number ${box[a.n].steals} for ${a.n}.` });
            }
          });
        });
      }
    }
    if (!matchWinner) {
      if (capturedBy.A !== capturedBy.B) matchWinner = capturedBy.A > capturedBy.B ? "A" : "B";
      else if (Math.round(mTop.A) !== Math.round(mTop.B)) matchWinner = mTop.A > mTop.B ? "A" : "B";
      else matchWinner = rnd() < 0.5 ? "A" : "B";
      log.push({ side: matchWinner, match: mNo, type: "timeout", text: `${tag}: time expires with the flags at {A} ${capturedBy.A}, {B} ${capturedBy.B}. {${matchWinner}} takes it on ${capturedBy.A !== capturedBy.B ? "flags captured" : "time of possession"}.` });
    }
    wins[matchWinner]++;
    const line = { n: mNo, winner: matchWinner, flagsA: capturedBy.A, flagsB: capturedBy.B, topA: Math.round(mTop.A), topB: Math.round(mTop.B), winCapBy };
    matchLines.push(line);
    log.push({ side: matchWinner, match: mNo, type: "matchEnd", text: `${tag} goes to {${matchWinner}}, ${capturedBy.A} flags to ${capturedBy.B}. Time of possession: {A} ${mmss(mTop.A)}, {B} ${mmss(mTop.B)}. Series: {A} ${wins.A}, {B} ${wins.B}.` });
  }
  let mNo = 0;
  while (wins.A < 2 && wins.B < 2 && mNo < 3) { mNo++; playMatch(mNo); }
  const winnerTeam = wins.A > wins.B ? "A" : "B";
  log.push({ side: winnerTeam, type: "seriesEnd", text: `SERIES: {${winnerTeam}} wins the best-of-three, ${Math.max(wins.A, wins.B)} matches to ${Math.min(wins.A, wins.B)}.` });
  roster.forEach((p) => {
    const b = box[p.n];
    b.top = Math.round(b.top);
    b.role = b.offRounds >= b.defRounds ? "OFF" : "DEF";
    b.fp = b.elims * 3 + b.steals * 10 + b.returns * 15 + b.recoveries * 15 + b.winCaps * 10 + b.top * 0.01 + (b.catastrophe ? b.penalty : 0);
  });
  finishBox(box, roster);
  const sumK = (team, k) => team.reduce((s, p) => s + box[p.n][k], 0);
  const ts = (s, team) => [{ label: "Matches won", value: wins[s] }, { label: "Flags returned", value: teamCaps[s] }, { label: "Time of possession", value: mmss(teamTop[s]) }, { label: "Eliminations", value: teamElims[s] }, { label: "Steals", value: sumK(team, "steals") }, { label: "Recoveries", value: sumK(team, "recoveries") }, { label: "Supers used", value: teamSupers[s] }];
  return {
    box, log, scoreA: fpSum(box, teamA), scoreB: fpSum(box, teamB), winnerTeam, gameScore: { A: wins.A, B: wins.B },
    columns: CTF_COLUMNS, teamStats: { A: ts("A", teamA), B: ts("B", teamB) },
    resultLine: `Series ${wins.A}-${wins.B}: ` + matchLines.map((m) => `Match ${m.n} to ${m.winner === "A" ? "first" : "second"} team (${m.flagsA}-${m.flagsB} flags)`).join("; ") + ` — game clock ${mmss(clockSeconds)}`,
    scoringKey: CTF_KEY, matchLines,
  };
}

// ============================= TRACK & FIELD EVENTS =============================
// Two 11-player teams, one-vs-one, across 11 disciplines. Every teammate competes in exactly one event.
// Scoring: event points +2 (competed), event win +8, overall team win +10 (every member of the winning team),
// participation 1.0-3.0, catastrophe -5 to -14 (voids participation).
const TF_EVENTS = [
  { id: "100m", name: "100-meter dash", kind: "time", base: 11.2, slope: 0.02, floor: 8.6, w: { str: 25, con: 10, dex: 45, wis: 5, int: 0, cha: 0, lck: 15 }, verb: "explodes down the straight", cat: ["jumps the gun twice and is disqualified", "pulls up with a hamstring at 40 meters"] },
  { id: "LJ", name: "long jump", kind: "dist", base: 6.0, slope: 0.28, floor: 4.0, w: { str: 25, con: 10, dex: 40, wis: 5, int: 0, cha: 0, lck: 20 }, verb: "launches off the board", cat: ["fouls on all three attempts and registers no mark", "lands awkwardly and wrecks an ankle"] },
  { id: "SP", name: "shot put", kind: "dist", base: 15.0, slope: 0.9, floor: 8.0, w: { str: 60, con: 10, dex: 15, wis: 5, int: 0, cha: 0, lck: 10 }, verb: "spins and heaves the shot", cat: ["steps out of the circle on every throw and registers no mark", "drops the shot on their own foot"] },
  { id: "HJ", name: "high jump", kind: "height", base: 1.9, slope: 0.05, floor: 1.4, w: { str: 15, con: 10, dex: 45, wis: 15, int: 0, cha: 0, lck: 15 }, verb: "attacks the bar", cat: ["misses the opening height three times and is out", "clips the bar, tumbles, and cannot continue"] },
  { id: "400m", name: "400-meter run", kind: "time", base: 52.0, slope: 0.02, floor: 40.0, w: { str: 15, con: 35, dex: 25, wis: 10, int: 0, cha: 0, lck: 15 }, verb: "hits the final bend", cat: ["drifts out of the lane and is disqualified", "tightens up completely and stumbles off the track"] },
  { id: "110H", name: "110-meter hurdles", kind: "time", base: 15.5, slope: 0.02, floor: 11.0, w: { str: 15, con: 15, dex: 40, wis: 15, int: 0, cha: 0, lck: 15 }, verb: "clears hurdle after hurdle", cat: ["crashes through the fourth hurdle and is disqualified", "clips a hurdle and goes down hard"] },
  { id: "DT", name: "discus throw", kind: "dist", base: 45.0, slope: 2.8, floor: 25.0, w: { str: 40, con: 5, dex: 30, wis: 15, int: 0, cha: 0, lck: 10 }, verb: "whirls and releases the disc", cat: ["throws into the cage on every attempt and registers no mark", "slips in the ring and falls out of it injured"] },
  { id: "PV", name: "pole vault", kind: "height", base: 4.8, slope: 0.12, floor: 3.2, w: { str: 20, con: 5, dex: 35, wis: 20, int: 10, cha: 0, lck: 10 }, verb: "plants and drives skyward", cat: ["snaps the pole mid-vault and is carried off", "fails all three attempts at the opening height"] },
  { id: "JT", name: "javelin throw", kind: "dist", base: 60.0, slope: 3.6, floor: 35.0, w: { str: 30, con: 5, dex: 30, wis: 20, int: 10, cha: 0, lck: 5 }, verb: "unleashes the spear", cat: ["fouls on every throw and registers no mark", "tweaks an elbow on the release and is done for the day"] },
  { id: "1500m", name: "1500-meter run", kind: "time", base: 250.0, slope: 0.018, floor: 190.0, w: { str: 5, con: 50, dex: 10, wis: 20, int: 0, cha: 0, lck: 15 }, verb: "kicks for home", cat: ["collapses from exhaustion on the final lap", "is tripped up in the pack and cannot get back up"] },
  { id: "SC", name: "3000-meter steeplechase", kind: "time", base: 585.0, slope: 0.018, floor: 440.0, w: { str: 10, con: 40, dex: 25, wis: 15, int: 0, cha: 0, lck: 10 }, verb: "attacks the barriers and the water jump", cat: ["face-plants into the water jump and cannot continue", "collapses from exhaustion before the final lap"] },
];
function tfAssign(players, rng) {
  const n = players.length, cost = players.map((p) => TF_EVENTS.map((e) => computeBER(p, e.w)));
  let perm = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const total = (pm) => pm.reduce((s, ev, pi) => s + cost[pi][ev], 0);
  let improved = true, guard = 0;
  while (improved && guard++ < 50) {
    improved = false;
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
      const before = cost[a][perm[a]] + cost[b][perm[b]], after = cost[a][perm[b]] + cost[b][perm[a]];
      if (after > before + 1e-9) { [perm[a], perm[b]] = [perm[b], perm[a]]; improved = true; }
    }
  }
  return perm; // perm[playerIdx] = event index
}
function tfMark(ev, perf) {
  const x = Math.max(1, Math.min(26, perf)) - 10;
  if (ev.kind === "time") return Math.max(ev.floor, ev.base * (1 - ev.slope * x));
  return Math.max(ev.floor, ev.base + ev.slope * x);
}
function tfFmt(ev, v) {
  if (ev.kind === "time") {
    if (v >= 60) { const m = Math.floor(v / 60), s = v - m * 60; return `${m}:${s < 10 ? "0" : ""}${s.toFixed(2)}`; }
    return `${v.toFixed(2)} s`;
  }
  return `${v.toFixed(2)} m`;
}
function simTrackAndField(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA);
  const box = newBox(roster, { event: "", mark: "", oppMark: "", result: "", margin: 0, evPts: 0, evWin: 0, teamWin: 0, pb: 0 });
  const log = [];
  const permA = tfAssign(teamA, rnd), permB = tfAssign(teamB, rnd);
  const atEvent = (team, perm, ei) => team[perm.indexOf(ei)];
  let winsA = 0, winsB = 0, marginSum = 0;
  const detail = [];
  log.push({ type: "intro", side: undefined, text: `Welcome to the meet! {A} against {B}, eleven events, one competitor each, and everybody on the track or in the pit exactly once. Each event is worth two points for competing and eight for the win, and the team that takes the most events earns ten points for every teammate.` });
  TF_EVENTS.forEach((ev, ei) => {
    const a = atEvent(teamA, permA, ei), b = atEvent(teamB, permB, ei);
    const perf = {}, dq = {};
    [a, b].forEach((p) => { perf[p.n] = finalPerformance(p, ev.w); dq[p.n] = rnd() < catastropheChance(p, 0.7); });
    let winner, loser, noContest = false;
    if (dq[a.n] && dq[b.n]) { noContest = true; winner = perf[a.n] >= perf[b.n] ? a : b; loser = winner === a ? b : a; }
    else if (dq[a.n]) { winner = b; loser = a; } else if (dq[b.n]) { winner = a; loser = b; }
    else { winner = perf[a.n] === perf[b.n] ? (rnd() < 0.5 ? a : b) : perf[a.n] > perf[b.n] ? a : b; loser = winner === a ? b : a; }
    [a, b].forEach((p) => { box[p.n].event = ev.name; });
    // catastrophes
    [a, b].forEach((p) => {
      if (!dq[p.n]) return;
      const label = ev.cat[Math.floor(rnd() * ev.cat.length)];
      const c = markCatastrophe(box, p, label);
      box[p.n].result = "DQ"; box[p.n].mark = "no mark";
      log.push({ side: sideOf(p), type: "catastrophe", event: ev.name, eventNo: ei + 1, player: p.n, text: `Event ${ei + 1}, ${ev.name}: DISASTER — ${p.n} ${c.text}! That costs ${Math.abs(c.penalty)} fantasy points.` });
    });
    const okA = !dq[a.n], okB = !dq[b.n];
    const mk = {};
    [a, b].forEach((p) => { if (!dq[p.n]) mk[p.n] = Math.round(tfMark(ev, perf[p.n]) * 100) / 100; });
    if (okA && okB) { // keep displayed marks strictly ordered
      const better = ev.kind === "time" ? (x, y) => x < y : (x, y) => x > y;
      if (!better(mk[winner.n], mk[loser.n])) mk[winner.n] = Math.round((mk[loser.n] + (ev.kind === "time" ? -0.01 : 0.01)) * 100) / 100;
    }
    [a, b].forEach((p) => {
      const bb = box[p.n];
      if (dq[p.n]) return;
      bb.mark = tfFmt(ev, mk[p.n]); bb.evPts = 2; bb.fp += 2;
      bb.oppMark = dq[p === a ? b.n : a.n] ? "no mark" : tfFmt(ev, mk[p === a ? b.n : a.n]);
    });
    if (!noContest) {
      box[winner.n].evWin = 1; box[winner.n].fp += 8; box[winner.n].result = "W";
      if (!dq[loser.n]) box[loser.n].result = "L";
      if (winner === a) winsA++; else winsB++;
    } else { [a, b].forEach((p) => (box[p.n].result = "DQ")); }
    const gap = (okA && okB) ? Math.abs(perf[a.n] - perf[b.n]) : 99;
    [a, b].forEach((p) => { const o = p === a ? b : a; box[p.n].margin = (okA && okB) ? Math.round((perf[p.n] - perf[o.n]) * 10) / 10 : 0; });
    marginSum += (okA && okB) ? (perf[a.n] - perf[b.n]) : 0;
    const tally = `{A} ${winsA}, {B} ${winsB}`;
    const wSide = sideOf(winner);
    let text;
    if (noContest) text = `Event ${ei + 1}, ${ev.name}: both ${a.n} and ${b.n} are disqualified, so nobody takes the event. Score stays ${tally}.`;
    else if (dq[loser.n]) text = `Event ${ei + 1}, ${ev.name}: ${winner.n} ${ev.verb} and wins by default with ${tfFmt(ev, mk[winner.n])}. Score: ${tally}.`;
    else {
      const flavor = gap < 0.8 ? "in a photo finish" : gap < 2 ? "narrowly" : gap < 4 ? "comfortably" : "in a rout";
      text = `Event ${ei + 1}, ${ev.name}: ${winner.n} ${ev.verb} and beats ${loser.n} ${flavor}, ${tfFmt(ev, mk[winner.n])} to ${tfFmt(ev, mk[loser.n])}. Score: ${tally}.`;
    }
    log.push({ side: noContest ? undefined : wSide, type: noContest ? "noContest" : "eventWin", event: ev.name, eventNo: ei + 1, player: noContest ? undefined : winner.n, victim: noContest ? undefined : loser.n, winnerMark: dq[winner.n] ? undefined : tfFmt(ev, mk[winner.n]), loserMark: dq[loser.n] ? undefined : tfFmt(ev, mk[loser.n]), teamWinsA: winsA, teamWinsB: winsB, text });
    detail.push({ ev: ev.name, a: a.n, b: b.n, w: noContest ? null : winner.n });
  });
  let winnerTeam = winsA === winsB ? (marginSum >= 0 ? "A" : "B") : winsA > winsB ? "A" : "B";
  (winnerTeam === "A" ? teamA : teamB).forEach((p) => { const b = box[p.n]; if (!b.catastrophe) { b.fp += 10; b.teamWin = 1; } });
  const winners = winnerTeam === "A" ? teamA : teamB;
  log.push({ side: winnerTeam, type: "finale", text: `Final result: {${winnerTeam}} wins the meet ${winnerTeam === "A" ? winsA : winsB} events to ${winnerTeam === "A" ? winsB : winsA}! Every teammate who finished banks the ten point team win bonus.` });
  finishBox(box, roster);
  roster.forEach((p) => { box[p.n].participation = box[p.n].catastrophe ? 0 : box[p.n].evPts; });
  const mvp = [...roster].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  const stats = (team, w) => [{ label: "Events won", value: w }, { label: "Competed", value: team.filter((p) => !box[p.n].catastrophe).length + "/" + team.length }];
  return {
    box, log, winnerTeam, scoreA: fpSum(box, teamA), scoreB: fpSum(box, teamB), champion: mvp.n,
    columns: [{ k: "event", label: "Event", tip: "The one discipline this competitor ran" }, { k: "mark", label: "Mark", tip: "Result: time or distance/height" }, { k: "oppMark", label: "Opp. mark", tip: "Head-to-head opponent's mark" }, { k: "result", label: "Res.", tip: "W win, L loss, DQ disqualified" }, { k: "margin", label: "Margin", tip: "Performance rating edge over the opponent" }, { k: "evPts", label: "Evt pts", tip: "+2 for competing in the event" }, { k: "evWin", label: "Evt win", tip: "+8 for winning the event" }, { k: "teamWin", label: "Team win", tip: "+10 for being on the winning team" }, { k: "participation", label: "Part.", tip: "Participation credit" }],
    teamStats: { A: stats(teamA, winsA), B: stats(teamB, winsB) },
    resultLine: `${winnerTeam === "A" ? "{A}" : "{B}"} wins the meet, ${winnerTeam === "A" ? winsA : winsB} events to ${winnerTeam === "A" ? winsB : winsA}`,
    scoringKey: [{ label: "Competing in event, participation", pts: 2 }, { label: "Event win", pts: 8 }, { label: "Overall team win, each teammate", pts: 10 }, { label: "Catastrophe, DQ or fouls out or KO or injury", pts: -5 }],
    eventDetail: detail,
  };
}

// ============================= NAKED & AFRAID / ARM WRESTLING / PRISON BREAK =============================
const EV_pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const EV_shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const EV_q = (perf) => clamp((perf - 7) / 13, 0, 1);
const EV_ord = (n) => (n === 1 ? "first" : n === 2 ? "second" : n === 3 ? "third" : `${n}th`);

// ---------- Naked & Afraid: 11 days, a task each day, a failed task costs the team one player ----------
const NA_TASKS = [
  "build a sturdy shelter before the first night", "find and purify a drinking water source", "keep a fire alive through the whole night",
  "forage and cook a real meal", "craft tools and weapons from what the land provides", "ride out the storm without losing the shelter",
  "land a protein source from the wild", "treat injuries and hold the team together", "build a signal fire and mark the camp",
  "cross the river toward the extraction route", "make the final push to extraction",
];
const NA_ACTS = [
  { k: "shelter", l: "builds a shelter and fixes up the tools", pts: 5, diff: 0.85, w: 3 },
  { k: "food", l: "gathers and cooks a meal", pts: 3, diff: 1.0, w: 4 },
  { k: "water", l: "finds drinking water", pts: 5, diff: 0.9, w: 3 },
  { k: "hunts", l: "makes a successful hunt", pts: 8, diff: 0.55, w: 2 },
  { k: "fires", l: "builds a fire and resupplies the camp", pts: 3, diff: 0.95, w: 4 },
];
const NA_QUIT = ["taps out and calls for extraction", "is pulled out with a medical emergency", "collapses from heat exhaustion and is evacuated", "quits after a brutal night"];
function simNakedAfraid(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA);
  const box = newBox(roster, { days: 0, shelter: 0, food: 0, water: 0, hunts: 0, fires: 0, milestones: 0, outDay: 0, status: "" });
  const log = [], active = { A: [...teamA], B: [...teamB] }, tasks = { A: 0, B: 0 }, fails = { A: 0, B: 0 };
  const att = duration === "short" ? 0.6 : duration === "long" ? 1.4 : 1;
  const DAYS = NA_TASKS.length;
  log.push({ type: "intro", text: `Day one in the wild. {A} and {B} each send ${teamA.length} competitors with no clothes and almost no gear. Eleven days, ten nights, and one task every day. Fail the task and your team must eliminate one of its own.` });
  let lastDay = 0;
  for (let day = 1; day <= DAYS; day++) {
    if (!active.A.length || !active.B.length) break;
    lastDay = day;
    const task = NA_TASKS[day - 1];
    const perfToday = {};
    ["A", "B"].forEach((s) => {
      const members = [...active[s]];
      members.forEach((p) => {
        if (box[p.n].catastrophe) return;
        box[p.n].days = day;
        perfToday[p.n] = finalPerformance(p, weights);
        // medical emergencies and quitters
        if (rnd() < catastropheChance(p, 5)) {
          const why = EV_pick(NA_QUIT), c = markCatastrophe(box, p, why);
          box[p.n].outDay = day; box[p.n].status = `Out day ${day}`;
          active[s] = active[s].filter((x) => x !== p);
          log.push({ side: s, type: "catastrophe", day, player: p.n, text: `Day ${day}: DISASTER. ${p.n} ${c.text}. That costs ${Math.abs(c.penalty)} fantasy points and ${p.n} is out for the rest of the event.` });
          return;
        }
        const n = Math.floor(att) + (rnd() < att - Math.floor(att) ? 1 : 0);
        for (let i = 0; i < n; i++) {
          const act = weightedPick(NA_ACTS, (a) => a.w);
          const pr = clamp((0.25 + EV_q(perfToday[p.n]) * 0.6) * act.diff, 0.06, 0.9);
          if (rnd() < pr) {
            const b = box[p.n]; b[act.k] += 1; b.fp += act.pts;
            if (act.k === "hunts" || rnd() < 0.12) log.push({ side: s, type: act.k === "hunts" ? "hunt" : "forage", day, player: p.n, action: act.l, pts: act.pts, nth: b[act.k], runFp: r1(b.fp), text: `Day ${day}: ${p.n} ${act.l}, worth ${act.pts} points. That is number ${b[act.k]} for ${p.n}.` });
          }
        }
      });
    });
    // the daily task
    ["A", "B"].forEach((s) => {
      const members = active[s];
      if (!members.length) return;
      const avg = members.reduce((t, p) => t + (perfToday[p.n] != null ? perfToday[p.n] : finalPerformance(p, weights)), 0) / members.length;
      const size = (s === "A" ? teamA : teamB).length;
      const pOk = clamp(0.84 + (avg - 11) * 0.03 - Math.max(0, day - 6) * 0.02 - Math.max(0, size - members.length) * 0.03, 0.4, 0.96);
      if (rnd() < pOk) {
        tasks[s]++;
        const lead = weightedPick(members, (m) => Math.max(0.5, (perfToday[m.n] || 0) - 5));
        box[lead.n].milestones += 1; box[lead.n].fp += 10;
        log.push({ side: s, type: "taskDone", day, player: lead.n, tally: tasks[s], runFp: r1(box[lead.n].fp), text: `Day ${day}, today's task is to ${task}. {${s}} pulls it off, with ${lead.n} leading the way for the 10 point survival milestone. That makes ${tasks[s]} ${tasks[s] === 1 ? "task" : "tasks"} completed.` });
      } else {
        fails[s]++;
        if (members.length > 1) {
          const gone = [...members].sort((a, b) => ((perfToday[a.n] || 0) + rnd() * 3) - ((perfToday[b.n] || 0) + rnd() * 3))[0];
          active[s] = active[s].filter((x) => x !== gone);
          box[gone.n].outDay = day; box[gone.n].status = `Eliminated day ${day}`;
          log.push({ side: s, type: "elimination", day, player: gone.n, text: `Day ${day}, today's task is to ${task}. {${s}} fails, and the team must eliminate one of its own. ${gone.n} is sent home. {${s}} is down to ${active[s].length} left.` });
        } else {
          log.push({ side: s, type: "taskFail", day, text: `Day ${day}, today's task is to ${task}. {${s}} fails, but with only ${members[0].n} left there is nobody to eliminate.` });
        }
      }
    });
  }
  const survivors = { A: active.A.length, B: active.B.length };
  [...active.A, ...active.B].forEach((p) => { box[p.n].days = DAYS; if (!box[p.n].catastrophe) box[p.n].status = "Survived"; });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  let winnerTeam;
  if (!survivors.A && survivors.B) winnerTeam = "B"; else if (!survivors.B && survivors.A) winnerTeam = "A";
  else winnerTeam = tasks.A !== tasks.B ? (tasks.A > tasks.B ? "A" : "B") : survivors.A !== survivors.B ? (survivors.A > survivors.B ? "A" : "B") : fa >= fb ? "A" : "B";
  log.push({ side: winnerTeam, type: "finale", text: `Extraction. {${winnerTeam}} wins Naked and Afraid, ${tasks[winnerTeam]} tasks completed with ${survivors[winnerTeam]} still standing against ${tasks[winnerTeam === "A" ? "B" : "A"]} tasks and ${survivors[winnerTeam === "A" ? "B" : "A"]} survivors.` });
  const mvp = [...roster].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  const stats = (s) => [{ label: "Tasks completed", value: tasks[s] }, { label: "Survivors", value: `${survivors[s]}/${(s === "A" ? teamA : teamB).length}` }];
  return {
    box, log, winnerTeam, scoreA: fa, scoreB: fb, champion: mvp.n,
    columns: [{ k: "shelter", label: "Shelter", tip: "Shelter and tool builds, 5 each" }, { k: "food", label: "Food", tip: "Meals gathered or cooked, 3 each" }, { k: "water", label: "Water", tip: "Water sources found, 5 each" }, { k: "hunts", label: "Hunts", tip: "Successful hunts, 8 each" }, { k: "fires", label: "Fires", tip: "Fires built or camp resupplies, 3 each" }, { k: "milestones", label: "Milestones", tip: "Daily tasks led to completion, 10 each" }, { k: "days", label: "Days", tip: "Days on the course" }, { k: "outDay", label: "Out day", tip: "Day the competitor left, 0 means survived" }, { k: "status", label: "Status", tip: "Survived, eliminated or out" }],
    teamStats: { A: stats("A"), B: stats("B") },
    resultLine: `${winnerTeam === "A" ? "{A}" : "{B}"} wins, ${tasks[winnerTeam]} daily tasks completed and ${survivors[winnerTeam]} survivors`,
    scoringKey: [{ label: "Build or maintain shelter and tools", pts: 5 }, { label: "Gather or cook food", pts: 3 }, { label: "Find drinking water", pts: 5 }, { label: "Successful hunt", pts: 8 }, { label: "Successful fire build or resupply", pts: 3 }, { label: "Survival milestone, completing the daily task", pts: 10 }, { label: "Participation, everyone who plays", pts: 2.5 }, { label: "Catastrophe, quits or medical emergency or KO or DQ or disaster", pts: -5 }],
  };
}

// ---------- Arm Wrestling: single elimination, best of three, never teammates ----------
function simArmWrestling(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA);
  const box = newBox(roster, { matchW: 0, matchL: 0, legsW: 0, legsL: 0, pins: 0, byes: 0, outRd: 0, status: "" });
  const log = [], alive = { A: EV_shuffle(teamA), B: EV_shuffle(teamB) };
  const BREAK = ["breaks an arm mid-match", "is slammed into the table and knocked out", "has a shoulder pop out", "is disqualified for a flagrant foul"];
  log.push({ type: "intro", text: `Arm wrestling tournament! {A} sends ${teamA.length} and {B} sends ${teamB.length}. Single elimination, every match best of three, and teammates never face each other. If one team runs out of competitors, the other team wins.` });
  let round = 0, matches = 0, last = null;
  while (alive.A.length && alive.B.length && round < 30) {
    round++;
    const k = Math.min(alive.A.length, alive.B.length), pairs = [];
    for (let i = 0; i < k; i++) pairs.push([alive.A[i], alive.B[i]]);
    ["A", "B"].forEach((s) => alive[s].slice(k).forEach((p) => { box[p.n].byes += 1; }));
    const finalRound = alive.A.length === 1 && alive.B.length === 1;
    const byeNames = [...alive.A.slice(k), ...alive.B.slice(k)];
    log.push({ type: "round", round, text: finalRound ? `Round ${round} is the final, ${alive.A[0].n} against ${alive.B[0].n}.` : `Round ${round}: ${pairs.length} ${pairs.length === 1 ? "match" : "matches"}, ${alive.A.length} left for {A} and ${alive.B.length} left for {B}${byeNames.length ? `, and ${byeNames.length} ${byeNames.length === 1 ? "competitor gets" : "competitors get"} a bye` : ""}.` });
    const losers = [];
    pairs.forEach(([a, b]) => {
      matches++;
      const dq = { [a.n]: rnd() < catastropheChance(a, 2), [b.n]: rnd() < catastropheChance(b, 2) };
      let w, l, legsW = 0, legsL = 0, pins = 0, forfeit = false;
      if (dq[a.n] || dq[b.n]) {
        forfeit = true;
        const hurt = dq[a.n] && dq[b.n] ? (rnd() < 0.5 ? a : b) : dq[a.n] ? a : b;
        l = hurt; w = hurt === a ? b : a;
        const c = markCatastrophe(box, l, EV_pick(BREAK));
        log.push({ side: sideOf(l), type: "catastrophe", round, player: l.n, victim: w.n, text: `Round ${round}: DISASTER. ${l.n} ${c.text} against ${w.n}. That costs ${Math.abs(c.penalty)} fantasy points and ${w.n} advances by forfeit.` });
      } else {
        let la = 0, lb = 0;
        while (la < 2 && lb < 2) { const pa = finalPerformance(a, weights), pb = finalPerformance(b, weights); if (pa === pb ? rnd() < 0.5 : pa > pb) la++; else lb++; }
        w = la > lb ? a : b; l = w === a ? b : a; legsW = Math.max(la, lb); legsL = Math.min(la, lb);
        for (let i = 0; i < legsW; i++) if (rnd() < 0.88) pins++;
        box[w.n].pins += pins; box[w.n].fp += 5 * pins;
        box[w.n].legsW += legsW; box[w.n].legsL += legsL; box[l.n].legsW += legsL; box[l.n].legsL += legsW;
        log.push({ side: sideOf(w), type: "matchWin", round, player: w.n, victim: l.n, score: `${legsW}-${legsL}`, pins, text: `Round ${round}: ${w.n} beats ${l.n} ${legsW} legs to ${legsL}${pins ? `, with ${pins} ${pins === 1 ? "pin" : "pins"} along the way` : ""}.` });
      }
      box[w.n].matchW += 1; box[w.n].fp += 5; box[l.n].matchL += 1; box[l.n].outRd = round; box[l.n].status = forfeit ? `Forfeit round ${round}` : `Out round ${round}`;
      losers.push(l); last = { w, l };
    });
    ["A", "B"].forEach((s) => { alive[s] = alive[s].filter((p) => !losers.includes(p)); });
  }
  const winnerTeam = alive.A.length && !alive.B.length ? "A" : alive.B.length && !alive.A.length ? "B" : null;
  const survivors = [...alive.A, ...alive.B];
  survivors.forEach((p) => { box[p.n].fp += 10; box[p.n].status = "Survived"; });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const wt = winnerTeam || (fa >= fb ? "A" : "B");
  const champion = [...(wt === "A" ? alive.A : alive.B)].sort((x, y) => box[y.n].fp - box[x.n].fp)[0] || last.w;
  log.push({ side: wt, type: "finale", player: champion.n, text: `That is the tournament. {${wt}} wins with ${(wt === "A" ? alive.A : alive.B).length} competitors never beaten, and ${champion.n} is the standout. Everyone still standing banks 10 points.` });
  const stats = (s) => [{ label: "Never eliminated", value: `${alive[s].length}/${(s === "A" ? teamA : teamB).length}` }, { label: "Match wins", value: (s === "A" ? teamA : teamB).reduce((t, p) => t + box[p.n].matchW, 0) }];
  return {
    box, log, winnerTeam: wt, scoreA: fa, scoreB: fb, champion: champion.n,
    columns: [{ k: "matchW", label: "Match W", tip: "Best of three matches won, 5 each" }, { k: "matchL", label: "Match L", tip: "Matches lost" }, { k: "legsW", label: "Legs W", tip: "Individual pulls won" }, { k: "legsL", label: "Legs L", tip: "Individual pulls lost" }, { k: "pins", label: "Pins", tip: "Opponents pinned, 5 each" }, { k: "byes", label: "Byes", tip: "Rounds skipped because the other team had fewer competitors left" }, { k: "outRd", label: "Out rd", tip: "Round eliminated, 0 means never eliminated" }, { k: "status", label: "Status", tip: "Survived or the round the competitor went out" }],
    teamStats: { A: stats("A"), B: stats("B") },
    resultLine: `${wt === "A" ? "{A}" : "{B}"} wins the tournament with ${(wt === "A" ? alive.A : alive.B).length} ${(wt === "A" ? alive.A : alive.B).length === 1 ? "competitor" : "competitors"} still standing`,
    scoringKey: [{ label: "Match win", pts: 5 }, { label: "Opponent pinned", pts: 5 }, { label: "Event win, not eliminated", pts: 10 }, { label: "Participation, everyone who plays", pts: 3 }, { label: "Catastrophe, KO or broken arm or DQ or disaster", pts: -5 }],
  };
}

// ---------- Prison Break: locked in individual cells, guards, alarms, rescues, extraction ----------
const PB_ZONES = {
  short: ["the cell block corridor", "the yard", "the perimeter fence", "the extraction point"],
  medium: ["the cell block corridor", "the kitchen and mess hall", "the yard", "the tunnels", "the perimeter fence", "the extraction point"],
  long: ["the cell block corridor", "the kitchen and mess hall", "the warden's office", "the yard", "the tunnels", "the boiler room", "the perimeter fence", "the extraction point"],
};
const PB_GUARD = [
  { k: "bypass", v: "slips past the guards" }, { k: "evade", v: "evades the patrol" }, { k: "down", v: "takes out a guard" },
  { k: "decoy", v: "creates a diversion and gets by" },
];
const PB_CAUGHT = ["is tackled by the guards and dragged back", "is knocked out by a baton", "is cornered in a dead end and captured", "is shot with a tranquilizer and goes down"];
function simPrisonBreak(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA);
  const zones = PB_ZONES[duration] || PB_ZONES.medium, Z = zones.length, TURNS = Z + 3;
  const box = newBox(roster, { cell: 0, guards: 0, equip: 0, rescues: 0, alarms: 0, ability: 0, zone: 0, escaped: 0, status: "" });
  const st = {}; roster.forEach((p) => (st[p.n] = { s: "cell", zi: 0, abil: true, gear: 0 }));
  const team = { A: teamA, B: teamB }, guard = { A: 0, B: 0 }, escaped = { A: 0, B: 0 }, alarmCount = { A: 0, B: 0 };
  const log = [];
  log.push({ type: "intro", text: `Prison break! {A} and {B} each have ${teamA.length} prisoners locked in separate cells. Get out of the cell, get past the guards, and reach the extraction point. Set off the alarm and more guards pour in. Every character gets one use of their signature ability once they are free.` });
  const fpOf = (n) => r1(box[n].fp);
  for (let turn = 1; turn <= TURNS; turn++) {
    ["A", "B"].forEach((s) => {
      const mine = team[s];
      const live = () => mine.filter((p) => st[p.n].s === "cell" || st[p.n].s === "free");
      if (!live().length) return;
      // rescues first
      mine.filter((p) => st[p.n].s === "cell" && turn > 1).forEach((trapped) => {
        const helpers = mine.filter((p) => st[p.n].s === "free" && st[p.n].zi <= 1 && !st[p.n].busy);
        if (!helpers.length) return;
        const h = EV_pick(helpers);
        if (rnd() < 0.5 + EV_q(finalPerformance(h, weights)) * 0.3) {
          st[trapped.n].s = "free"; st[trapped.n].zi = 0; st[h.n].busy = true;
          box[h.n].rescues += 1; box[h.n].fp += 5;
          log.push({ side: s, type: "rescue", player: h.n, victim: trapped.n, runFp: fpOf(h.n), text: `${h.n} frees ${trapped.n} from the cell, worth 5 points. That is rescue number ${box[h.n].rescues} for ${h.n}.` });
        }
      });
      mine.forEach((p) => {
        const S = st[p.n], b = box[p.n];
        if (S.s === "escaped" || S.s === "out") return;
        if (S.busy) { S.busy = false; return; }
        const perf = finalPerformance(p, weights), q = EV_q(perf);
        if (rnd() < catastropheChance(p, TURNS * 2)) {
          const c = markCatastrophe(box, p, EV_pick(PB_CAUGHT)); S.s = "out"; b.status = "Captured";
          log.push({ side: s, type: "catastrophe", player: p.n, text: `DISASTER. ${p.n} ${c.text}. That costs ${Math.abs(c.penalty)} fantasy points and the escape is over for ${p.n}.` });
          return;
        }
        if (S.s === "cell") {
          if (rnd() < 0.4 + q * 0.5) {
            S.s = "free"; S.zi = 0; b.cell = 1; b.fp += 5;
            log.push({ side: s, type: "cellEscape", player: p.n, runFp: fpOf(p.n), text: `${p.n} gets out of the cell for 5 points.` });
          }
          return;
        }
        // moving through the prison
        let pass = rnd() < clamp(0.4 + q * 0.5 - 0.07 * guard[s] + 0.04 * S.gear, 0.12, 0.92);
        if (!pass && S.abil && (S.zi >= 1 || guard[s] >= 2) && rnd() < 0.5) {
          S.abil = false; b.ability = 1; pass = true;
          log.push({ side: s, type: "ability", player: p.n, zone: zones[S.zi], text: `${p.n} uses their one signature ability to get past the guards at ${zones[S.zi]}.` });
        }
        if (pass) {
          const g = EV_pick(PB_GUARD); b.guards += 1; b.fp += 4;
          if (rnd() < 0.3) { b.equip += 1; b.fp += 3; S.gear = Math.min(3, S.gear + 1); }
          S.zi += 1; b.zone = Math.max(b.zone, S.zi);
          if (S.zi >= Z) {
            S.s = "escaped"; b.escaped = 1; b.fp += 10; escaped[s]++; b.status = "Escaped";
            log.push({ side: s, type: "escape", player: p.n, tally: escaped[s], runFp: fpOf(p.n), text: `${p.n} reaches extraction and escapes the prison, worth 10 points. That is ${escaped[s]} escaped for {${s}}.` });
          } else if (rnd() < 0.3) {
            log.push({ side: s, type: "guard", player: p.n, zone: zones[S.zi - 1], text: `${p.n} ${g.v} at ${zones[S.zi - 1]}, worth 4 points.` });
          }
        } else if (rnd() < 0.3 + guard[s] * 0.05) {
          b.alarms += 1; alarmCount[s]++; guard.A = Math.min(3, guard.A + 1); guard.B = Math.min(3, guard.B + 1);
          log.push({ side: s, type: "alarm", player: p.n, level: guard[s], text: `ALARM. ${p.n} trips the alarm at ${zones[S.zi]}. No points are lost, but every guard in the prison is alerted to a breakout. Guard level is now ${guard[s]}.` });
          if (rnd() < 0.012 + guard[s] * 0.008) {
            const c = markCatastrophe(box, p, EV_pick(PB_CAUGHT)); S.s = "out"; b.status = "Captured";
            log.push({ side: s, type: "catastrophe", player: p.n, text: `${p.n} ${c.text}. That costs ${Math.abs(c.penalty)} fantasy points and the escape is over for ${p.n}.` });
          }
        }
      });
    });
    if (roster.every((p) => st[p.n].s === "escaped" || st[p.n].s === "out")) break;
  }
  roster.forEach((p) => { if (!box[p.n].status) box[p.n].status = st[p.n].s === "cell" ? "Still in the cell" : "Still inside"; });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const winnerTeam = escaped.A !== escaped.B ? (escaped.A > escaped.B ? "A" : "B") : alarmCount.A !== alarmCount.B ? (alarmCount.A < alarmCount.B ? "A" : "B") : fa >= fb ? "A" : "B";
  const o = winnerTeam === "A" ? "B" : "A";
  log.push({ side: winnerTeam, type: "finale", text: `The dust settles. {${winnerTeam}} wins the prison break with ${escaped[winnerTeam]} escaped against ${escaped[o]}.` });
  const mvp = [...roster].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  const stats = (s) => [{ label: "Escaped", value: `${escaped[s]}/${team[s].length}` }, { label: "Alarms", value: alarmCount[s] }];
  return {
    box, log, winnerTeam, scoreA: fa, scoreB: fb, champion: mvp.n,
    columns: [{ k: "cell", label: "Cell", tip: "Escaped the cell, 5" }, { k: "guards", label: "Guards", tip: "Guard bypass, evade or incapacitate, 4 each" }, { k: "equip", label: "Equip", tip: "Equipment gathered or crafted, 3 each" }, { k: "rescues", label: "Rescues", tip: "Teammates rescued, 5 each" }, { k: "alarms", label: "Alarms", tip: "Alarms sounded, minus 4 each" }, { k: "ability", label: "Ability", tip: "Used the one signature ability" }, { k: "zone", label: "Zone", tip: "Furthest zone reached" }, { k: "escaped", label: "Escaped", tip: "Escaped the prison, 20" }, { k: "status", label: "Status", tip: "Final status" }],
    teamStats: { A: stats("A"), B: stats("B") },
    resultLine: `${winnerTeam === "A" ? "{A}" : "{B}"} wins the prison break, ${escaped[winnerTeam]} escaped to ${escaped[o]}`,
    scoringKey: [{ label: "Guard bypass, incapacitate or evade", pts: 4 }, { label: "Escape cell", pts: 5 }, { label: "Equipment gather or craft", pts: 3 }, { label: "Teammate rescued", pts: 5 }, { label: "Escape prison", pts: 10 }, { label: "Alarm sounded (no points, alerts all guards)", pts: 0 }, { label: "Participation, everyone who plays", pts: 3 }, { label: "Catastrophe, KO or capture or DQ or disaster", pts: -5 }],
  };
}

// ---------- spoken text: no parentheses or brackets ever reach the voices ----------
let SPOKEN_NAMES = null;
function spoken(t) {
  let s = String(t == null ? "" : t);
  if (!SPOKEN_NAMES) SPOKEN_NAMES = (typeof TEAMS !== "undefined" ? TEAMS.flatMap((x) => x.players || []) : []).map((p) => p.n).filter((n) => /[(\[]/.test(n)).map((n) => [n, n.replace(/\s*[(\[].*$/, "").trim()]);
  SPOKEN_NAMES.forEach(([full, short]) => { if (s.includes(full)) s = s.split(full).join(short); });
  if (typeof TEAMS !== "undefined") s = s.replace(/\s*\(([^()\[\]]+)\)/g, (m, inner) => (TEAMS.some((x) => x.name === inner.trim()) ? " of " + inner.trim() : m));
  s = s.replace(/\s*[(\[][^()\[\]]*?(?:[+\-−–]\s?\d|\bpts?\b|\bpoints?\b|\bFP\b|fantasy)[^()\[\]]*?[)\]]/gi, "");
  s = s.replace(/\s*[(\[]([^()\[\]]*)[)\]](?=\s*[.!?,;:]|\s*$)/g, ", $1").replace(/\s*[(\[]([^()\[\]]*)[)\]]/g, ", $1,");
  s = s.replace(/[()\[\]]/g, "").replace(/,(\s*,)+/g, ",").replace(/\s+,/g, ",").replace(/,\s*([.!?])/g, "$1").replace(/,\s*$/, "").replace(/\s{2,}/g, " ").replace(/\s+([.!?])/g, "$1").trim();
  return s;
}
function spokenLines(lines) { return (lines || []).map((l) => (typeof l === "string" ? spoken(l) : { ...l, text: spoken(l.text) })); }


// ============================= BATTLE BOTS / CHESS BOXING / AMERICAN GLADIATORS =============================
const EV_blend = (w, d, mix) => { const o = {}; ["str", "con", "dex", "wis", "int", "cha", "lck"].forEach((k) => { o[k] = (w[k] || 0) * (1 - mix) + (d[k] || 0) * mix; }); return o; };

// ---------- Battle Bots: 4 on 4 battle royale, thirty second exchanges, components, immobilization, knockouts, judges ----------
const BB_DQ = ["is disqualified when the weapon fails the safety check", "is disqualified for a weapon violation", "is disqualified after the robot leaves the arena"];
const BB_KO = ["hull caves in and the robot is knocked out", "is smashed apart and counted out cold", "takes one hit too many and the robot is knocked out"];
const BB_SUPER = [
  { k: "surge", v: "surges the weapon with a burst of power" }, { k: "shield", v: "throws up an energy shield" },
  { k: "evade", v: "boosts the drive system and starts dodging everything" }, { k: "repair", v: "rushes a field repair" },
];
const BB_PART = { weapon: "weapon", armor: "armor plating", drive: "drive system" };
function simBattleBots(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA), team = { A: teamA, B: teamB };
  const EX = duration === "short" ? 10 : duration === "long" ? 40 : 26, SECS = 30, minutes = (EX * SECS) / 60;
  const box = newBox(roster, { dmg: 0, taken: 0, hits: 0, comps: 0, immob: 0, kos: 0, judged: 0, ability: 0, outEx: 0, status: "" });
  const st = {}; roster.forEach((p) => { st[p.n] = { hull: 16, weapon: 6, armor: 9, drive: 8, out: false, immob: false, count: 0, sup: true, surge: 0, shield: 0, evade: 0, dqAt: rnd() < catastropheChance(p, 1) * 0.8 ? 1 + Math.floor(rnd() * EX) : 0 }; });
  const log = [], dealt = { A: 0, B: 0 };
  const up = (s) => team[s].filter((p) => !st[p.n].out && !st[p.n].immob);
  const standing = (s) => team[s].filter((p) => !st[p.n].out).length;
  log.push({ type: "intro", text: `Battle Bots! {A} and {B} each bring ${teamA.length} custom combat robots into the arena for a ${teamA.length} on ${teamB.length} battle royale, ${minutes} minutes on the clock. Damage the other machines, destroy weapons and armor, immobilize or knock them out, or win on the judges cards. No outside interference, and every driver gets one super ability that can boost a weapon, the drive, a shield or a repair, but never destroy a robot outright.` });
  let ended = null, lastEx = 0;
  for (let ex = 1; ex <= EX; ex++) {
    lastEx = ex;
    // ten counts
    roster.forEach((p) => { const S = st[p.n]; if (S.immob && !S.out) { S.count++; if (S.count >= 2) { S.out = true; box[p.n].outEx = ex; box[p.n].status = `Counted out, exchange ${ex}`; log.push({ side: sideOf(p), type: "countout", player: p.n, text: `${p.n} cannot get moving and is counted out.` }); } } });
    if (!up("A").length || !up("B").length) { ended = !up("A").length && !up("B").length ? "both" : !up("A").length ? "B" : "A"; break; }
    // disqualifications
    roster.forEach((p) => { const S = st[p.n]; if (S.dqAt === ex && !S.out) { const c = markCatastrophe(box, p, EV_pick(BB_DQ)); S.out = true; box[p.n].status = "Disqualified"; box[p.n].outEx = ex; log.push({ side: sideOf(p), type: "catastrophe", player: p.n, text: `DISASTER. ${p.n} ${c.text}. That costs ${Math.abs(c.penalty)} fantasy points and the robot is done for the day.` }); } });
    EV_shuffle(roster.filter((p) => !st[p.n].out && !st[p.n].immob)).forEach((a) => {
      const A = st[a.n]; if (A.out || A.immob) return;
      const foes = up(sideOf(a) === "A" ? "B" : "A"); if (!foes.length) return;
      // super ability: once per robot, more likely when hurt
      if (A.sup && rnd() < 0.07 + (A.hull < 9 ? 0.15 : 0) + (A.armor <= 0 ? 0.05 : 0)) {
        A.sup = false; box[a.n].ability = 1; const s = EV_pick(BB_SUPER);
        if (s.k === "surge") A.surge = 3; else if (s.k === "shield") A.shield = 4; else if (s.k === "evade") A.evade = 3;
        else { const mx = { armor: 9, weapon: 6, drive: 8 }; const parts = ["armor", "weapon", "drive"].filter((k) => A[k] < mx[k]); const k = parts.length ? parts.sort((x, y) => A[x] - A[y])[0] : "hull"; if (k === "hull") A.hull = Math.min(16, A.hull + 3); else { A[k] = Math.min(mx[k], A[k] + 3); if (k === "drive" && A.immob) { A.immob = false; A.count = 0; } } }
        log.push({ side: sideOf(a), type: "ability", player: a.n, text: `${a.n} ${s.v}, using the one super ability for this fight.` });
      }
      const t = weightedPick(foes, (f) => 1 + 3 * (1 - st[f.n].hull / 16) + (st[f.n].armor <= 0 ? 1 : 0));
      const T = st[t.n], aq = EV_q(finalPerformance(a, EV_blend(weights, { str: 25, con: 10, dex: 30, wis: 10, int: 15, lck: 10 }, 0.35))), dp = finalPerformance(t, weights);
      const pHit = clamp(0.5 + (finalPerformance(a, weights) - dp) * 0.03 + (A.surge > 0 ? 0.15 : 0) - (T.evade > 0 ? 0.25 : 0), 0.18, 0.88);
      if (T.evade > 0) T.evade--; 
      if (rnd() >= pHit) { if (A.surge > 0) A.surge--; return; }
      let d = 1 + Math.floor(rnd() * (1.8 + 2.2 * aq)); if (A.surge > 0) { d += 1; A.surge--; }
      const weaponUp = A.weapon > 0; if (!weaponUp) d = Math.max(1, Math.round(d / 2));
      if (T.shield > 0) { const ab = Math.min(T.shield, d); T.shield -= ab; d -= ab; if (d <= 0) return; }
      const B = box[a.n]; B.hits += 1; if (weaponUp) B.fp += 3; B.fp += d; B.dmg += d; box[t.n].taken += d; dealt[sideOf(a)] += d;
      const parts = [["armor", T.armor > 0 ? 35 : 0], ["weapon", T.weapon > 0 ? 20 : 0], ["drive", T.drive > 0 ? 25 : 0], ["hull", 28]];
      const part = weightedPick(parts, (x) => x[1])[0];
      if (part === "hull") {
        T.hull -= d;
        if (T.hull <= 0) {
          T.hull = 0; T.out = true; B.kos += 1; B.fp += 10; const c = markCatastrophe(box, t, EV_pick(BB_KO)); box[t.n].status = `Knocked out, exchange ${ex}`; box[t.n].outEx = ex;
          log.push({ side: sideOf(a), type: "ko", player: a.n, victim: t.n, runFp: r1(B.fp), text: `Exchange ${ex}: KNOCKOUT. ${a.n} lands the finishing blow and ${t.n} ${c.text}. That is 10 points for ${a.n}, and ${Math.abs(c.penalty)} fantasy points lost for ${t.n}.` });
        }
      } else {
        const before = T[part]; T[part] = Math.max(0, T[part] - d); if (T[part] > 0 && d > before) T.hull -= 0;
        if (T[part] <= 0 && before > 0) {
          T.hull -= Math.max(0, d - before) * 0.5;
          if (part === "drive") { B.immob += 1; B.fp += 10; T.immob = true; T.count = 0; log.push({ side: sideOf(a), type: "immob", player: a.n, victim: t.n, runFp: r1(B.fp), text: `Exchange ${ex}: ${a.n} destroys the drive system on ${t.n}. ${t.n} is immobilized and the ten count begins. That is 10 points for ${a.n}.` }); }
          else { B.comps += 1; B.fp += 5; log.push({ side: sideOf(a), type: "component", player: a.n, victim: t.n, runFp: r1(B.fp), text: `Exchange ${ex}: ${a.n} rips off the ${BB_PART[part]} on ${t.n}, worth 5 points.` }); }
        }
      }
    });
    if (ex % Math.max(2, Math.round(EX / 4)) === 0 && ex < EX) log.push({ type: "clock", text: `${r1((ex * SECS) / 60)} minutes gone. {A} has ${standing("A")} robots still in it and {B} has ${standing("B")}. Damage so far is ${dealt.A} for {A} and ${dealt.B} for {B}.` });
  }
  // result
  let wt, byJudges = false;
  const left = { A: up("A").length, B: up("B").length };
  if (ended === "A" || ended === "B") wt = ended; else if (ended === "both") wt = dealt.A >= dealt.B ? "A" : "B";
  else if (!left.A || !left.B) wt = left.A ? "A" : "B";
  else {
    byJudges = true;
    const score = (s) => team[s].reduce((t, p) => t + box[p.n].dmg + 3 * box[p.n].comps + 6 * box[p.n].immob + 10 * box[p.n].kos, 0) + 4 * standing(s);
    const sa = score("A"), sb = score("B"); wt = sa === sb ? (dealt.A >= dealt.B ? "A" : "B") : sa > sb ? "A" : "B";
    log.push({ side: wt, type: "judges", text: `The buzzer sounds with both sides still fighting, and it goes to the judges. {${wt}} takes the decision, ${standing(wt)} robots standing to ${standing(wt === "A" ? "B" : "A")}.` });
    team[wt].forEach((p) => { box[p.n].fp += 10; box[p.n].judged = 1; });
  }
  roster.forEach((p) => { if (!box[p.n].status) box[p.n].status = st[p.n].immob ? "Immobilized" : "Still running"; });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB), o = wt === "A" ? "B" : "A";
  const mvp = [...roster].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  log.push({ side: wt, type: "finale", player: mvp.n, text: `That is the fight. {${wt}} wins${byJudges ? " on the judges cards" : " by taking out the other side"}, and ${mvp.n} was the star of the arena.` });
  const stats = (s) => [{ label: "Robots standing", value: `${standing(s)}/${team[s].length}` }, { label: "Damage dealt", value: dealt[s] }];
  return {
    box, log, winnerTeam: wt, scoreA: fa, scoreB: fb, champion: mvp.n,
    columns: [{ k: "dmg", label: "Damage", tip: "Damage points dealt, 1 each" }, { k: "hits", label: "Hits", tip: "Landed hits, 3 each with a working weapon" }, { k: "comps", label: "Comps", tip: "Components destroyed, 5 each" }, { k: "immob", label: "Immob", tip: "Immobilizations, 10 each (same as a knockout)" }, { k: "kos", label: "KOs", tip: "Knockouts, 10 each (same as an immobilization)" }, { k: "judged", label: "Judges", tip: "Won on the judges decision, 10" }, { k: "taken", label: "Taken", tip: "Damage absorbed" }, { k: "ability", label: "Super", tip: "Super ability used" }, { k: "status", label: "Status", tip: "How the robot finished" }, { k: "participation", label: "Part.", tip: "Participation points" }],
    teamStats: { A: stats("A"), B: stats("B") },
    resultLine: `${wt === "A" ? "{A}" : "{B}"} wins ${byJudges ? "on the judges decision" : "by taking out the other side"}, ${standing(wt)} robots standing to ${standing(o)}`,
    scoringKey: [{ label: "Damage, per point dealt", pts: 1 }, { label: "Weapon hit", pts: 3 }, { label: "Component destroyed", pts: 5 }, { label: "Knockout or immobilization", pts: 10 }, { label: "Judges decision match win, each teammate", pts: 10 }, { label: "Participation, everyone who plays", pts: 2 }, { label: "DQ or knocked out or catastrophe", pts: -3 }],
  };
}

// ---------- Chess Boxing: seven alternating rounds, chess boxing chess boxing chess boxing chess ----------
const CB_DQ = ["is disqualified for an illegal blow", "is disqualified for a flagrant foul at the board", "walks off in a rage and forfeits the match"];
const CB_CHESS = { str: 0, con: 5, dex: 0, wis: 40, int: 45, cha: 0, lck: 10 }, CB_BOX = { str: 30, con: 30, dex: 30, wis: 5, int: 0, cha: 0, lck: 5 };
function simChessBoxing(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA);
  const OPP = duration === "short" ? 3 : duration === "long" ? 6 : 4, EXB = duration === "short" ? 4 : duration === "long" ? 8 : 6;
  const wC = EV_blend(weights, CB_CHESS, 0.5), wB = EV_blend(weights, CB_BOX, 0.5);
  const box = newBox(roster, { caps: 0, checks: 0, blocks: 0, strikes: 0, kd: 0, kdTaken: 0, finish: 0, matchW: 0, matchL: 0, rounds: 0, how: "" });
  const log = [], A = EV_shuffle(teamA), B = EV_shuffle(teamB), n = Math.min(A.length, B.length), wins = { A: 0, B: 0 };
  log.push({ type: "intro", text: `Chess boxing! {A} and {B} send ${n} fighters each, one on one. Seven rounds that alternate chess, boxing, chess, boxing, chess, boxing, chess. Win by checkmate, by knockout, or by the referee decision. Super abilities can sharpen one chess decision or one boxing exchange, but never hand anyone an automatic mate or knockout.` });
  for (let m = 0; m < n; m++) {
    const x = A[m], y = B[m], f = [x, y], K = { [x.n]: { cap: 0, chk: 0, str: 0, kd: 0 }, [y.n]: { cap: 0, chk: 0, str: 0, kd: 0 } };
    const dqAt = {}; f.forEach((p) => { dqAt[p.n] = rnd() < catastropheChance(p, 1) * 0.6 ? 1 + Math.floor(rnd() * 7) : 0; });
    log.push({ type: "matchStart", text: `Match ${m + 1}: ${x.n} of {A} against ${y.n} of {B}.` });
    let winner = null, how = "", rd = 0;
    for (let r = 1; r <= 7 && !winner; r++) {
      rd = r;
      const dq = f.find((p) => dqAt[p.n] === r);
      if (dq) { const o = dq === x ? y : x, c = markCatastrophe(box, dq, EV_pick(CB_DQ)); winner = o; how = "DQ"; log.push({ side: sideOf(dq), type: "catastrophe", player: dq.n, victim: o.n, text: `Round ${r}: DISASTER. ${dq.n} ${c.text}. That costs ${Math.abs(c.penalty)} fantasy points and ${o.n} takes the match.` }); break; }
      if (r % 2 === 1) {
        // chess round
        const got = { [x.n]: { cap: 0, chk: 0 }, [y.n]: { cap: 0, chk: 0 } };
        const first = rnd() < 0.5 ? 0 : 1;
        for (let i = 0; i < OPP; i++) {
          const [p, q] = (i + first) % 2 === 0 ? [x, y] : [y, x], d = finalPerformance(p, wC) - finalPerformance(q, wC);
          if (rnd() < clamp(0.36 + d * 0.035, 0.1, 0.72)) { got[p.n].cap++; K[p.n].cap++; box[p.n].caps++; box[p.n].fp += 1; }
          if (rnd() < clamp(0.17 + d * 0.02, 0.04, 0.45)) { got[p.n].chk++; K[p.n].chk++; box[p.n].checks++; box[p.n].fp += 3; box[p.n].rounds += 0; log.push({ side: sideOf(p), type: "check", round: r, player: p.n, victim: q.n, runFp: r1(box[p.n].fp), text: `Round ${r}, chess: ${p.n} puts ${q.n} in check, worth 3 points.` }); }
        }
        log.push({ side: sideOf(x), type: "round", round: r, text: `Round ${r}, chess: ${x.n} captures ${got[x.n].cap} ${got[x.n].cap === 1 ? "piece" : "pieces"} and ${y.n} captures ${got[y.n].cap}. Material is ${K[x.n].cap} to ${K[y.n].cap} in the match.` });
        const lead = K[x.n].cap - K[y.n].cap, L = lead === 0 ? null : lead > 0 ? x : y, O = L === x ? y : x;
        if (L && (got[L.n].chk > 0 || r > 1)) {
          const pm = clamp(0.015 + 0.05 * Math.abs(lead) + 0.03 * ((r - 1) / 2) + 0.03 * Math.max(0, K[L.n].chk - K[O.n].chk), 0, 0.5);
          if (rnd() < pm) { winner = L; how = "checkmate"; box[L.n].finish++; box[L.n].fp += 20; log.push({ side: sideOf(L), type: "mate", round: r, player: L.n, victim: O.n, runFp: r1(box[L.n].fp), text: `Round ${r}, chess: CHECKMATE. ${L.n} traps the king of ${O.n} and the match is over. That is 20 points for ${L.n}.` }); }
        }
      } else {
        // boxing round
        const got = { [x.n]: { land: 0, blk: 0 }, [y.n]: { land: 0, blk: 0 } }; let kdLine = null;
        for (let i = 0; i < EXB && !winner; i++) {
          for (const [p, q] of (rnd() < 0.5 ? [[x, y], [y, x]] : [[y, x], [x, y]])) {
            if (winner) break;
            const d = finalPerformance(p, wB) - finalPerformance(q, wB);
            if (rnd() < clamp(0.42 + d * 0.04, 0.12, 0.82)) {
              got[p.n].land++; K[p.n].str++; box[p.n].strikes++; box[p.n].fp += 1;
              const pk = clamp(0.03 + 0.04 * EV_q(finalPerformance(p, wB)) + 0.03 * K[q.n].kd, 0.02, 0.2);
              if (rnd() < pk) {
                K[q.n].kd++; box[q.n].kdTaken++;
                const rise = clamp(0.82 - 0.2 * (K[q.n].kd - 1) - 0.25 * (K[q.n].kd >= 3 ? 1 : 0) + (q.co - 11) * 0.01, 0.12, 0.95);
                if (rnd() < rise) { box[p.n].kd++; box[p.n].fp += 8; log.push({ side: sideOf(p), type: "knockdown", round: r, player: p.n, victim: q.n, runFp: r1(box[p.n].fp), text: `Round ${r}, boxing: KNOCKDOWN. ${p.n} drops ${q.n}, who beats the count. That is 8 points for ${p.n}.` }); }
                else { winner = p; how = "KO"; box[p.n].finish++; box[p.n].fp += 20; log.push({ side: sideOf(p), type: "KO", round: r, player: p.n, victim: q.n, runFp: r1(box[p.n].fp), text: `Round ${r}, boxing: KNOCKOUT. ${p.n} puts ${q.n} down and the referee waves it off. That is 20 points for ${p.n}.` }); }
              }
            } else if (rnd() < 0.55) { got[q.n].blk++; box[q.n].blocks++; box[q.n].fp += 0.5; }
          }
        }
        if (!winner) log.push({ side: sideOf(x), type: "round", round: r, text: `Round ${r}, boxing: ${x.n} lands ${got[x.n].land} and blocks ${got[x.n].blk}, ${y.n} lands ${got[y.n].land} and blocks ${got[y.n].blk}.` });
      }
    }
    if (!winner) {
      const sc = (p, q) => 1 * K[p.n].cap + 2 * K[p.n].chk + 0.7 * K[p.n].str + 6 * K[p.n].kd - 6 * K[q.n].kd;
      const a = sc(x, y), b = sc(y, x); winner = a === b ? (finalPerformance(x, weights) >= finalPerformance(y, weights) ? x : y) : a > b ? x : y; how = "decision";
      log.push({ side: sideOf(winner), type: "decision", player: winner.n, text: `All seven rounds are done and it goes to the referee. ${winner.n} wins the decision over ${winner === x ? y.n : x.n}.` });
    }
    const loser = winner === x ? y : x; wins[sideOf(winner)]++;
    box[winner.n].matchW = 1; box[loser.n].matchL = 1; f.forEach((p) => { box[p.n].rounds = rd; box[p.n].how = winner === p ? `Won by ${how}` : `Lost by ${how}`; });
  }
  roster.forEach((p) => { if (!box[p.n].how) box[p.n].how = "Did not fight"; });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const wt = wins.A !== wins.B ? (wins.A > wins.B ? "A" : "B") : fa >= fb ? "A" : "B", o = wt === "A" ? "B" : "A";
  const mvp = [...roster].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  log.push({ side: wt, type: "finale", player: mvp.n, text: `That is the card. {${wt}} takes it ${wins[wt]} matches to ${wins[o]}, and ${mvp.n} was the standout.` });
  return {
    box, log, winnerTeam: wt, scoreA: fa, scoreB: fb, champion: mvp.n,
    columns: [{ k: "caps", label: "Caps", tip: "Chess pieces captured, 1 each" }, { k: "checks", label: "Checks", tip: "Checks, 3 each" }, { k: "blocks", label: "Blocks", tip: "Punches blocked, half a point each" }, { k: "strikes", label: "Strikes", tip: "Boxing strikes landed, 1 each" }, { k: "kd", label: "KD", tip: "Knockdowns, 8 each" }, { k: "finish", label: "Finish", tip: "Checkmate or knockout, 20" }, { k: "matchW", label: "W", tip: "Match won" }, { k: "how", label: "Result", tip: "How the match ended" }, { k: "participation", label: "Part.", tip: "Participation points" }],
    teamStats: { A: [{ label: "Matches won", value: wins.A }], B: [{ label: "Matches won", value: wins.B }] },
    resultLine: `${wt === "A" ? "{A}" : "{B}"} wins the card, ${wins[wt]} matches to ${wins[o]}`,
    scoringKey: [{ label: "Chess piece captured", pts: 1 }, { label: "Check", pts: 3 }, { label: "Punch block", pts: 0.5 }, { label: "Boxing strike", pts: 1 }, { label: "Knockdown", pts: 8 }, { label: "Checkmate or KO", pts: 20 }, { label: "Participation, everyone who plays", pts: "1.0-3.0" }, { label: "Catastrophe, DQ or disaster", pts: "-5 to -14" }],
  };
}

// ---------- American Gladiators: Assault, Joust, Powerball, Pyramid, then the Eliminator ----------
const AG_ROUNDS = [
  { name: "Assault", w: { str: 10, con: 10, dex: 35, wis: 10, int: 15, cha: 0, lck: 20 }, verb: "dodges the cannon fire and lands shots on the gladiator" },
  { name: "Joust", w: { str: 35, con: 25, dex: 20, wis: 5, int: 5, cha: 0, lck: 10 }, verb: "swings the pugil stick from the pedestal" },
  { name: "Powerball", w: { str: 20, con: 25, dex: 25, wis: 10, int: 10, cha: 0, lck: 10 }, verb: "fights through the defenders to the goal" },
  { name: "Pyramid", w: { str: 30, con: 20, dex: 30, wis: 5, int: 5, cha: 0, lck: 10 }, verb: "scrambles up the ramps past the gladiator" },
  { name: "The Eliminator", w: { str: 20, con: 35, dex: 25, wis: 5, int: 5, cha: 0, lck: 10 }, verb: "runs the course" },
];
const AG_GLADS = ["Crusher", "Volt", "Ironclad", "Phoenix", "Cobra", "Maverick", "Havoc", "Siren", "Warhawk", "Blitz", "Titan Jane", "Hammer"];
const AG_OBS = ["the hang tough rings", "the wall climb", "the tire run", "the sky track", "the tight rope", "the crawl tunnel", "the cargo net", "the power line", "the treadmill", "the zip line"];
const AG_CAT = ["is hurled off the platform and carried out", "suffers a hard fall and cannot continue", "is knocked cold by a gladiator and pulled from the arena"];
function agAssign(players, ws, rng) {
  const n = players.length, cost = players.map((p) => ws.map((w) => computeBER(p, w))), weight = ws.map((_, i) => (i === ws.length - 1 ? 1.6 : 1));
  const perms = []; const go = (cur, used) => { if (cur.length === n) { perms.push([...cur]); return; } for (let i = 0; i < n; i++) if (!used.has(i)) { used.add(i); cur.push(i); go(cur, used); cur.pop(); used.delete(i); } };
  go([], new Set());
  const scored = perms.map((pm) => ({ pm, s: pm.reduce((t, ev, pi) => t + cost[pi][ev] * weight[ev], 0) })).sort((a, b) => b.s - a.s);
  const pick = rng() < 0.7 ? 0 : Math.floor(rng() * Math.min(6, scored.length));
  return scored[pick].pm; // pm[playerIdx] = round index
}
function simAmericanGladiators(teamA, teamB, weights, duration) {
  const AG_OBS_N = { Assault: 3, Joust: 2, Powerball: 3, Pyramid: 3 };
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA);
  const n = Math.min(teamA.length, teamB.length, AG_ROUNDS.length), rounds = AG_ROUNDS.slice(0, n);
  const wr = rounds.map((r) => EV_blend(weights, r.w, 0.5));
  const OB = duration === "short" ? 6 : duration === "long" ? 10 : 8;
  const box = newBox(roster, { round: "", gladiator: 0, evWin: 0, obstacles: 0, finish: 0, fastest: 0, time: 0, status: "" });
  const log = [], wins = { A: 0, B: 0 };
  const permA = agAssign(teamA.slice(0, n), wr, rnd), permB = agAssign(teamB.slice(0, n), wr, rnd);
  const at = (team, perm, ri) => team[perm.indexOf(ri)];
  log.push({ type: "intro", text: `American Gladiators! {A} and {B} each send ${n} contestants into the arena for ${n} head to head events: ${rounds.map((r) => r.name).join(", ")}. Each contestant gets one event, and the team captains choose who goes where. Beat the arena gladiator for eight points, win your head to head for one, clear obstacles for three points each in every event, and in the Eliminator fifteen for finishing and ten for the fastest time.` });
  log.push({ side: "A", type: "lineup", text: `{A} lineup: ${rounds.map((r, i) => `${r.name}, ${at(teamA, permA, i).n}`).join(". ")}.` });
  log.push({ side: "B", type: "lineup", text: `{B} lineup: ${rounds.map((r, i) => `${r.name}, ${at(teamB, permB, i).n}`).join(". ")}.` });
  roster.forEach((p) => { const idx = (teamA.includes(p) ? permA : permB)[(teamA.includes(p) ? teamA : teamB).indexOf(p)]; if (idx != null) box[p.n].round = rounds[idx] ? rounds[idx].name : ""; });
  rounds.forEach((R, ri) => {
    const a = at(teamA, permA, ri), b = at(teamB, permB, ri), isElim = ri === n - 1 && R.name === "The Eliminator";
    if (!isElim) {
      const g = AG_GLADS[(ri * 3 + Math.floor(rnd() * 3)) % AG_GLADS.length], G = 11.2 + ri * 0.4 + (duration === "long" ? 0.5 : 0);
      const res = {};
      [a, b].forEach((p) => {
        const perf = finalPerformance(p, wr[ri]);
        res[p.n] = { perf, beat: rnd() < clamp(0.5 + (perf - G) * 0.07, 0.12, 0.88), cat: rnd() < catastropheChance(p, 2) };
      });
      [a, b].forEach((p) => { if (res[p.n].cat) return; const K = AG_OBS_N[R.name] || 0; let got = 0; for (let i = 0; i < K; i++) { if (rnd() < clamp(0.62 + (res[p.n].perf - 11) * 0.05 - i * 0.05, 0.25, 0.92)) { got++; box[p.n].obstacles++; box[p.n].fp += 3; } } if (K) log.push({ side: sideOf(p), type: "obstacles", player: p.n, round: ri + 1, text: `${R.name}: ${p.n} clears ${got} of ${K} obstacles, worth ${got * 3} points.` }); });
      const cats = [a, b].filter((p) => res[p.n].cat);
      let w;
      if (cats.length === 1) w = cats[0] === a ? b : a; else if (cats.length === 2) w = res[a.n].perf >= res[b.n].perf ? a : b;
      else if (res[a.n].beat !== res[b.n].beat) w = res[a.n].beat ? a : b; else w = res[a.n].perf >= res[b.n].perf ? a : b;
      [a, b].forEach((p) => {
        if (res[p.n].cat) { const c = markCatastrophe(box, p, EV_pick(AG_CAT)); box[p.n].status = "Injured"; log.push({ side: sideOf(p), type: "catastrophe", player: p.n, round: ri + 1, text: `${R.name}: DISASTER. ${p.n} ${c.text} against ${g}. That costs ${Math.abs(c.penalty)} fantasy points.` }); }
        else if (res[p.n].beat) { box[p.n].gladiator = 1; box[p.n].fp += 8; log.push({ side: sideOf(p), type: "gladiator", player: p.n, victim: g, round: ri + 1, runFp: r1(box[p.n].fp), text: `${R.name}: ${p.n} ${R.verb} and defeats ${g}. That is 8 points.` }); }
        else log.push({ side: sideOf(p), type: "gladLoss", player: p.n, round: ri + 1, text: `${R.name}: ${p.n} ${R.verb} but ${g} holds on and survives.` });
      });
      box[w.n].evWin = 1; box[w.n].fp += 1; wins[sideOf(w)]++;
      log.push({ side: sideOf(w), type: "eventWin", player: w.n, victim: w === a ? b.n : a.n, round: ri + 1, text: `${R.name} goes to ${w.n} of {${sideOf(w)}} over ${w === a ? b.n : a.n}, worth 1 point. The tally is ${wins.A} to ${wins.B}.` });
      [a, b].forEach((p) => { box[p.n].status = box[p.n].status || "Competed"; });
    } else {
      // Eliminator: head start for the team that is ahead, obstacles, one retry, a fall ends the run
      const lead = a.n && fpSum(box, teamA) - fpSum(box, teamB), head = clamp(Math.abs(lead) * 0.6, 0, 8);
      const delay = { [a.n]: lead < 0 ? head : 0, [b.n]: lead > 0 ? head : 0 };
      log.push({ type: "round", round: ri + 1, text: `The Eliminator. ${OB} obstacles, ${lead === 0 ? "level start" : `{${lead > 0 ? "A" : "B"}} starts ${r1(head)} seconds ahead`}. ${a.n} of {A} against ${b.n} of {B}.` });
      const run = {};
      [a, b].forEach((p) => {
        let t = 0, cleared = 0, fell = null, cat = false;
        if (rnd() < catastropheChance(p, 2)) { cat = true; }
        for (let i = 0; i < OB && !fell && !cat; i++) {
          const need = 0.64 + (finalPerformance(p, wr[ri]) - 11) * 0.05 - i * 0.012;
          let ok = rnd() < clamp(need, 0.3, 0.96); t += 5 + rnd() * 5 + (10 - clamp(p.dx, 2, 20) * 0.3);
          if (!ok) { t += 10; ok = rnd() < clamp(need - 0.15, 0.2, 0.9); if (!ok) { fell = AG_OBS[i % AG_OBS.length]; break; } }
          cleared++; box[p.n].obstacles++; box[p.n].fp += 3;
        }
        run[p.n] = { t, cleared, fell, cat, done: !fell && !cat && cleared === OB };
        box[p.n].time = r1(t);
        if (cat) { const c = markCatastrophe(box, p, EV_pick(AG_CAT)); box[p.n].status = "Injured"; log.push({ side: sideOf(p), type: "catastrophe", player: p.n, text: `The Eliminator: DISASTER. ${p.n} ${c.text}. That costs ${Math.abs(c.penalty)} fantasy points.` }); }
        else if (fell) { box[p.n].status = `Fell at ${fell}`; log.push({ side: sideOf(p), type: "fall", player: p.n, text: `The Eliminator: ${p.n} clears ${cleared} ${cleared === 1 ? "obstacle" : "obstacles"}, worth ${cleared * 3} points, and then falls at ${fell}.` }); }
        else { box[p.n].finish = 1; box[p.n].fp += 15; box[p.n].status = "Finished"; log.push({ side: sideOf(p), type: "finish", player: p.n, runFp: r1(box[p.n].fp), text: `The Eliminator: ${p.n} clears all ${OB} obstacles and crosses the line in ${r1(t)} seconds. That is 15 points for finishing plus ${OB * 3} for the obstacles.` }); }
      });
      const fin = [a, b].filter((p) => run[p.n].done);
      let w;
      if (fin.length === 2) { w = run[a.n].t + delay[a.n] <= run[b.n].t + delay[b.n] ? a : b; const fast = run[a.n].t <= run[b.n].t ? a : b; box[fast.n].fastest = 1; box[fast.n].fp += 10; log.push({ side: sideOf(fast), type: "fastest", player: fast.n, text: `${fast.n} posts the fastest time on the course, ${r1(run[fast.n].t)} seconds. That is 10 points.` }); }
      else if (fin.length === 1) { w = fin[0]; box[w.n].fastest = 1; box[w.n].fp += 10; log.push({ side: sideOf(w), type: "fastest", player: w.n, text: `${w.n} is the only one to finish, so the fastest time is theirs at ${r1(run[w.n].t)} seconds. That is 10 points.` }); }
      else { const sc = (p) => (run[p.n].cat ? -1 : run[p.n].cleared); w = sc(a) === sc(b) ? (run[a.n].t <= run[b.n].t ? a : b) : sc(a) > sc(b) ? a : b; }
      box[w.n].evWin = 1; box[w.n].fp += 1; wins[sideOf(w)]++;
      log.push({ side: sideOf(w), type: "eventWin", player: w.n, round: ri + 1, text: `The Eliminator goes to ${w.n} of {${sideOf(w)}}, worth 1 point.` });
    }
  });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const wt = wins.A !== wins.B ? (wins.A > wins.B ? "A" : "B") : fa >= fb ? "A" : "B", o = wt === "A" ? "B" : "A";
  const mvp = [...roster].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  log.push({ side: wt, type: "finale", player: mvp.n, text: `That is the gauntlet. {${wt}} wins ${wins[wt]} events to ${wins[o]}, and ${mvp.n} was the standout.` });
  return {
    box, log, winnerTeam: wt, scoreA: fa, scoreB: fb, champion: mvp.n,
    columns: [{ k: "round", label: "Event", tip: "The event this contestant was sent into" }, { k: "gladiator", label: "Glad.", tip: "Gladiator defeated, 8" }, { k: "evWin", label: "Won", tip: "Event won, 1" }, { k: "obstacles", label: "Obst.", tip: "Obstacles cleared, 3 each, in every event" }, { k: "finish", label: "Finish", tip: "Finished the Eliminator, 15" }, { k: "fastest", label: "Fast", tip: "Fastest Eliminator time, 10" }, { k: "time", label: "Time", tip: "Eliminator run time in seconds" }, { k: "status", label: "Status", tip: "How the contestant finished" }, { k: "participation", label: "Part.", tip: "Participation points" }],
    teamStats: { A: [{ label: "Events won", value: wins.A }], B: [{ label: "Events won", value: wins.B }] },
    resultLine: `${wt === "A" ? "{A}" : "{B}"} wins the gauntlet, ${wins[wt]} events to ${wins[o]}`,
    scoringKey: [{ label: "Obstacle cleared", pts: 3 }, { label: "Event won", pts: 1 }, { label: "Gladiator defeated", pts: 8 }, { label: "Finish", pts: 15 }, { label: "Fastest time", pts: 10 }, { label: "Participation, everyone who plays", pts: "1.0-3.0" }, { label: "Catastrophe, injury or disaster", pts: "-5 maximum" }],
  };
}


// ---------- Corn Hole: 2-on-2 doubles, best of three games to 21 win by 2, three matches a side ----------
function simCornHole(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA);
  const box = newBox(roster, { bags: 0, woody: 0, hole: 0, miss: 0, gameW: 0, gameL: 0, matchW: 0, matchL: 0, rerolls: 0 });
  const log = [], used = {};
  const sa = EV_shuffle(teamA), sb = EV_shuffle(teamB);
  const nMatch = Math.floor(Math.min(sa.length, sb.length) / 2);
  const BAD = ["tweaks a shoulder on the backswing and cannot throw", "slips on the pitcher's box and rolls an ankle", "launches a bag into the crowd and is ejected for a flagrant foul"];
  const throwBag = (p) => {
    const perf = finalPerformance(p, weights), s = (perf - 11) / 5;
    const pHole = Math.max(0.04, Math.min(0.5, 0.2 + 0.1 * s)), pBoard = Math.max(0.15, Math.min(0.6, 0.4 + 0.06 * s));
    const r = rnd();
    return r < pHole ? 3 : r < pHole + pBoard ? 1 : 0;
  };
  let mw = { A: 0, B: 0 };
  log.push({ type: "intro", text: `Corn hole! {A} and {B} each send ${sa.length} players, paired into ${nMatch} doubles teams a side. Every match is best of three games, each game to 21 and win by 2, and the team with the most match wins takes the event.` });
  for (let m = 0; m < nMatch; m++) {
    const A = [sa[2 * m], sa[2 * m + 1]], B = [sb[2 * m], sb[2 * m + 1]];
    const out = {}; [...A, ...B].forEach((p) => { if (rnd() < catastropheChance(p, 3)) out[p.n] = true; });
    log.push({ type: "matchStart", match: m + 1, text: `Match ${m + 1}: ${A[0].n} and ${A[1].n} for {A}, against ${B[0].n} and ${B[1].n} for {B}.` });
    let gA = 0, gB = 0, g = 0;
    while (gA < 2 && gB < 2 && g < 3) {
      g++;
      let sA = 0, sB = 0, round = 0;
      while (!((sA >= 21 || sB >= 21) && Math.abs(sA - sB) >= 2) && round < 40) {
        round++;
        let ptsA = 0, ptsB = 0;
        for (let t = 0; t < 4; t++) {
          [[A, "A"], [B, "B"]].forEach(([pair, side]) => pair.forEach((p, i) => {
            const b = box[p.n];
            if (out[p.n]) {
              if (!b.catastrophe) { const c = markCatastrophe(box, p, BAD[Math.floor(rnd() * BAD.length)]); if (c) log.push({ side: sideOf(p), type: "catastrophe", match: m + 1, player: p.n, text: `Match ${m + 1}, game ${g}: DISASTER. ${p.n} ${c.text}. That costs ${Math.abs(c.penalty)} fantasy points and the partner has to throw alone.` }); }
              return;
            }
            if (p !== (out[pair[t % 2].n] ? pair[1 - (t % 2)] : pair[t % 2])) return;
            const partnerOut = 1;
            for (let rep2 = 0; rep2 < partnerOut; rep2++) {
            let v = throwBag(p);
            if (v === 0 && !used[p.n] && Math.abs(sA - sB) <= 8 && rnd() < 0.5) { used[p.n] = 1; v = throwBag(p); b.rerolls += 1; if (v > 0) log.push({ side: sideOf(p), type: "reroll", match: m + 1, player: p.n, text: `Match ${m + 1}, game ${g}: ${p.n} uses a super ability reroll and turns a miss into ${v === 3 ? "a cornhole" : "a woody"}.` }); }
            b.bags += 1;
            if (v === 3) { b.hole += 1; b.fp += 3; } else if (v === 1) { b.woody += 1; b.fp += 1; } else b.miss += 1;
            if (side === "A") ptsA += v; else ptsB += v;
            }
          }));
        }
        let net = ptsA - ptsB;
        if (net > 0) sA += net; else if (net < 0) sB += -net;
        if (Math.abs(net) >= 9) log.push({ type: "bigRound", match: m + 1, side: net > 0 ? "A" : "B", text: `Match ${m + 1}, game ${g}: a huge round, ${Math.abs(net)} points for {${net > 0 ? "A" : "B"}}. It is ${sA} to ${sB}.` });
      }
      const wA = sA > sB, W = wA ? A : B, L = wA ? B : A;
      if (wA) gA++; else gB++;
      W.forEach((p) => { box[p.n].gameW += 1; box[p.n].fp += 5; }); L.forEach((p) => { box[p.n].gameL += 1; });
      log.push({ side: wA ? "A" : "B", type: "gameWin", match: m + 1, game: g, text: `Match ${m + 1}, game ${g} goes to ${W[0].n} and ${W[1].n} of {${wA ? "A" : "B"}}, ${Math.max(sA, sB)} to ${Math.min(sA, sB)}.` });
    }
    const wA = gA > gB, W = wA ? A : B, L = wA ? B : A;
    W.forEach((p) => { box[p.n].matchW += 1; box[p.n].fp += 5; }); L.forEach((p) => { box[p.n].matchL += 1; });
    mw[wA ? "A" : "B"] += 1;
    log.push({ side: wA ? "A" : "B", type: "matchWin", match: m + 1, text: `Match ${m + 1} is won by ${W[0].n} and ${W[1].n} of {${wA ? "A" : "B"}}, ${Math.max(gA, gB)} games to ${Math.min(gA, gB)}. Match wins: {A} ${mw.A}, {B} ${mw.B}.` });
  }
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const wt = mw.A !== mw.B ? (mw.A > mw.B ? "A" : "B") : (fa >= fb ? "A" : "B");
  const winners = (wt === "A" ? sa : sb), champion = [...winners].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  log.push({ side: wt, type: "finale", player: champion.n, text: `That is the event. {${wt}} wins ${wt === "A" ? mw.A : mw.B} matches to ${wt === "A" ? mw.B : mw.A}, and ${champion.n} is the best thrower on the day.` });
  const stats = (s) => [{ label: "Match wins", value: mw[s] }, { label: "Holes", value: (s === "A" ? teamA : teamB).reduce((t, p) => t + box[p.n].hole, 0) }, { label: "Woodies", value: (s === "A" ? teamA : teamB).reduce((t, p) => t + box[p.n].woody, 0) }];
  return {
    box, log, winnerTeam: wt, scoreA: fa, scoreB: fb, champion: champion.n,
    columns: [{ k: "hole", label: "Holes", tip: "Bags through the hole, 3 each" }, { k: "woody", label: "Woodies", tip: "Bags that stay on the board, 1 each" }, { k: "miss", label: "Misses", tip: "Bags that miss the board" }, { k: "gameW", label: "Game W", tip: "Games won, 5 each" }, { k: "matchW", label: "Match W", tip: "Matches won, 5 each" }, { k: "rerolls", label: "Rerolls", tip: "Super ability rerolls used" }],
    teamStats: { A: stats("A"), B: stats("B") },
    resultLine: `${wt === "A" ? "{A}" : "{B}"} wins the corn hole event ${mw[wt]} matches to ${mw[wt === "A" ? "B" : "A"]}`,
    scoringKey: [{ label: "Woody, bag stays on the board", pts: 1 }, { label: "Cornhole, bag through the hole", pts: 3 }, { label: "Game win", pts: 5 }, { label: "Match win", pts: 5 }, { label: "Participation, everyone who plays", pts: 3 }, { label: "Catastrophe, injury or ejection", pts: -3 }],
  };
}

// ---------- Haunted House Gauntlet: a night of objectives, ghost touches, and the safe house ----------
function simHauntedHouse(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA), team = { A: teamA, B: teamB };
  const STEPS = 12, MIN = 120;
  const box = newBox(roster, { clues: 0, objectives: 0, scares: 0, rooms: 0, artifacts: 0, frights: 0, status: "" });
  const log = [];
  const H = { A: { power: 0, clues: 0, rooms: 0, art: 0, safe: false, powerOn: false, solved: false, cleared: false, collected: false }, B: { power: 0, clues: 0, rooms: 0, art: 0, safe: false, powerOn: false, solved: false, cleared: false, collected: false } };
  const NEED = { power: 5, clues: 6, rooms: 5, art: 4 };
  const ps = {}; roster.forEach((p) => { ps[p.n] = { away: 0, frights: 0, gone: false, sup: true, order: EV_shuffle(["power", "clues", "rooms", "art"]) }; });
  const GHOSTS = ["a howling specter", "a grinning poltergeist", "a pale figure in the hallway", "a cold hand from the wall", "a screaming apparition"];
  const CAT = ["falls through a rotted floor and has to be carried out", "is locked in a cellar by a slamming door and is out for the night", "breaks an ankle on the stairs"];
  const roll = (p) => { const perf = finalPerformance(p, weights); return Math.max(0.06, Math.min(0.6, 0.27 + 0.03 * (perf - 10))); };
  log.push({ type: "intro", text: `Haunted house gauntlet! {A} and {B} each send ${teamA.length} into their own haunted house for a twenty-four hour night, midnight to midnight. Turn on the power, solve the murder mystery, clear the supernatural disturbances, recover the artifacts, find the safe house, and stay the whole night. A ghost touch means fear, and a frightened contestant has to go back to the safe house for five minutes.` });
  ["A", "B"].forEach((s) => team[s].forEach((p) => { if (rnd() < catastropheChance(p, 1) * 1.2) ps[p.n].catAt = 1 + Math.floor(rnd() * STEPS); }));
  const objDone = (s, p, label, pts) => { box[p.n].objectives += 1; box[p.n].fp += pts; log.push({ side: s, type: "objective", step: 0, player: p.n, text: label }); };
  for (let step = 1; step <= STEPS; step++) {
    const clock = step * MIN;
    ["A", "B"].forEach((s) => {
      const h = H[s];
      EV_shuffle(team[s]).forEach((p) => {
        const st = ps[p.n], b = box[p.n];
        if (st.gone) return;
        if (st.catAt === step) {
          const c = markCatastrophe(box, p, CAT[Math.floor(rnd() * CAT.length)]); st.gone = true; b.status = "Out";
          if (c) log.push({ side: s, type: "catastrophe", step, player: p.n, text: `Hour ${clock / 60}: DISASTER. ${p.n} ${c.text}. That costs ${Math.abs(c.penalty)} fantasy points.` });
          return;
        }
        if (st.away > 0) { st.away -= 1; return; }
        // ghost encounter
        if (rnd() < (h.powerOn ? 0.36 : 0.48)) {
          const g = GHOSTS[Math.floor(rnd() * GHOSTS.length)];
          const resist = Math.max(0.12, Math.min(0.85, 0.42 + 0.05 * (finalPerformance(p, weights) - 11)));
          if (rnd() < resist) { b.scares += 1; log.push({ side: s, type: "scareResisted", step, player: p.n, text: `Hour ${clock / 60}: ${p.n} stares down ${g} and resists the scare.` }); }
          else if (st.sup && rnd() < 0.5) { st.sup = false; b.scares += 1; log.push({ side: s, type: "ability", step, player: p.n, text: `Hour ${clock / 60}: ${p.n} is touched by ${g} but uses a super ability to shake off the fear.` }); }
          else {
            b.frights += 1; b.fp -= 2; st.frights += 1; st.away = h.safe ? 1 : 2;
            if (st.frights >= 3) { st.gone = true; b.status = "Abandoned"; log.push({ side: s, type: "abandon", step, player: p.n, text: `Hour ${clock / 60}: ${g} gets ${p.n} for the third time. ${p.n} is frightened, loses it, and leaves the house for good.` }); }
            else log.push({ side: s, type: "frightened", step, player: p.n, text: `Hour ${clock / 60}: ${g} touches ${p.n}, who is frightened and has to return to the safe house for five minutes. That is ${st.frights === 1 ? "the first" : "the second"} fright.` });
            return;
          }
        }
        // work on a task
        let task = !h.safe ? "safe" : st.order.find((k) => !(k === "power" && h.powerOn) && !(k === "rooms" && h.cleared) && true);
        if (!task) return;
        if (rnd() >= roll(p)) return;
        if (task === "safe") { h.safe = true; objDone(s, p, `Hour ${clock / 60}: ${p.n} locates the safe house for {${s}}.`, 5); log[log.length - 1].type = "safehouse"; }
        else if (task === "power") { h.power += 1; if (h.power >= NEED.power) { h.powerOn = true; objDone(s, p, `Hour ${clock / 60}: ${p.n} gets the power source running for {${s}}, and the house gets a little less scary.`, 5); } }
        else if (task === "clues") { h.clues += 1; b.clues += 1; b.fp += 1; if (h.clues >= NEED.clues && !h.solved) { h.solved = true; objDone(s, p, `Hour ${clock / 60}: ${p.n} puts the last clue together and solves the murder mystery for {${s}}.`, 5); } }
        else if (task === "rooms") { h.rooms += 1; b.rooms += 1; b.fp += 5; if (h.rooms < NEED.rooms) log.push({ side: s, type: "roomCleared", step, player: p.n, text: `Hour ${clock / 60}: ${p.n} clears a room of supernatural disturbances. {${s}} has cleared ${h.rooms}.` }); if (h.rooms >= NEED.rooms) { h.cleared = true; objDone(s, p, `Hour ${clock / 60}: ${p.n} clears the last room, so {${s}} has the whole area clear.`, 5); } }
        else if (task === "art") { h.art += 1; b.artifacts += 1; if (h.art < NEED.art) log.push({ side: s, type: "artifact", step, player: p.n, text: `Hour ${clock / 60}: ${p.n} recovers an artifact, number ${h.art} for {${s}}.` }); if (h.art === NEED.art) { h.collected = true; objDone(s, p, `Hour ${clock / 60}: ${p.n} recovers the last artifact for {${s}}.`, 5); } }
      });
    });
  }
  const surv = { A: [], B: [] };
  ["A", "B"].forEach((s) => team[s].forEach((p) => { const st = ps[p.n], b = box[p.n]; if (!st.gone) { b.fp += 15; b.status = "Survived"; surv[s].push(p); log.push({ side: s, type: "survive", player: p.n, text: `${p.n} stays the whole night and survives for {${s}}.` }); } }));
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const art = (s) => H[s].art;
  let wt = surv.A.length !== surv.B.length ? (surv.A.length > surv.B.length ? "A" : "B") : art("A") !== art("B") ? (art("A") > art("B") ? "A" : "B") : (fa >= fb ? "A" : "B");
  const viaTie = surv.A.length === surv.B.length;
  const champion = [...team[wt]].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  log.push({ side: wt, type: "finale", player: champion.n, text: `Dawn breaks. {A} has ${surv.A.length} survivors and {B} has ${surv.B.length}. ${viaTie ? `The tie goes to the team with more artifacts, ${art("A")} to ${art("B")}, so ` : ""}{${wt}} wins the night, and ${champion.n} is the standout.` });
  const stats = (s) => [{ label: "Survivors", value: `${surv[s].length}/${team[s].length}` }, { label: "Artifacts", value: art(s) }, { label: "Rooms cleared", value: H[s].rooms }];
  return {
    box, log, winnerTeam: wt, scoreA: fa, scoreB: fb, champion: champion.n,
    columns: [{ k: "clues", label: "Clues", tip: "Clues found, 1 each, no cap" }, { k: "objectives", label: "Objectives", tip: "Objectives completed, 5 each" }, { k: "rooms", label: "Rooms", tip: "Rooms cleared, 5 each" }, { k: "scares", label: "Resisted", tip: "Scares resisted, no points" }, { k: "frights", label: "Frights", tip: "Times frightened, minus 2 each" }, { k: "artifacts", label: "Artifacts", tip: "Artifacts recovered, the tiebreaker" }, { k: "status", label: "Night" }],
    teamStats: { A: stats("A"), B: stats("B") },
    resultLine: `${wt === "A" ? "{A}" : "{B}"} wins the night with ${surv[wt].length} survivors to ${surv[wt === "A" ? "B" : "A"].length}`,
    scoringKey: [{ label: "Clue found", pts: 1 }, { label: "Objective complete", pts: 5 }, { label: "Scare resisted (no points)", pts: 0 }, { label: "Room cleared", pts: 5 }, { label: "Stays the whole night", pts: 15 }, { label: "Frightened", pts: -2 }, { label: "Participation, everyone who plays", pts: 3 }, { label: "Catastrophe, hurt or locked in", pts: -3 }],
  };
}


// ---------- Baseball: nine innings, a starter, a middle reliever and a closer, batting and pitching points ----------
const BB_HIT_W = { str: 10, con: 5, dex: 25, wis: 20, int: 20, cha: 0, lck: 20 };
const BB_PIT_W = { str: 20, con: 25, dex: 25, wis: 15, int: 0, cha: 0, lck: 15 };
function simBaseball(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], sideOf = sideOfFn(teamA);
  const team = { A: teamA, B: teamB };
  const box = newBox(roster, { role: "", hitsB: 0, hr: 0, rbi: 0, runs: 0, bbB: 0, sb: 0, kB: 0, outsP: 0, ipText: "0.0", kP: 0, hA: 0, bbP: 0, er: 0, w: 0, l: 0, sv: 0, errors: 0 });
  const log = [];
  const unearned = new Set(), injuryInning = {};
  const SP = {}, RP = {}, CP = {}, lineup = {}, pit = {}, lineIdx = { A: 0, B: 0 }, runs = { A: 0, B: 0 };
  ["A", "B"].forEach((s) => {
    const byPitch = [...team[s]].sort((x, y) => computeBER(y, BB_PIT_W) - computeBER(x, BB_PIT_W));
    SP[s] = byPitch[0]; CP[s] = byPitch[1]; RP[s] = byPitch[2];
    const starters = team[s].filter((p) => p !== RP[s] && p !== CP[s]);
    lineup[s] = starters.sort((x, y) => computeBER(y, BB_HIT_W) - computeBER(x, BB_HIT_W));
    box[SP[s].n].role = "SP"; box[RP[s].n].role = "RP"; box[CP[s].n].role = "CP";
    starters.forEach((p) => { if (!box[p.n].role) box[p.n].role = "Batter"; });
    const spLimit = Math.max(4, Math.min(7, Math.round(5 + (computeBER(SP[s], BB_PIT_W) - 11) / 3 + rnd() * 1.5 - 0.5)));
    pit[s] = { cur: SP[s], spLimit, spER: 0, rpER: 0 };
  });
  roster.forEach((p) => { if (rnd() < catastropheChance(p, 1) * 0.5) injuryInning[p.n] = 1 + Math.floor(rnd() * 9); });
  const addPts = (p, v) => { box[p.n].fp += v; };
  const score = (s, runner, batter, bases, creditBatter) => {
    const bat = s; const field = bat === "A" ? "B" : "A";
    runs[bat] += 1; box[runner.n].runs += 1; addPts(runner, 1);
    const P = pit[field].cur;
    if (!unearned.has(runner.n)) { box[P.n].er += 1; addPts(P, -2); if (P === SP[field]) pit[field].spER += 1; else if (P === RP[field]) pit[field].rpER += 1; }
    if (creditBatter && batter) { box[batter.n].rbi += 1; addPts(batter, 1); }
  };
  const addOut = (field) => { const P = pit[field].cur; box[P.n].outsP += 1; addPts(P, 1); };
  const pitch = (field, inning) => {
    const P = pit[field];
    let want;
    if (inning <= P.spLimit && P.spER < 5) want = SP[field];
    else if (inning <= 8 && P.rpER < 3) want = RP[field];
    else want = CP[field];
    if (want !== P.cur) {
      const from = P.cur === SP[field] ? "starter" : P.cur === RP[field] ? "reliever" : "closer";
      P.cur = want;
      const to = want === SP[field] ? "starter" : want === RP[field] ? "reliever" : "closer";
      if (inning > 1) log.push({ side: field, type: "pitchingChange", text: `Inning ${inning}: ${field === "A" ? "{A}" : "{B}"} brings in ${want.n}, the ${to}, for ${from === "starter" ? SP[field].n : (from === "reliever" ? RP[field].n : CP[field].n)}.` });
    }
    return P.cur;
  };
  log.push({ type: "intro", text: `Baseball! {A} and {B} each send 11 players: nine starters, a middle reliever and a closer. Nine innings, no ties. Starters pitch until they tire, the reliever covers the middle innings, and the closer finishes it.` });

  // one half-inning: batS bats against the fielding team's pitchers
  const half = (batS, inning) => {
    const field = batS === "A" ? "B" : "A";
    roster.forEach((p) => { if (injuryInning[p.n] === inning && !box[p.n].catastrophe) { const c = markCatastrophe(box, p, "pulls up hurt and plays on, a minor injury", 1); if (c) log.push({ side: sideOf(p), type: "catastrophe", inning, player: p.n, text: `Inning ${inning}: DISASTER. ${p.n} ${c.text}. That costs 1 fantasy point.` }); } });
    const P = pitch(field, inning);
    const bases = [null, null, null];
    let outsNow = 0, half_runs = 0;
    const before = runs[batS];
    while (outsNow < 3) {
      const pitcher = pit[field].cur;
      // stolen base attempt from first with second open
      if (bases[0] && !bases[1] && outsNow < 2 && rnd() < 0.05) {
        const runner = bases[0];
        if (rnd() < 0.75) { bases[1] = runner; bases[0] = null; box[runner.n].sb += 1; addPts(runner, 2); log.push({ side: batS, type: "steal", inning, player: runner.n, text: `Inning ${inning}: ${runner.n} steals second for {${batS}}, worth 2 points.` }); }
        else { bases[0] = null; outsNow += 1; addOut(field); log.push({ side: batS, type: "caughtStealing", inning, player: runner.n, text: `Inning ${inning}: ${runner.n} is caught stealing second.` }); if (outsNow >= 3) break; }
      }
      const batter = lineup[batS][lineIdx[batS] % 9]; lineIdx[batS] += 1;
      unearned.delete(batter.n);
      const pitchP = finalPerformance(pitcher, BB_PIT_W), hitP = finalPerformance(batter, BB_HIT_W);
      const d = (hitP - pitchP) / 6;
      const pK = clamp(0.2 - 0.05 * d, 0.1, 0.36), pBB = clamp(0.08 + 0.02 * d, 0.03, 0.16);
      const r = rnd();
      if (r < pK) {
        outsNow += 1; box[batter.n].kB += 1; addPts(batter, -1); box[pitcher.n].kP += 1; addPts(pitcher, 1); addOut(field);
      } else if (r < pK + pBB) {
        box[batter.n].bbB += 1; addPts(batter, 1); box[pitcher.n].bbP += 1; addPts(pitcher, -1);
        if (bases[0]) { if (bases[1]) { if (bases[2]) { score(batS, bases[2], batter, bases, true); } bases[2] = bases[1]; } bases[1] = bases[0]; }
        bases[0] = batter;
      } else if (rnd() < clamp(0.32 + 0.05 * d, 0.15, 0.5)) {
        const x = rnd(), pHR = clamp(0.04 + 0.02 * d, 0.01, 0.12);
        let kind = "single";
        if (x < pHR) kind = "homer"; else if (x < pHR + 0.02) kind = "triple"; else if (x < pHR + 0.22) kind = "double";
        box[batter.n].hitsB += 1; box[pitcher.n].hA += 1; addPts(pitcher, -1);
        if (kind === "single") {
          addPts(batter, 1);
          if (bases[2]) { score(batS, bases[2], batter, bases, true); bases[2] = null; }
          if (bases[1]) { score(batS, bases[1], batter, bases, true); bases[1] = null; }
          if (bases[0]) { bases[1] = bases[0]; bases[0] = null; }
          bases[0] = batter;
        } else if (kind === "double") {
          addPts(batter, 2);
          if (bases[2]) { score(batS, bases[2], batter, bases, true); bases[2] = null; }
          if (bases[1]) { score(batS, bases[1], batter, bases, true); bases[1] = null; }
          if (bases[0]) { bases[2] = bases[0]; bases[0] = null; }
          bases[1] = batter;
        } else if (kind === "triple") {
          addPts(batter, 3);
          for (let i = 2; i >= 0; i--) if (bases[i]) { score(batS, bases[i], batter, bases, true); bases[i] = null; }
          bases[2] = batter;
        } else {
          addPts(batter, 4); box[batter.n].hr += 1;
          for (let i = 2; i >= 0; i--) if (bases[i]) { score(batS, bases[i], batter, bases, true); bases[i] = null; }
          score(batS, batter, batter, bases, true);
          log.push({ side: batS, type: "homer", inning, player: batter.n, text: `Inning ${inning}: HOME RUN! ${batter.n} drives one out for {${batS}}, worth 4 points.` });
        }
      } else {
        if (rnd() < 0.03) {
          const pool = lineup[field].filter((p) => p !== SP[field]);
          const f = pool[Math.floor(rnd() * pool.length)];
          box[f.n].errors += 1; addPts(f, -1);
          log.push({ side: field, type: "error", inning, player: f.n, text: `Inning ${inning}: ERROR. ${f.n} botches it, and ${batter.n} reaches first. That costs ${f.n} 1 fantasy point.` });
          if (bases[0]) { if (bases[1]) { if (bases[2]) { score(batS, bases[2], batter, bases, false); } bases[2] = bases[1]; } bases[1] = bases[0]; }
          bases[0] = batter; unearned.add(batter.n);
          continue;
        }
        outsNow += 1; addOut(field);
        if (outsNow < 3 && bases[2] && rnd() < 0.4) { score(batS, bases[2], batter, bases, true); bases[2] = null; }
      }
    }
    const gained = runs[batS] - before;
    if (gained) log.push({ side: batS, type: "half", inning, text: `${batS === "A" ? "Top" : "Bottom"} of inning ${inning}: {${batS}} scores ${gained} ${gained === 1 ? "run" : "runs"}, ${runs[batS]} in all.` });
    return gained;
  };
  let leader = null, W = null, L = null;
  const checkLead = (batS, inning) => {
    const fieldS = batS === "A" ? "B" : "A";
    const now = runs.A > runs.B ? "A" : runs.B > runs.A ? "B" : null;
    if (now && now !== leader) {
      leader = now;
      W = pit[now].cur; L = pit[now === "A" ? "B" : "A"].cur;
      log.push({ side: now, type: "lead", inning, text: `Inning ${inning}: {${now}} takes the lead, ${runs.A} to ${runs.B}.` });
    } else if (!now) leader = null;
    return fieldS;
  };
  for (let inn = 1; inn <= 9; inn++) {
    half("A", inn); checkLead("A", inn);
    if (!(inn === 9 && runs.B > runs.A)) { half("B", inn); checkLead("B", inn); }
  }
  let extra = 9;
  while (runs.A === runs.B) {
    extra += 1;
    half("A", extra); checkLead("A", extra);
    if (runs.B > runs.A) break;
    half("B", extra); checkLead("B", extra);
  }
  const wt = runs.A > runs.B ? "A" : "B", lt = wt === "A" ? "B" : "A";
  // the lead-taker's last pitcher gets the win, the trailing team's pitcher the loss, unless the save applies
  if (W) { box[W.n].w += 1; addPts(W, 5); }
  if (L) { box[L.n].l += 1; addPts(L, -5); }
  const closer = pit[wt].cur;
  if (closer !== W && closer === CP[wt] && runs[wt] - runs[lt] <= 3 && box[closer.n].outsP > 0) { box[closer.n].sv += 1; addPts(closer, 5); log.push({ side: wt, type: "save", player: closer.n, text: `${closer.n} closes it out for {${wt}} and earns the save, worth 5 points.` }); }
  if (W) log.push({ side: wt, type: "win", player: W.n, text: `${W.n} is credited with the win for {${wt}}, worth 5 points.` });
  if (L) log.push({ side: lt, type: "loss", player: L.n, text: `${L.n} takes the loss for {${lt}}, minus 5 points.` });
  roster.forEach((p) => { const b = box[p.n]; b.ipText = `${Math.floor(b.outsP / 3)}.${b.outsP % 3}`; });
  finishBox(box, roster);
  const fa = fpSum(box, teamA), fb = fpSum(box, teamB);
  const mvp = [...roster].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  log.push({ side: wt, type: "finale", player: mvp.n, text: `That is the game. {${wt}} wins ${runs[wt]} to ${runs[lt]}, and ${mvp.n} was the standout.` });
  const stats = (s) => [{ label: "Runs", value: runs[s] }, { label: "Hits", value: team[s].reduce((t, p) => t + box[p.n].hitsB, 0) }, { label: "Home runs", value: team[s].reduce((t, p) => t + box[p.n].hr, 0) }];
  return {
    box, log, winnerTeam: wt, scoreA: fa, scoreB: fb, champion: mvp.n,
    columns: [{ k: "role", label: "Role", tip: "SP starter, RP reliever, CP closer, or batter" }, { k: "hitsB", label: "H", tip: "Hits: 1 per single, 2 per double, 3 per triple, 4 per home run" }, { k: "hr", label: "HR", tip: "Home runs, 4 each" }, { k: "rbi", label: "RBI", tip: "Runs batted in, 1 each" }, { k: "runs", label: "R", tip: "Runs scored, 1 each" }, { k: "bbB", label: "BB", tip: "Walks drawn, 1 each" }, { k: "sb", label: "SB", tip: "Stolen bases, 2 each" }, { k: "kB", label: "K", tip: "Strikeouts at the plate, -1 each" }, { k: "ipText", label: "IP", tip: "Innings pitched, 1 point per out" }, { k: "kP", label: "Ks", tip: "Strikeouts thrown, 1 each" }, { k: "hA", label: "H alw", tip: "Hits allowed, -1 each" }, { k: "bbP", label: "BB iss", tip: "Walks issued, -1 each" }, { k: "er", label: "ER", tip: "Earned runs, -2 each" }, { k: "w", label: "W", tip: "Win, 5" }, { k: "l", label: "L", tip: "Loss, -5" }, { k: "sv", label: "SV", tip: "Save, 5" }, { k: "errors", label: "E", tip: "Errors, -1 each" }, { k: "participation", label: "Part.", tip: "Participation, 2" }],
    teamStats: { A: stats("A"), B: stats("B") },
    resultLine: `${wt === "A" ? "{A}" : "{B}"} wins ${runs[wt]} to ${runs[lt]}`,
    scoringKey: [{ label: "Single", pts: 1 }, { label: "Double", pts: 2 }, { label: "Triple", pts: 3 }, { label: "Home run", pts: 4 }, { label: "Run scored", pts: 1 }, { label: "Run batted in", pts: 1 }, { label: "Walk", pts: 1 }, { label: "Stolen base", pts: 2 }, { label: "Strikeout (batter)", pts: -1 }, { label: "Inning pitched, per out", pts: 1 }, { label: "Strikeout (pitcher)", pts: 1 }, { label: "Win", pts: 5 }, { label: "Save", pts: 5 }, { label: "Earned run allowed", pts: -2 }, { label: "Hit allowed", pts: -1 }, { label: "Walk issued", pts: -1 }, { label: "Loss", pts: -5 }, { label: "Error", pts: -1 }, { label: "Catastrophe", pts: -1 }, { label: "Participation, everyone who plays", pts: 2 }],
  };
}

// ---------- Alliance Island: sixty days, two tribes, a merge at nine, hidden idols, individual immunity and a jury ----------
const AI_SUPPLIES = ["a fishing kit", "a tarp and a coil of rope", "flint and a machete", "a pot and a sack of rice", "blankets and a cooking set", "a first aid kit", "a feast of fruit and coconut", "a hammock and a bottle of cooking oil"];
const AI_TRIBE_CH = [
  { n: "a swim and puzzle relay", w: { str: 0.2, con: 0.3, int: 0.5 } },
  { n: "a blindfolded obstacle course", w: { dex: 0.3, wis: 0.4, cha: 0.3 } },
  { n: "a mud crawl and sandbag toss", w: { str: 0.4, con: 0.4, dex: 0.2 } },
  { n: "a memory challenge on the island landmarks", w: { int: 0.5, wis: 0.5 } },
  { n: "a rope haul and net climb", w: { str: 0.5, dex: 0.3, con: 0.2 } },
  { n: "a balance beam over the lagoon", w: { dex: 0.5, con: 0.3, lck: 0.2 } },
  { n: "a log carry and ring toss", w: { str: 0.3, dex: 0.4, lck: 0.3 } },
  { n: "a tribe puzzle with everybody shouting directions", w: { int: 0.4, cha: 0.4, wis: 0.2 } },
];
const AI_SOLO_CH = [
  { n: "an endurance hold on a post over the water", w: { con: 0.6, wis: 0.3, str: 0.1 } },
  { n: "a balance beam and bean bag toss", w: { dex: 0.5, con: 0.2, lck: 0.3 } },
  { n: "a blindfolded maze", w: { wis: 0.4, dex: 0.3, int: 0.3 } },
  { n: "a slide puzzle against the clock", w: { int: 0.6, wis: 0.3, lck: 0.1 } },
  { n: "a knot tying race", w: { dex: 0.5, int: 0.3, lck: 0.2 } },
  { n: "a swim to the buoy and a ladder climb", w: { str: 0.4, con: 0.4, dex: 0.2 } },
  { n: "a memory sequence under the blazing sun", w: { int: 0.4, wis: 0.4, lck: 0.2 } },
];
const AI_OUT = ["is medically evacuated after a nasty infection", "collapses in the heat and is pulled from the game by the medics", "quits the game after a sleepless week and walks off the beach", "is airlifted off the island with a badly twisted knee"];

function simAllianceIsland(teamA, teamB, weights, duration) {
  const roster = [...teamA, ...teamB], N = roster.length, sideOf = sideOfFn(teamA);
  const box = newBox(roster, { chall: 0, stars: 0, tribeW: 0, immun: 0, idolFound: 0, idolSaves: 0, atRisk: 0, orch: 0, allies: 0, rounds: 0, merged: 0, jurySeat: 0, votesGot: 0, finalTwo: 0, sole: 0, outDay: 0, place: 0, status: "" });
  const log = [];
  const ps = {};
  roster.forEach((p) => { ps[p.n] = { p, side: sideOf(p), tribe: sideOf(p), alive: true, ally: null, soc: Math.max(0.1, Math.min(1.2, (p.ch * 0.4 + p.wi * 0.25 + p.it * 0.2 + p.lk * 0.15) / 20)), perfSum: 0, perfN: 0, idol: false, immune: false }; });
  const L = (a) => (a.length <= 1 ? a[0] || "" : a.length === 2 ? a.join(" and ") : a.slice(0, -1).join(", ") + ", and " + a[a.length - 1]);
  const alive = () => roster.filter((p) => ps[p.n].alive);
  const tribeOf = (s) => alive().filter((p) => ps[p.n].tribe === s);
  const AL = {}; let alSeq = 0;
  const removed = [], elimInfo = {}, voteHist = [];
  let merged = false, mergeDay = 0, idolsLeft = 3, day = 0, cycle = 0;
  const DAYS = 63, expectedCycles = Math.max(1, N - 2);
  const dayFor = (c) => Math.min(DAYS - 1, Math.max(day + 1, Math.round((c * (DAYS - 1)) / expectedCycles)));
  const perfAvg = (p) => (ps[p.n].perfN ? ps[p.n].perfSum / ps[p.n].perfN : computeBER(p, weights));
  const tgtW = (p, liab) => {
    const q = perfAvg(p), s = ps[p.n].soc;
    const base = merged ? Math.exp((q - 10) * 0.18) * (0.5 + s) * (1 + 0.35 * box[p.n].immun) : Math.exp(-(q - 10) * 0.22) * (1.4 - Math.min(s, 1.2));
    return Math.max(0.02, base * (liab && liab === p.n ? 1.8 : 1));
  };
  const sideTag = (p) => ps[p.n].side;
  const logP = (p, o) => log.push({ side: sideTag(p), player: p.n, day, runFp: r1(box[p.n].fp), ...o });

  // ----- alliances -----
  function newAlliance(members, lead) {
    const id = ++alSeq; AL[id] = { id, leader: lead.n };
    members.forEach((m) => { ps[m.n].ally = id; });
    return id;
  }
  function formAlliances(group, whereText, biasFn) {
    if (group.length < 3) return;
    const maj = Math.ceil(group.length * 0.55), pool = [...group], majors = [];
    while (majors.length < maj && pool.length) { const x = weightedPick(pool, (p) => 0.3 + ps[p.n].soc + (biasFn ? biasFn(p) : 0)); majors.push(x); pool.splice(pool.indexOf(x), 1); }
    [majors, pool].forEach((g, gi) => {
      if (g.length < 2) { g.forEach((m) => { ps[m.n].ally = null; }); return; }
      const lead = weightedPick(g, (p) => Math.pow(ps[p.n].soc + 0.1, 2));
      newAlliance(g, lead);
      g.forEach((m) => { box[m.n].allies += 1; box[m.n].fp += 2; });
      const names = g.map((m) => m.n);
      const t = gi === 0
        ? [`${whereText}, ${L(names)} shake hands on an alliance, and ${lead.n} is the one running the show.`, `${whereText}, ${lead.n} pulls ${L(names.filter((x) => x !== lead.n))} aside and a majority alliance is born.`][Math.floor(rnd() * 2)]
        : [`${whereText}, ${L(names)} huddle up and form an alliance of their own, hoping to sneak a vote.`, `${whereText}, ${L(names)} quietly agree to stick together, led by ${lead.n}.`][Math.floor(rnd() * 2)];
      log.push({ side: ps[lead.n].side, type: "alliance", day, player: lead.n, text: `Week ${Math.ceil(day / 7)}: ${t}` });
    });
  }
  function cleanAlliances() {
    Object.values(AL).forEach((a) => {
      const mem = alive().filter((p) => ps[p.n].ally === a.id);
      if (mem.length < 2) { mem.forEach((m) => { ps[m.n].ally = null; }); a.dead = true; return; }
      if (!mem.some((m) => m.n === a.leader)) a.leader = [...mem].sort((x, y) => ps[y.n].soc - ps[x.n].soc)[0].n;
    });
  }

  // ----- intro -----
  log.push({ type: "intro", text: `Week one on Alliance Island! The host gathers {A} and {B} on the beach, ${teamA.length} castaways each. Nine weeks, one island. Win the challenge and your tribe eats. Lose, and you go to tribal council, where your own tribe votes one of you out. When nine castaways remain, the tribes merge and every challenge becomes a fight for individual immunity. The last two standing face a jury made up of the final seven voted out, and the jury crowns the Sole Survivor.` });
  day = 1;
  formAlliances(tribeOf("A"), "on the {A} beach", () => 0);
  formAlliances(tribeOf("B"), "on the {B} beach", () => 0);

  // ----- core loop -----
  let guard = 0;
  while (alive().length > 2 && guard++ < 40) {
    cycle++; day = dayFor(cycle);
    const nowAlive = alive();
    // medical evacuations and quitters
    nowAlive.forEach((p) => {
      if (alive().length <= 3 || !ps[p.n].alive) return;
      if (rnd() < catastropheChance(p, 6)) {
        const why = EV_pick(AI_OUT), c = markCatastrophe(box, p, why);
        ps[p.n].alive = false; ps[p.n].idol = false; box[p.n].outDay = day; box[p.n].status = `Out week ${Math.ceil(day / 7)}`;
        removed.push(p.n); elimInfo[p.n] = { day, voters: [], leader: null, allies: [], evac: true };
        log.push({ side: sideTag(p), type: "catastrophe", day, player: p.n, text: `Week ${Math.ceil(day / 7)}: disaster on the island. ${p.n} ${c.text}. That costs ${Math.abs(c.penalty)} points and ${p.n} is out of the game.` });
      }
    });
    cleanAlliances();
    // hidden idols
    alive().forEach((p) => {
      if (idolsLeft > 0 && alive().length > 4 && !ps[p.n].idol && rnd() < 0.026 + (p.wi / 22) * 0.02 + (p.lk / 22) * 0.015) {
        idolsLeft--; ps[p.n].idol = true; box[p.n].idolFound += 1; box[p.n].fp += 4;
        logP(p, { type: "idolFound", pts: 4, text: `Week ${Math.ceil(day / 7)}: ${p.n} slips away from camp, digs under a twisted root, and comes back with a hidden immunity idol. That is worth 4 points, and a very quiet smile.` });
      }
    });
    // merge check
    const sizeA = tribeOf("A").length, sizeB = tribeOf("B").length;
    let mergedNow = false;
    if (!merged && (alive().length <= 9 || sizeA <= 2 || sizeB <= 2)) {
      merged = true; mergedNow = true; mergeDay = day;
      const old = { A: sizeA, B: sizeB }, bigger = sizeA >= sizeB ? "A" : "B";
      alive().forEach((p) => { ps[p.n].tribe = null; ps[p.n].ally = null; box[p.n].merged = 1; box[p.n].fp += 5; });
      log.push({ type: "merge", day, text: `Week ${Math.ceil(day / 7)}: the merge! ${alive().length} castaways remain, ${old.A} from {A} and ${old.B} from {B}, and the host announces that the tribes are done. From here every challenge is for individual immunity, and the castaways who hold it cannot be voted out. Everyone who made the merge banks 5 points.` });
      formAlliances(alive(), `at the merge feast`, (p) => (ps[p.n].side === bigger ? 0.35 : 0));
    }
    const total = alive().length;
    const atRisk = [];
    let loserTribe = null, liab = null, immuneName = null;
    if (!merged) {
      // tribe supply challenge
      const ch = EV_pick(AI_TRIBE_CH), cw = EV_blend(weights, ch.w, 0.5), prize = EV_pick(AI_SUPPLIES);
      const perfs = { A: [], B: [] };
      ["A", "B"].forEach((s) => tribeOf(s).forEach((p) => { const v = finalPerformance(p, cw); perfs[s].push({ p, v }); ps[p.n].perfSum += v; ps[p.n].perfN += 1; }));
      const mean = (s) => perfs[s].reduce((t, x) => t + x.v, 0) / Math.max(1, perfs[s].length);
      const under = (s) => Math.max(0, perfs[s === "A" ? "B" : "A"].length - perfs[s].length) * 0.2;
      const sc = { A: mean("A") + under("A") + (rnd() - 0.5) * 3, B: mean("B") + under("B") + (rnd() - 0.5) * 3 };
      const ws = sc.A >= sc.B ? "A" : "B", ls = ws === "A" ? "B" : "A";
      ["A", "B"].forEach((s) => {
        const arr = [...perfs[s]].sort((x, y) => y.v - x.v), avg = mean(s);
        arr.forEach((x, i) => {
          if (x.v >= avg) { box[x.p.n].chall += 1; box[x.p.n].fp += 2; }
          if (s === ws) { box[x.p.n].tribeW += 1; box[x.p.n].fp += 3; }
        });
        if (arr[0]) { box[arr[0].p.n].stars += 1; box[arr[0].p.n].fp += 3; }
      });
      const star = [...perfs[ws]].sort((x, y) => y.v - x.v)[0], weak = [...perfs[ls]].sort((x, y) => x.v - y.v)[0];
      liab = weak ? weak.p.n : null; loserTribe = ls;
      const st = star ? star.p.n : "the whole tribe", wk = weak && weak.v < 9 ? EV_pick([` ${weak.p.n} struggled badly for {${ls}}.`, ` ${weak.p.n} had a rough one for {${ls}}.`]) : "";
      const twT = [
        `Week ${Math.ceil(day / 7)}: supply challenge, ${ch.n}, with ${prize} on the line. {${ws}} wins it, and ${st} is the star of the day. {${ls}} loses, so {${ls}} is headed to tribal council.${wk}`,
        `Week ${Math.ceil(day / 7)}: the host sets up ${ch.n} for ${prize}. {${ws}} pulls away late behind ${st}, and {${ls}} comes up short. {${ls}} will be voting someone out tonight.${wk}`,
        `Week ${Math.ceil(day / 7)}: it is ${ch.n} for ${prize}, and ${st} drags {${ws}} across the line first. {${ls}} comes up short, and the torches are lit for tribal council.${wk}`,
        `Week ${Math.ceil(day / 7)}: with ${prize} up for grabs in ${ch.n}, ${st} leads {${ws}} to the win, and {${ls}} trudges back to camp, knowing one of them will be gone tonight.${wk}`,
      ];
      log.push({ side: ws, type: "tribeWin", day, player: star ? star.p.n : undefined, runFp: star ? r1(box[star.p.n].fp) : undefined, text: EV_pick(twT) });
      tribeOf(ls).forEach((p) => atRisk.push(p));
    } else {
      // individual immunity
      const ch = EV_pick(AI_SOLO_CH), cw = EV_blend(weights, ch.w, 0.5);
      const res = alive().map((p) => ({ p, v: finalPerformance(p, cw) })).sort((x, y) => y.v - x.v);
      res.forEach((x) => { ps[x.p.n].perfSum += x.v; ps[x.p.n].perfN += 1; });
      const half = Math.ceil(res.length / 2);
      res.slice(0, half).forEach((x) => { box[x.p.n].chall += 1; box[x.p.n].fp += 2; });
      const w = res[0].p; immuneName = w.n; ps[w.n].immune = true;
      box[w.n].immun += 1; box[w.n].fp += 10;
      const s2 = res[1] ? EV_pick([` ${res[1].p.n} comes in second, close but not safe.`, ` ${res[1].p.n} was right behind, and it was not enough.`]) : "";
      logP(w, { type: "immunity", pts: 10, text: EV_pick([
        `Week ${Math.ceil(day / 7)}: individual immunity, ${ch.n}. ${w.n} wins it, safe from the vote tonight and 10 points richer.${s2}`,
        `Week ${Math.ceil(day / 7)}: ${w.n} outlasts everyone in ${ch.n} and wins immunity, worth 10 points. Nobody can touch ${w.n} tonight.${s2}`,
        `Week ${Math.ceil(day / 7)}: immunity is on the line in ${ch.n}, and ${w.n} is the last one standing, banking 10 points and a safe night.${s2}`,
      ]) });
      alive().forEach((p) => { if (p.n !== w.n) atRisk.push(p); });
    }

    // ----- tribal council -----
    const voters = merged ? alive() : tribeOf(loserTribe);
    const attendees = voters.length;
    if (!merged && voters.length < 1) break;
    let eligible = merged ? voters.filter((p) => !ps[p.n].immune) : voters;
    let out = null, info = { voters: [], leader: null, allies: [], blind: false, final3: false, tied: false, rocks: false };
    if (total === 3) {
      // final three: the immunity winner chooses who goes home
      const w = alive().find((p) => ps[p.n].immune), others = alive().filter((p) => p.n !== w.n);
      out = [...others].sort((x, y) => (ps[y.n].soc * 1.2 + perfAvg(y) / 14 + rnd() * 0.3) - (ps[x.n].soc * 1.2 + perfAvg(x) / 14 + rnd() * 0.3))[0];
      info.final3 = true; info.leader = w.n; info.voters = [w.n];
      log.push({ side: sideTag(w), type: "tribal", day, player: w.n, text: `Week ${Math.ceil(day / 7)}, tribal council with three left. ${w.n} holds immunity and also holds the power: the person ${w.n} sends home is the person who goes.` });
    } else {
      const byAl = {};
      voters.forEach((v) => { const a = ps[v.n].ally; if (a != null) (byAl[a] = byAl[a] || []).push(v); });
      const alIds = Object.keys(byAl).sort((x, y) => byAl[y].length - byAl[x].length);
      const target = {};
      const topLeader = alIds.length ? AL[alIds[0]].leader : null;
      alIds.forEach((id, idx) => {
        const mem = byAl[id], leader = mem.find((m) => m.n === AL[id].leader) || mem[0];
        let pool = eligible.filter((e) => ps[e.n].ally !== Number(id));
        if (!pool.length) pool = eligible.filter((e) => e.n !== leader.n);
        if (!pool.length) pool = eligible;
        const tl = pool.find((e) => e.n === topLeader);
        target[id] = idx > 0 && tl && merged && rnd() < 0.5 ? tl : weightedPick(pool, (e) => tgtW(e, liab));
      });
      const votes = {}, flips = [];
      voters.forEach((v) => {
        const a = ps[v.n].ally, others = eligible.filter((e) => e.n !== v.n);
        if (!others.length) return;
        let t;
        if (a != null && target[a] && target[a].n !== v.n) {
          t = target[a];
          if (AL[a].leader !== v.n && rnd() < 0.07) {
            const alt = others.filter((e) => e.n !== target[a].n);
            if (alt.length) { t = weightedPick(alt, (e) => tgtW(e, liab)); flips.push(v.n); }
          }
        } else t = weightedPick(others, (e) => tgtW(e, liab));
        votes[v.n] = t.n;
      });
      const tally = () => { const c = {}; Object.values(votes).forEach((t) => { c[t] = (c[t] || 0) + 1; }); return c; };
      let cnt = tally();
      // setup line for the biggest alliance's plan
      if (alIds.length) {
        const lead = AL[alIds[0]].leader, tg = target[alIds[0]];
        if (tg && ps[lead] && ps[lead].alive) {
          const ctx = merged ? "Everybody is on the block except " + immuneName : "{" + loserTribe + "} lost the challenge";
          log.push({ side: ps[lead].side, type: "tribal", day, player: lead, text: EV_pick([
            `Week ${Math.ceil(day / 7)}, tribal council. ${ctx}, and ${lead} has the votes lined up against ${tg.n}. The only question is whether the plan survives the parchment.`,
            `Week ${Math.ceil(day / 7)}, tribal council. ${ctx}. ${lead} spent the afternoon whispering, and the name on the tip of every tongue is ${tg.n}.`,
            `Week ${Math.ceil(day / 7)}, the torches are lit at tribal council. ${ctx}. ${lead} is counting on ${tg.n} going home tonight.`,
          ]) });
        }
      }
      // idol plays
      const played = [];
      eligible.filter((e) => ps[e.n].idol && alive().length >= 4).forEach((h) => {
        const on = cnt[h.n] || 0, pPlay = on >= 2 ? 0.9 : on === 1 ? 0.45 : 0.15;
        if (rnd() < pPlay) {
          ps[h.n].idol = false; played.push(h.n);
          if (on > 0) { box[h.n].idolSaves += 1; box[h.n].fp += 6; Object.keys(votes).forEach((v) => { if (votes[v] === h.n) delete votes[v]; }); }
          logP(h, { type: "idolPlay", pts: on > 0 ? 6 : 0, text: on > 0 ? `${h.n} stands up at tribal council and plays a hidden immunity idol! Every vote cast for ${h.n} is thrown out, ${on} in all, and that is worth 6 points. What a move.` : `${h.n} plays a hidden immunity idol at tribal council, and nobody had written down that name. The idol is wasted, and the island is laughing.` });
        }
      });
      cnt = tally();
      const entries = Object.entries(cnt).sort((x, y) => y[1] - x[1]);
      let outName = null;
      if (!entries.length) {
        const pool = eligible.filter((e) => !played.includes(e.n));
        out = weightedPick(pool.length ? pool : eligible, (e) => tgtW(e, liab)); info.rocks = true;
        log.push({ type: "tribal", day, text: `Week ${Math.ceil(day / 7)}: every vote lands on an idol. The votes do not count, so the host sends the castaways to draw rocks, and ${out.n} draws the unlucky one.` });
      } else {
        const topN = entries[0][1], tied = entries.filter((e) => e[1] === topN).map((e) => e[0]);
        if (tied.length === 1) outName = tied[0];
        else {
          info.tied = true;
          const rev = {};
          voters.filter((v) => !tied.includes(v.n)).forEach((v) => { const a = ps[v.n].ally; const tg = a != null && target[a] && tied.includes(target[a].n) ? target[a].n : weightedPick(tied.map((n) => ps[n].p), (e) => tgtW(e, liab)).n; rev[tg] = (rev[tg] || 0) + 1; });
          const re = Object.entries(rev).sort((x, y) => y[1] - x[1]);
          log.push({ type: "tribal", day, text: `Week ${Math.ceil(day / 7)}: a tie at tribal council, ${tied.map((n) => n + " with " + topN).join(" and ")}! The castaways not in the tie vote again.` });
          if (re.length && (re.length === 1 || re[0][1] > re[1][1])) outName = re[0][0];
          else { info.rocks = true; const pool = re.length ? re.filter((e) => e[1] === re[0][1]).map((e) => e[0]) : tied; outName = EV_pick(pool); log.push({ type: "tribal", day, text: `Still deadlocked, so it comes down to drawing rocks. ${outName} pulls the rock nobody wanted.` }); }
        }
        if (outName) out = ps[outName].p;
      }
      info.voters = Object.keys(votes).filter((v) => votes[v] === out.n);
      const leadAl = Object.keys(byAl).sort((x, y) => (byAl[y].filter((m) => votes[m.n] === out.n).length) - (byAl[x].filter((m) => votes[m.n] === out.n).length))[0];
      if (leadAl != null && byAl[leadAl].filter((m) => votes[m.n] === out.n).length >= 2) info.leader = AL[leadAl].leader;
      info.blind = !!(topLeader && ps[out.n].ally != null && alIds.length && ps[out.n].ally === Number(alIds[0]) && alIds.length > 1);
      info.allies = alive().filter((p) => p.n !== out.n && ps[p.n].ally != null && ps[p.n].ally === ps[out.n].ally).map((p) => p.n);
      info.flips = flips;
      info.tallyText = entries.length ? entries.map((e) => `${e[0]} ${e[1]}`).join(", ") : "not one of them counts";
      info.cnt = cnt;
    }
    // everyone at risk who survives banks the points
    atRisk.forEach((p) => { if (!out || p.n !== out.n) { if (ps[p.n].alive) { box[p.n].atRisk += 1; box[p.n].fp += 3; } } });
    // orchestrator credit
    if (!info.final3 && info.leader && out && info.leader !== out.n) { const lp = ps[info.leader].p; box[lp.n].orch += 1; box[lp.n].fp += 4; }
    // eliminate
    ps[out.n].alive = false; ps[out.n].idol = false; box[out.n].outDay = day; ps[out.n].lastAlly = info.allies;
    removed.push(out.n); elimInfo[out.n] = { day, voters: info.voters, leader: info.leader, allies: info.allies, final3: info.final3 };
    const leftN = alive().length;
    if (info.final3) {
      log.push({ side: sideTag(out), type: "elimination", day, player: out.n, text: `Week ${Math.ceil(day / 7)}: ${out.n} is the one sent home at the final three. ${info.leader} takes ${alive().filter((p) => p.n !== info.leader)[0].n} to the end. Two castaways are left.` });
    } else {
      const flipTxt = info.flips && info.flips.length ? ` ${L(info.flips)} broke from the alliance plan on the parchment.` : "";
      const blindTxt = info.blind ? EV_pick([` A blindside! ${out.n} was sitting in the majority alliance and never saw it coming.`, ` ${out.n} was part of the biggest alliance on the island, and the plan blew up on the way to the parchment.`]) : "";
      const orchTxt = info.leader && info.leader !== out.n ? EV_pick([` ${info.leader} orchestrated it, and that is worth 4 points.`, ` Credit goes to ${info.leader} for steering the vote, worth 4 points.`]) : "";
      const rk = info.rocks ? " The rocks decide it." : "";
      log.push({ side: sideTag(out), type: "elimination", day, player: out.n, text: EV_pick([
        `Week ${Math.ceil(day / 7)}: the votes are read, ${info.tallyText}.${rk} ${out.n} is voted out of the game, and ${leftN} castaways remain.${blindTxt}${orchTxt}${flipTxt}`,
        `Week ${Math.ceil(day / 7)}: ${out.n} gets the news the hard way. The votes read ${info.tallyText}.${rk} The host takes ${out.n}'s torch, and ${leftN} castaways remain.${blindTxt}${orchTxt}${flipTxt}`,
        `Week ${Math.ceil(day / 7)}: one by one the parchments come out, ${info.tallyText}.${rk} That is the end of the road for ${out.n}, with ${leftN} castaways left.${blindTxt}${orchTxt}${flipTxt}`,
      ]) });
    }
    // jury announcements
    if (merged && leftN <= 7 && !info.final3) { /* jury filled as removals accrue */ }
    alive().forEach((p) => { box[p.n].rounds += 1; box[p.n].fp += 1; });
    Object.values(ps).forEach((s) => { s.immune = false; });
    cleanAlliances();
    // alliance wobble: a majority member can jump ship
    if (alive().length >= 5 && rnd() < 0.18) {
      const ids = Object.values(AL).filter((a) => !a.dead && alive().filter((p) => ps[p.n].ally === a.id).length >= 3).map((a) => a.id);
      const other = Object.values(AL).filter((a) => !a.dead && alive().filter((p) => ps[p.n].ally === a.id).length >= 2);
      if (ids.length && other.length >= 2) {
        const from = ids[0], to = other.find((a) => a.id !== from);
        if (to) {
          const mem = alive().filter((p) => ps[p.n].ally === from && p.n !== AL[from].leader);
          if (mem.length) { const j = weightedPick(mem, (p) => 0.2 + (1.2 - ps[p.n].soc)); ps[j.n].ally = to.id; logP(j, { type: "flip", text: `Week ${Math.ceil(day / 7)}: ${j.n} sneaks away from the majority and joins ${to.leader}'s group. The numbers on this island just changed.` }); }
        }
      }
    }
  }

  // ----- final tribal council -----
  const finalists = alive();
  const jurors = removed.slice(-7).map((n) => ps[n].p);
  day = DAYS;
  jurors.forEach((j) => { box[j.n].jurySeat += 1; box[j.n].fp += 3; });
  finalists.forEach((f) => { box[f.n].finalTwo += 1; box[f.n].fp += 8; });
  const fa = finalists[0], fb = finalists[1];
  log.push({ type: "final", day, text: `Week ${Math.ceil(day / 7)}: Final tribal council. ${fa.n} and ${fb.n} have outlasted everybody else, and the ${jurors.length} jurors who were voted out last have the final say. Earning a jury seat is worth 3 points, and making the final two is worth 8.` });
  const gut = {}; jurors.forEach((j) => { gut[j.n] = rnd() < 0.5 ? fa.n : fb.n; });
  const juryScore = (j, f) => {
    const e = elimInfo[j.n] || {};
    let s = 1.2 * ps[f.n].soc + 0.8 * (box[f.n].immun * 0.25 + perfAvg(f) / 20) + 0.15 * box[f.n].orch;
    if (e.voters && e.voters.includes(f.n)) s -= 0.5;
    if (e.leader === f.n) s -= 0.6;
    if (e.allies && e.allies.includes(f.n)) s += 0.6;
    return s + (rnd() - 0.5) * 1.1 + (gut[j.n] === f.n ? 0.35 : 0);
  };
  const jv = { [fa.n]: 0, [fb.n]: 0 };
  const sp = (f) => { const bits = []; if (box[f.n].immun >= 2) bits.push(`${box[f.n].immun} immunity wins`); if (box[f.n].idolSaves) bits.push("an idol that saved the game"); if (box[f.n].orch >= 2) bits.push(`${box[f.n].orch} votes steered`); return bits.length ? L(bits) : "a game played with heart and nerve"; };
  log.push({ type: "final", day, player: fa.n, side: ps[fa.n].side, text: `${fa.n} opens the case to the jury, pointing at ${sp(fa)}. ${fb.n} answers back, pointing at ${sp(fb)}. The jury asks the hard questions, and both finalists take them head on.` });
  const votesOrder = jurors.map((j) => ({ j, pick: juryScore(j, fa) >= juryScore(j, fb) ? fa : fb }));
  votesOrder.forEach((v, i) => {
    jv[v.pick.n] += 1; box[v.pick.n].votesGot += 1; box[v.pick.n].fp += 3;
    const need = Math.floor(jurors.length / 2) + 1, cur = jv[v.pick.n], oth = jv[v.pick.n === fa.n ? fb.n : fa.n], score = `${fa.n} ${jv[fa.n]}, ${fb.n} ${jv[fb.n]}`;
    const jt = i === 0 ? `The first jury vote comes from ${v.j.n}, and it goes to ${v.pick.n}. That makes it ${score}.`
      : cur === need ? `${v.j.n} votes for ${v.pick.n}, and that is ${need} votes. ${v.pick.n} cannot be caught, and the crown is theirs.`
      : i === jurors.length - 1 ? `And the final jury vote, from ${v.j.n}, goes to ${v.pick.n}. The last tally is ${score}.`
      : EV_pick([`${v.j.n} votes for ${v.pick.n}. That makes it ${score}.`, `Jury vote ${i + 1} of ${jurors.length}, from ${v.j.n}, goes to ${v.pick.n}. It stands at ${score}.`]);
    log.push({ side: ps[v.pick.n].side, type: "juryVote", day, player: v.pick.n, runFp: r1(box[v.pick.n].fp), text: jt });
  });
  const winner = jv[fa.n] >= jv[fb.n] ? fa : fb, runner = winner === fa ? fb : fa;
  box[winner.n].sole = 1; box[winner.n].fp += 15;
  log.push({ side: ps[winner.n].side, type: "finale", day, player: winner.n, runFp: r1(box[winner.n].fp), text: `${winner.n} is the Sole Survivor, ${jv[winner.n]} votes to ${jv[runner.n]}! The crown is worth 15 points, and ${runner.n} takes runner-up.` });

  // places and statuses
  box[winner.n].place = 1; box[winner.n].status = "Sole Survivor"; box[runner.n].place = 2; box[runner.n].status = "Runner-up";
  [...removed].reverse().forEach((n, i) => {
    box[n].place = 3 + i;
    if (!box[n].catastrophe) box[n].status = (jurors.some((j) => j.n === n) ? "Jury, voted out week " : "Voted out week ") + Math.ceil(box[n].outDay / 7);
  });
  finishBox(box, roster);
  const fpA = fpSum(box, teamA), fpB = fpSum(box, teamB);
  const winnerTeam = fpA === fpB ? ps[winner.n].side : fpA > fpB ? "A" : "B";
  const mvp = [...roster].sort((x, y) => box[y.n].fp - box[x.n].fp)[0];
  const stats = (s) => { const team = s === "A" ? teamA : teamB; return [{ label: "Supply challenges won", value: Math.max(...team.map((p) => box[p.n].tribeW)) }, { label: "Made the merge", value: `${team.filter((p) => box[p.n].merged).length}/${team.length}` }, { label: "Best finish", value: EV_ord(Math.min(...team.map((p) => box[p.n].place))) }]; };
  return {
    box, log, winnerTeam, scoreA: fpA, scoreB: fpB, champion: mvp.n,
    columns: [
      { k: "status", label: "Result", tip: "How their island story ended" },
      { k: "chall", label: "Chall", tip: "Challenges where they beat their own group average, 2 each" },
      { k: "stars", label: "Stars", tip: "Best performer on their tribe in a supply challenge, 3 each" },
      { k: "tribeW", label: "Tribe W", tip: "Supply challenges won by their tribe, 3 each" },
      { k: "immun", label: "Immun", tip: "Individual immunity wins, 10 each" },
      { k: "idolFound", label: "Idols", tip: "Hidden idols found, 4 each" },
      { k: "idolSaves", label: "Saves", tip: "Idol plays that wiped out votes, 6 each" },
      { k: "atRisk", label: "Survived", tip: "Tribal councils survived while on the block, 3 each" },
      { k: "orch", label: "Orch", tip: "Votes they steered to an elimination, 4 each" },
      { k: "allies", label: "Allies", tip: "Alliances formed, 2 each" },
      { k: "votesGot", label: "Jury", tip: "Jury votes won at the final, 3 each" },
    ],
    teamStats: { A: stats("A"), B: stats("B") },
    resultLine: `${winnerTeam === "A" ? "{A}" : "{B}"} wins Alliance Island, with ${winner.n} the Sole Survivor ${jv[winner.n]} votes to ${jv[runner.n]}`,
    finishOrder: [winner.n, runner.n, ...[...removed].reverse()],
    scoringKey: [
      { label: "Challenge contribution", pts: 2 }, { label: "Challenge star", pts: 3 }, { label: "Supply challenge win", pts: 3 },
      { label: "Fresh alliance", pts: 2 }, { label: "Hidden idol find", pts: 4 }, { label: "Hidden idol save", pts: 6 },
      { label: "Tribal survival", pts: 3 }, { label: "Steered elimination", pts: 4 }, { label: "Round survived", pts: 1 },
      { label: "Merge spot", pts: 5 }, { label: "Solo immunity win", pts: 10 }, { label: "Earns a jury seat", pts: 3 },
      { label: "Final two finish", pts: 8 }, { label: "Jury vote received", pts: 3 }, { label: "Sole Survivor crown", pts: 15 },
      { label: "Participation, everyone who plays", pts: 3 }, { label: "Catastrophe, medical evacuation or quit", pts: -3 },
    ],
  };
}

// ============================= READ ALOUD (browser speech synthesis) =============================
// THE STORYTELLER (pbp): American male, bright resonant tenor, golden-age radio delivery with an elastic cadence.
// THE EXPERT (color): British female, bright mezzo-soprano, brisk, rhythmic, staccato and composed.
// Browsers expose only the voices the device has installed (no Mid-Atlantic or Estuary option exists), so we pick the
// closest match per persona and shape the delivery with pitch, rate, volume and pauses. Voices and speeds can be changed (and tested) in the Voices panel.
const VOICE_STORE_KEY = "fffs_voice_v2";
const VOICE_PROFILE = {
  pbp: { label: "The Storyteller", female: false, pitch: 1.08, rate: 1.0, langPref: ["en-US", "en-GB"], prefer: ["andrew", "guy", "christopher", "eric", "davis", "tony", "aaron", "evan", "tom", "alex", "reed", "david", "mark", "google us english"] },
  color: { label: "The Expert", female: true, pitch: 1.1, rate: 1.1, langPref: ["en-GB"], prefer: ["google uk english female", "sonia", "libby", "maisie", "kate", "serena", "stephanie", "martha", "hazel", "susan", "shelley", "sandy", "flo"] },
};
// how each voice moves with the moment: the Storyteller stretches and surges, the Expert holds steady
const VOICE_ENERGY = {
  pbp: [{ rate: 0.92, pitch: -0.04, volume: 0.88, lead: 0, gap: 330, clause: 170 }, { rate: 1.08, pitch: 0.05, volume: 0.95, lead: 0, gap: 220, clause: 100 }, { rate: 1.22, pitch: 0.16, volume: 1, lead: 450, gap: 170, clause: 70 }],
  color: [{ rate: 1, pitch: 0, volume: 0.95, lead: 0, gap: 210, clause: 100 }, { rate: 1, pitch: 0, volume: 0.95, lead: 0, gap: 210, clause: 100 }, { rate: 1.03, pitch: 0.02, volume: 1, lead: 0, gap: 190, clause: 90 }],
};
const FEMALE_VOICE_RE = /female|woman|samantha|victoria|karen|moira|tessa|fiona|zira|hazel|susan|serena|stephanie|maisie|allison|ava\b|kate|catherine|sara|jenny|aria|libby|sonia|emma|amy|joanna|nicky|lucy|ellen|tracy|kathy|veena|raveena|sabina|laura|monica|paulina|jessa|siri|nora|shelley|sandy|flo\b|grandma|kendra|kimberly|salli|ivy|joan|martha/i;

const READER = { active: null, listeners: new Set(), token: 0, timers: [], reading: false };
function readerSetActive(a) { READER.active = a; READER.listeners.forEach((f) => { try { f(a); } catch (e) { /* ignore */ } }); }
function useReaderActive() {
  const [a, setA] = useState(READER.active);
  useEffect(() => { READER.listeners.add(setA); return () => READER.listeners.delete(setA); }, []);
  return a;
}
function ttsSupported() { return typeof window !== "undefined" && "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance !== "undefined"; }
function loadVoiceSettings() {
  const d = { pbp: { voice: "", rate: 1 }, color: { voice: "", rate: 1 } };
  try { const s = JSON.parse(localStorage.getItem(VOICE_STORE_KEY) || "null"); if (s) return { pbp: { ...d.pbp, ...(s.pbp || {}) }, color: { ...d.color, ...(s.color || {}) } }; } catch (e) { /* ignore */ }
  return d;
}
function saveVoiceSettings(s) { try { localStorage.setItem(VOICE_STORE_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ } }
function getVoicesAsync() {
  return new Promise((resolve) => {
    if (!ttsSupported()) return resolve([]);
    const synth = window.speechSynthesis;
    const now = synth.getVoices();
    if (now && now.length) return resolve(now);
    let done = false;
    const fin = () => { if (done) return; done = true; resolve(synth.getVoices() || []); };
    try { synth.addEventListener("voiceschanged", fin, { once: true }); } catch (e) { /* ignore */ }
    setTimeout(fin, 1500);
  });
}
function voiceScore(v, persona, avoidName) {
  const P = VOICE_PROFILE[persona], name = (v.name || "").toLowerCase(), lang = v.lang || "";
  if (!/^en/i.test(lang)) return -1000;
  let s = 0;
  const female = FEMALE_VOICE_RE.test(name);
  if (female !== P.female) s -= 200;
  const li = P.langPref.findIndex((l) => lang.replace("_", "-").toLowerCase() === l.toLowerCase());
  if (li >= 0) s += 60 - li * 40;
  const ni = P.prefer.findIndex((n) => new RegExp("\\b" + n + "\\b").test(name));
  if (ni >= 0) s += 40 - ni;
  if (P.female ? /\bfemale\b/.test(name) : /\bmale\b/.test(name)) s += 25;
  if (/natural|neural|premium|enhanced/.test(name)) s += 6;
  if (v.localService) s += 1;
  if (avoidName && v.name === avoidName) s -= 30;
  return s;
}
function pickVoices(voices, settings) {
  const byName = (n) => voices.find((v) => v.name === n);
  const best = (persona, avoid) => [...voices].sort((a, b) => voiceScore(b, persona, avoid) - voiceScore(a, persona, avoid))[0] || null;
  const pbp = (settings.pbp.voice && byName(settings.pbp.voice)) || best("pbp", null);
  const color = (settings.color.voice && byName(settings.color.voice)) || best("color", pbp && pbp.name);
  return { pbp, color };
}
function pushSplit(text, limit, out) {
  let t = text.trim();
  while (t.length > limit) {
    let cut = t.lastIndexOf(" ", limit);
    if (cut < 20) cut = limit;
    out.push(t.slice(0, cut).trim()); t = t.slice(cut).trim();
  }
  if (t) out.push(t);
}
// Turns one script line into timed speech chunks. The Storyteller's pace follows the energy of the moment;
// the Expert speaks in brisk, clipped, even phrases.
function chunkLine(text, persona, energy) {
  const E = VOICE_ENERGY[persona][Math.max(0, Math.min(2, energy || 0))];
  const clean = String(text || "").replace(/\s+/g, " ").replace(/[*_#]/g, "").trim();
  const sentences = clean.match(/[^.!?]+(?:[.!?]+(?!\d)["')\]]*|$)|[^.!?]*\d\.\d[^.!?]*[.!?]*/g) && clean.split(/(?<=[.!?]["']?)\s+/);
  const chunks = [];
  (sentences || [clean]).forEach((sRaw) => {
    const s = sRaw.trim(); if (!s) return;
    const parts = [];
    s.replace(/([,;:\u2014\u2013])\s+/g, "$1|").split("|").forEach((c) => pushSplit(c, persona === "pbp" ? 140 : 160, parts));
    parts.forEach((p, i) => {
      const last = i === parts.length - 1, bang = /!["')\]]*$/.test(p), q = /\?["')\]]*$/.test(p);
      chunks.push({ text: p, pitch: E.pitch + (persona === "pbp" && bang ? 0.06 : q ? 0.06 : 0), rate: E.rate, volume: E.volume, lead: chunks.length ? 0 : E.lead, gap: last ? E.gap : E.clause });
    });
  });
  return chunks;
}
function stopReading() {
  READER.token++;
  READER.timers.forEach((t) => clearTimeout(t)); READER.timers = [];
  READER.reading = false;
  try { if (ttsSupported()) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  readerSetActive(null);
}
// items: [{ speaker: "pbp" | "color", text, key }]
function startReading(items, voices, settings, hooks) {
  stopReading();
  if (!ttsSupported() || !items.length) { if (hooks && hooks.onDone) hooks.onDone(); return; }
  const synth = window.speechSynthesis, token = READER.token, picked = pickVoices(voices, settings);
  READER.reading = true;
  const queue = [];
  items.forEach((it, li) => {
    const persona = it.speaker === "color" ? "color" : "pbp";
    const chunks = chunkLine(spoken(it.text), persona, it.energy);
    chunks.forEach((c, ci) => queue.push({ ...c, persona, key: it.key, lineEnd: ci === chunks.length - 1 }));
  });
  let i = 0;
  const alive = () => token === READER.token;
  const finish = () => { if (!alive()) return; READER.reading = false; readerSetActive(null); if (hooks && hooks.onDone) hooks.onDone(); };
  const next = () => {
    if (!alive()) return;
    if (i >= queue.length) return finish();
    const c = queue[i++], P = VOICE_PROFILE[c.persona], voice = picked[c.persona];
    readerSetActive(c.key);
    let advanced = false;
    const advance = () => {
      if (advanced || !alive()) return; advanced = true;
      const gap = c.gap + (c.lineEnd ? 160 : 0);
      READER.timers.push(setTimeout(next, gap));
    };
    try {
      const u = new window.SpeechSynthesisUtterance(c.text);
      if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = "en-US";
      u.pitch = Math.max(0, Math.min(2, P.pitch + c.pitch));
      u.rate = Math.max(0.1, Math.min(3, P.rate * c.rate * (settings[c.persona].rate || 1)));
      u.volume = c.volume == null ? 1 : c.volume;
      u.onend = advance;
      u.onerror = (e) => { if (e && (e.error === "canceled" || e.error === "interrupted")) return; advance(); };
      READER.timers.push(setTimeout(() => {
        if (!alive()) return;
        synth.speak(u);
        // some browsers never fire onend; move on after a generous estimate
        READER.timers.push(setTimeout(advance, 3500 + c.text.length * 120 / (u.rate || 1)));
      }, c.lead || 0));
    } catch (e) { advance(); }
  };
  next();
}
function ReadAloudBar({ groups, disabled }) {
  const [reading, setReading] = useState(false);
  const [open, setOpen] = useState(false);
  const [voices, setVoices] = useState([]);
  const [settings, setSettings] = useState(loadVoiceSettings);
  const supported = ttsSupported();
  useEffect(() => { let on = true; getVoicesAsync().then((v) => { if (on) setVoices(v); }); return () => { on = false; stopReading(); }; }, []);
  const items = [];
  (groups || []).forEach((g) => (g.lines || []).forEach((l, i) => items.push({ speaker: l.speaker, text: l.text, energy: l.energy, key: `${g.group}-${i}` })));
  const picked = pickVoices(voices, settings);
  const englishVoices = voices.filter((v) => /^en/i.test(v.lang || ""));
  const update = (persona, patch) => { const n = { ...settings, [persona]: { ...settings[persona], ...patch } }; setSettings(n); saveVoiceSettings(n); };
  const read = () => { setReading(true); startReading(items, voices, settings, { onDone: () => setReading(false) }); };
  const stop = () => { stopReading(); setReading(false); };
  const test = (persona) => {
    const sample = persona === "pbp" ? "Good evening, ladies and gentlemen! Pull up a chair, make yourself comfortable, and hold on to your hats!" : "Lovely to be here. The format is simple. The scoring, rather less so. Allow me to explain.";
    startReading([{ speaker: persona, text: sample, energy: 1, key: "test" }], voices, settings, { onDone: () => {} });
  };
  if (!supported) return <div className="text-xs mb-3" style={{ color: THEME.textMuted }}>Read aloud needs a browser with speech synthesis, which this one does not offer.</div>;
  const btn = (on, color) => ({ color: on ? color : THEME.textFaint, border: `1px solid ${on ? color : THEME.border}`, opacity: on ? 1 : 0.6 });
  return (
    <div className="mb-3">
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={read} disabled={disabled || reading || !items.length} className="px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wide flex items-center gap-1.5" style={{ background: !disabled && !reading && items.length ? THEME.gold : "transparent", color: !disabled && !reading && items.length ? "#1A1200" : THEME.textFaint, border: `1px solid ${THEME.gold}66`, cursor: reading || disabled ? "not-allowed" : "pointer" }}><Volume2 size={14} /> Read aloud</button>
        <button onClick={stop} disabled={!reading} className="px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wide flex items-center gap-1.5" style={{ ...btn(reading, THEME.red), cursor: reading ? "pointer" : "not-allowed" }}><VolumeX size={14} /> Stop reading</button>
        <button onClick={() => setOpen(!open)} className="px-3 py-1.5 rounded text-[11px] uppercase tracking-wide" style={{ color: THEME.textMuted, border: `1px solid ${THEME.border}` }}>{open ? "Hide voices" : "Voices"}</button>
        {reading && <span className="text-xs" style={{ color: THEME.teal }}>On air...</span>}
      </div>
      {open && (
        <div className="mt-3 rounded p-3" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}` }}>
          {["pbp", "color"].map((persona) => (
            <div key={persona} className="mb-3">
              <div className="text-[11px] uppercase tracking-wider mb-1" style={{ color: persona === "pbp" ? THEME.teal : THEME.purple }}>{VOICE_PROFILE[persona].label}: {persona === "pbp" ? "bright American tenor, golden-age radio" : "British mezzo-soprano, brisk analyst"}</div>
              <div className="flex flex-wrap items-center gap-2">
                <select value={settings[persona].voice} onChange={(e) => update(persona, { voice: e.target.value })} className="rounded px-2 py-1 text-xs" style={{ background: THEME.panel, color: THEME.text, border: `1px solid ${THEME.border}`, maxWidth: 260 }}>
                  <option value="">Auto: {picked[persona] ? picked[persona].name : "default voice"}</option>
                  {englishVoices.map((v) => <option key={v.name + v.lang} value={v.name}>{v.name} ({v.lang})</option>)}
                </select>
                <label className="text-xs flex items-center gap-2" style={{ color: THEME.textMuted }}>Speed
                  <input type="range" min="0.7" max="1.4" step="0.05" value={settings[persona].rate} onChange={(e) => update(persona, { rate: parseFloat(e.target.value) })} />
                  <span className="mono">{Number(settings[persona].rate).toFixed(2)}x</span>
                </label>
                <button onClick={() => test(persona)} className="px-2.5 py-1 rounded text-[11px] uppercase" style={{ color: THEME.text, border: `1px solid ${THEME.borderLight}` }}>Test</button>
              </div>
            </div>
          ))}
          <div className="text-[11px]" style={{ color: THEME.textFaint }}>Voices come from your device and browser, so the exact sound varies. Pitch, pacing and pauses are tuned per commentator; pick another voice here if the automatic choice does not fit. For the Expert, choose a British female voice if your device has one.</div>
        </div>
      )}
    </div>
  );
}

// ============================= AI NARRATIVE (hardened) =============================
// Why the old version "malfunctioned": it asked the model to put spoken dialogue (full of double quotes)
// inside JSON string fields, never checked the HTTP status, pinned a single model string, and threw the
// whole script away if JSON.parse failed once. This version:
//   * uses a plain tagged-line script format (no JSON escaping to break),
//   * walks a list of model names and retries transient errors,
//   * splits the play-by-play into small parallel chunks so long calls cannot get truncated,
//   * numbers every play so missing lines are detected and filled from the log,
//   * ALWAYS returns a complete script (AI lines where it worked, log-built lines where it did not),
//   * reports exactly what went wrong so the UI can show it.
const CLAUDE_MODELS = ["claude-sonnet-5-5", "claude-haiku-5-5", "claude-sonnet-4-6", "claude-sonnet-4-5"];
let WORKING_MODEL = null;

function capOrderedLog(log, maxItems, mustKeepFn) {
  if (!log || log.length <= maxItems) return log || [];
  const mustKeep = new Set(log.filter(mustKeepFn || (() => false)));
  const rest = log.filter((l) => !mustKeep.has(l));
  const slots = Math.max(0, maxItems - mustKeep.size);
  const step = Math.max(1, Math.floor(rest.length / Math.max(1, slots)));
  const sampled = new Set();
  for (let i = 0; i < rest.length && sampled.size < slots; i += step) sampled.add(rest[i]);
  return log.filter((l) => mustKeep.has(l) || sampled.has(l));
}

let LAST_CALL_AT = 0;
let COMMENTARY_VIA = null;
async function callClaude(system, userMsg, maxTokens, opts) {
  const o = opts || {};
  // Inside a published artifact the page cannot reach api.anthropic.com directly, so ask Claude through the sample capability first.
  let sampler = null;
  try { if (typeof window !== "undefined" && window.claude && window.claude.use) sampler = await window.claude.use("sample"); } catch (e) { sampler = null; }
  if (sampler) {
    let lastS = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      const wait = LAST_CALL_AT + 450 - Date.now(); LAST_CALL_AT = Math.max(Date.now(), LAST_CALL_AT) + 450; if (wait > 0) await sleep(wait);
      try {
        const out = await sampler(system + "\n\n=====\n\n" + userMsg, { cache: false, modelTier: "default" });
        const text = ((out && out.text) || "").trim();
        if (!text) { lastS = new Error("Claude returned an empty reply"); await sleep(1200); continue; }
        COMMENTARY_VIA = "claude";
        return { text, truncated: !!(out && out.truncated), model: "claude" };
      } catch (e) {
        const code = e && e.code;
        if (code === "not_granted") throw new Error("Commentary needs permission. Press Generate again and choose Allow when Claude asks.");
        lastS = new Error("Claude commentary " + (code || "error") + ": " + ((e && e.message) || "failed"));
        if (code === "rate_limited") await sleep(3000 * (attempt + 1)); else await sleep(1500 * (attempt + 1));
      }
    }
    throw lastS || new Error("Claude commentary unavailable");
  }
  const order = WORKING_MODEL ? [WORKING_MODEL, ...CLAUDE_MODELS.filter((m) => m !== WORKING_MODEL)] : CLAUDE_MODELS;
  const notes = [];
  for (const model of order) {
    for (let attempt = 0; attempt < 4; attempt++) {
      // keep request starts spaced out so parallel segments do not trip rate limits
      const wait = LAST_CALL_AT + 450 - Date.now(); LAST_CALL_AT = Math.max(Date.now(), LAST_CALL_AT) + 450; if (wait > 0) await sleep(wait);
      const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), o.timeoutMs || 100000) : null;
      let retrySame = false, delay = 1500 * Math.pow(2, attempt), fatal = false;
      try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model, max_tokens: maxTokens, system, messages: [{ role: "user", content: userMsg }] }),
          signal: ctrl ? ctrl.signal : undefined,
        });
        if (timer) clearTimeout(timer);
        const raw = await response.text();
        let data = null;
        try { data = JSON.parse(raw); } catch (e) { data = null; }
        if (!response.ok) {
          const msg = (data && data.error && data.error.message) || raw.slice(0, 160) || "HTTP " + response.status;
          const st = response.status;
          notes.push(model + " " + st + ": " + msg);
          retrySame = st === 408 || st === 409 || st === 425 || st === 429 || st >= 500;
          if (st === 401 || st === 403) fatal = true;
          const ra = response.headers && response.headers.get && +response.headers.get("retry-after");
          if (ra > 0 && ra < 30) delay = Math.max(delay, ra * 1000);
        } else if (!data || !Array.isArray(data.content)) {
          notes.push(model + ": unreadable response"); retrySame = true;
        } else {
          const text = data.content.map((b) => b.text || "").join("\n").trim();
          if (!text) { notes.push(model + ": empty reply"); retrySame = true; }
          else { WORKING_MODEL = model; return { text, truncated: data.stop_reason === "max_tokens", model }; }
        }
      } catch (e) {
        if (timer) clearTimeout(timer);
        notes.push(model + ": " + (e && e.name === "AbortError" ? "timed out" : (e && e.message) || "network error"));
        retrySame = true;
      }
      if (fatal) throw new Error("commentary service refused the request (" + notes[notes.length - 1] + "). Check that you are signed in to claude.ai.");
      if (retrySame && attempt < 3) { await sleep(delay); continue; }
      break; // next model
    }
  }
  throw new Error(notes.length ? notes[notes.length - 1] + (notes.length > 1 ? " (after " + notes.length + " attempts)" : "") : "commentary service unavailable");
}

// Parses "[3] PBP: text" / "COLOR: text" / "**PBP:** text" scripts. Falls back to salvaging JSON-ish replies.
function parseScript(raw) { return parseScriptRaw(raw).map((l) => ({ ...l, text: spoken(l.text) })).filter((l) => l.text && l.text.length > 1); }
function parseScriptRaw(raw) {
  const out = [];
  if (!raw) return out;
  const cleaned = String(raw).replace(/```[a-zA-Z]*/g, "");
  const jsonish = /"speaker"\s*:/.test(cleaned);
  if (jsonish) {
    const re = /"speaker"\s*:\s*"(pbp|color)"\s*,\s*"text"\s*:\s*"((?:[^"\\]|\\.)*)"/gi;
    let m;
    while ((m = re.exec(cleaned))) {
      let t = m[2];
      try { t = JSON.parse('"' + m[2] + '"'); } catch (e) { t = m[2].replace(/\\"/g, '"').replace(/\\n/g, " "); }
      out.push({ speaker: m[1].toLowerCase(), text: t.trim() });
    }
    if (out.length) return out;
  }
  const lineRe = /^\s*(?:\[(\d+)\]|(\d+)[.)])?\s*(PBP|COLOR)\s*[:\-–—]\s*(.*)$/i;
  let last = null;
  cleaned.split(/\r?\n/).forEach((rawLine) => {
    const line = rawLine.replace(/^\s*[*_#>•]+\s*/, "").replace(/\*\*/g, "").replace(/__/g, "");
    if (!line.trim()) return;
    const m = line.match(lineRe);
    if (m) {
      last = { speaker: m[3].toLowerCase(), text: (m[4] || "").trim(), idx: m[1] || m[2] ? parseInt(m[1] || m[2], 10) : undefined };
      out.push(last);
    } else if (last && !/^(##|HIGHLIGHTS|LOWLIGHTS|CASUALTIES|SEGMENT)/i.test(line.trim()) && !/^\s*[-•]\s/.test(line)) {
      last.text += " " + line.trim();
    }
  });
  return out.filter((l) => l.text && l.text.length > 1);
}
function parseExtras(raw) {
  const res = { segment: [], highlights: [], lowlights: [], casualties: [] };
  if (!raw) return res;
  const text = String(raw).replace(/```[a-zA-Z]*/g, "");
  const sect = { segment: [], highlights: [], lowlights: [], casualties: [] };
  let cur = "segment";
  text.split(/\r?\n/).forEach((line) => {
    const h = line.replace(/[*#_:]/g, "").trim().toUpperCase();
    if (h === "SEGMENT" || h === "DESK SEGMENT" || h === "EXTENDED SEGMENT") { cur = "segment"; return; }
    if (h === "HIGHLIGHTS") { cur = "highlights"; return; }
    if (h === "LOWLIGHTS") { cur = "lowlights"; return; }
    if (h === "CASUALTIES") { cur = "casualties"; return; }
    sect[cur].push(line);
  });
  res.segment = parseScript(sect.segment.join("\n"));
  ["highlights", "lowlights", "casualties"].forEach((k) => {
    res[k] = sect[k].map((l) => spoken(l.replace(/^\s*[-•*\d.)]+\s*/, "").trim())).filter((l) => l && !/^none\.?$/i.test(l) && l.length > 3);
  });
  return res;
}

// ---- digest: the numbers the announcers are allowed to quote (same data the box score displays) ----
function buildDigest(summary) {
  const box = summary.boxScore || {};
  const nameTeam = (n) => (summary.rosters && summary.rosters.A.includes(n) ? summary.teamAName : summary.teamBName);
  const cols = (summary.columns || []).filter((c) => !["fp", "participation"].includes(c.k));
  const lines = [];
  if (summary.gameScore) lines.push(`GAME SCORE: ${summary.teamAName} ${summary.gameScore.A} — ${summary.gameScore.B} ${summary.teamBName}`);
  lines.push(`FANTASY POINTS: ${summary.teamAName} ${summary.fpScore.A} — ${summary.fpScore.B} ${summary.teamBName}`);
  if (summary.resultLine) lines.push(`RESULT: ${summary.resultLine}`);
  if (summary.winner) lines.push(`WINNER: ${summary.winner}`);
  ["A", "B"].forEach((s) => {
    const ts = summary.teamStats && summary.teamStats[s];
    if (ts && ts.length) lines.push(`TEAM STATS ${s === "A" ? summary.teamAName : summary.teamBName}: ` + ts.map((t) => `${t.label} ${t.value}`).join(", "));
  });
  const ranked = Object.entries(box).sort((a, b) => b[1].fp - a[1].fp);
  lines.push("TOP FANTASY PERFORMERS: " + ranked.slice(0, 5).map(([n, b], i) => `${i + 1}. ${n} of ${nameTeam(n)}, ${b.fp}`).join("; "));
  const leaders = [];
  cols.forEach((c) => {
    const vals = Object.entries(box).filter(([, b]) => typeof b[c.k] === "number" && b[c.k] > 0).sort((a, b) => b[1][c.k] - a[1][c.k]).slice(0, 2);
    if (vals.length) leaders.push(`${c.label}: ` + vals.map(([n, b]) => `${n} ${r1(b[c.k])}`).join(", "));
  });
  if (leaders.length) lines.push("STAT LEADERS — " + leaders.join(" | "));
  const cats = Object.entries(box).filter(([, b]) => b.catastrophe);
  if (cats.length) lines.push("CATASTROPHES: " + cats.map(([n, b]) => `${n} of ${nameTeam(n)}, ${b.catastrophe}, ${b.penalty} fantasy points`).join("; "));
  const rows = Object.entries(box).map(([n, b]) => {
    const parts = cols.filter((c) => typeof b[c.k] === "number" && b[c.k] !== 0).map((c) => `${c.label}=${r1(b[c.k])}`);
    if (b.role) parts.unshift(String(b.role));
    return `${n} of ${nameTeam(n)}: ${parts.join(", ")}${parts.length ? ", " : ""}FP=${b.fp}`;
  });
  lines.push("FULL BOX SCORE (zeros omitted):\n" + rows.join("\n"));
  return lines.join("\n");
}

// spoken names for box score columns, [singular, plural]
const BB_SAY = Object.fromEntries(Object.entries({
  passCmp: "completion", passYd: "passing yard", passTD: "passing touchdown", rushYd: "rushing yard", rushTD: "rushing touchdown", rec: "reception", recYd: "receiving yard", recTD: "receiving touchdown", solo: "solo tackle", sacks: "sack", defInt: "interception", fgMade: "field goal", defTD: "return or defensive touchdown",
  pts: "point", reb: "rebound", ast: "assist", stl: "steal", blk: "block", hitsB: "hit", hr: "home run", rbi: "run batted in", runs: "run scored", sb: "stolen base", kP: "strikeout pitched",
  chall: "challenge contribution", stars: "challenge star", immun: "immunity win", idolFound: "idol found", dmg: "damage point", hits: "hit", comps: "component destroyed", kos: "knockout",
  caps: "piece captured", checks: "check", blocks: "block", strikes: "strike", kd: "knockdown", dogs: "hot dog eaten", perfect: "perfect score", matchWin: "matchup win", matchW: "match win",
  shelter: "shelter task", food: "food task", water: "water find", hunts: "successful hunt", fires: "fire task", deals: "deal", interest: "interested investor", sec: "second dancing", solo_: "solo", freeze: "freeze",
  faceoffsWon: "face-off won", answers: "board answer", topAnswers: "top answer", steals: "steal", clues: "clue", objectives: "objective", rooms: "room cleared", cleared: "obstacle cleared",
  roasts: "joke", punchlines: "punchline", roundWins: "round win", obstacles: "obstacle cleared", evWin: "event win", gameW: "game win", hole: "cornhole", catches: "catch", dodges: "dodge",
  civilians: "civilian rescued", floors: "floor cleared", correct: "correct answer", hr_: "home run", elims: "elimination", assists: "assist", headshots: "headshot", wins: "win", punchesLanded: "punch landed", knockdownsScored: "knockdown scored",
  eventsWon: "event win", pendants: "pendant", puzzles: "puzzle", guards: "guard handled", rescues: "rescue", legsW: "leg won", pins: "pin", squares: "square", winCaps: "winning capture", carrierKills: "carrier stop", actuators: "actuator", eventWin: "event win",
}).map(([k, w]) => {
  const odd = { "run batted in": "runs batted in", "hot dog eaten": "hot dogs eaten", "second dancing": "seconds dancing", "punch landed": "punches landed", catch: "catches" };
  const done = w.match(/^(.+?) (won|eaten|cleared|rescued|destroyed|captured|handled|found|pitched|landed|scored)$/);
  return [k, [w, odd[w] || (done ? `${done[1]}s ${done[2]}` : `${w}s`)]];
}));

// ---- post-event desk: the Storyteller recaps what happened, the Expert explains why, all from the final box score ----
function templatePbp(l) {
  const t = ensureText(l);
  return [{ speaker: l.raw === "color" ? "color" : "pbp", text: String(t.text).replace(/\s+/g, " ").trim(), energy: 0 }];
}
function templateExtras(summary) {
  const box = summary.boxScore || {};
  const sideOf = (n) => (summary.rosters && summary.rosters.A.includes(n) ? "A" : "B");
  const nameTeam = (n) => (sideOf(n) === "A" ? summary.teamAName : summary.teamBName);
  const ranked = Object.entries(box).sort((a, b) => b[1].fp - a[1].fp);
  const top = ranked[0], second = ranked[1], bottom = ranked[ranked.length - 1];
  const cats = Object.entries(box).filter(([, b]) => b.catastrophe);
  // engines record a catastrophe as a phrase, or as a number with or without a separate penalty
  const mishap = (n, b) => { const c = b.catastrophe; if (typeof c !== "string") return `${n} suffered a catastrophe.`; return /^(suffers|is |has |was |falls|takes)/i.test(c) ? `${n} ${c}.` : `For ${n}, it was ${c}.`; };
  const cost = (b) => { const v = typeof b.penalty === "number" ? b.penalty : typeof b.catastrophe === "number" && b.catastrophe < 0 ? b.catastrophe : 0; return Math.abs(v); };
  const fp = summary.fpScore || { A: 0, B: 0 }, gs = summary.gameScore, win = summary.winner;
  const seg = [];
  const pb = (text, energy) => seg.push({ speaker: "pbp", text, energy: energy || 0 });
  const col = (text) => seg.push({ speaker: "color", text, energy: 0 });
  const score = gs ? `The final score: ${summary.teamAName} ${gs.A}, ${summary.teamBName} ${gs.B}.` : `In fantasy points: ${summary.teamAName} ${fp.A}, ${summary.teamBName} ${fp.B}.`;
  pb(`Welcome back to the desk, friends! ${win ? `${win} has won it. ` : ""}${score}`, 1);
  // the stat columns that actually carry points, so the breakdown explains the total
  const key = bbKey(summary);
  const cols = (summary.columns || []).filter((c) => !["fp", "participation"].includes(c.k) && key.some((k) => k.words === bbWords(c.label || c.k)));
  const breakdown = (b) => cols.filter((c) => typeof b[c.k] === "number" && b[c.k] > 0)
    .map((c) => { const k = key.find((q) => q.words === bbWords(c.label || c.k)); return { n: r1(b[c.k]), label: k.label, v: b[c.k] * k.pts }; })
    .filter((x) => x.v > 0).sort((a, c) => c.v - a.v).slice(0, 3).map((x) => (x.label === "damage" ? `${x.n} damage` : `${x.label} ${x.n === 1 ? "once" : x.n === 2 ? "twice" : `${x.n} times`}`)).join(", ");
  const statLine = (b) => (summary.columns || []).filter((c) => BB_SAY[c.k] && typeof b[c.k] === "number" && b[c.k] > 0).slice(0, 4)
    .map((c) => { const n = r1(b[c.k]), w = c.k === "solo" && summary.eventLabel !== "Football" ? ["solo performance", "solo performances"] : BB_SAY[c.k]; return `${n} ${w[n === 1 ? 0 : 1]}`; }).join(", ");
  const matched = (b) => cols.reduce((s, c) => { const k = key.find((q) => q.words === bbWords(c.label || c.k)); return s + (typeof b[c.k] === "number" && k ? b[c.k] * k.pts : 0); }, 0);
  const story = (b) => { if (summary.weights && matched(b) >= Math.max(0, b.fp) * 0.5 && breakdown(b)) return breakdown(b); return statLine(b); };
  if (top) {
    pb(`And the brightest star on the board: ${top[0]} of ${nameTeam(top[0])}, with ${top[1].fp} fantasy points!`, 2);
    const how = story(top[1]), total = fp[sideOf(top[0])];
    const share = total > 0 && top[1].fp > 0 ? Math.round((top[1].fp / total) * 100) : 0;
    col(`${how ? `Here is how it was built: ${how}.` : "A strong total."}${share ? ` That is ${share} percent of the team's fantasy score from one competitor.` : ""}`);
    const p = bbProfile(top[0]);
    if (p) col(`For the record, ${top[0]} is ${bbHeight(p)} and ${p.w} pounds.`);
  }
  if (second) {
    pb(`Do not overlook ${second[0]}, friends. ${second[1].fp} for ${nameTeam(second[0])}!`, 1);
    const gap = r1(top[1].fp - second[1].fp);
    col(gap === 0 ? "Level with the leader, to the decimal. Rare." : `Only ${gap} behind the top mark.${story(second[1]) ? ` Built on ${story(second[1])}.` : ""}`);
  }
  if (win) {
    const ws = win === summary.teamAName ? "A" : "B", ls = ws === "A" ? "B" : "A", d = r1(fp[ws] - fp[ls]);
    if (d < 0) { pb("A curious one on the ledger, is it not?", 1); col(`Very. ${win} won the event while trailing by ${Math.abs(d)} fantasy points. Result and fantasy sheet disagree, and your matchup follows the points.`); }
    else if (d > 0) col(`In fantasy terms the winning margin was ${d} points.`);
  }
  if (summary.resultLine && !gs) col(`The official line. ${String(summary.resultLine).replace(/[.!?]*$/, ".")}`);
  cats.slice(0, 2).forEach(([n, b]) => pb(`We must mention the misfortune. ${mishap(n, b)}`, 0));
  const costs = cats.slice(0, 2).filter(([, b]) => cost(b)).map(([n, b]) => `${n} lost ${cost(b)} points to catastrophe`);
  if (costs.length) col(`${costs.join(", and ")}.`);
  pb("That is our broadcast! From both of us at the desk, thank you for your company, and good night!", 1);
  col("Good night, all. Check the box score.");
  return {
    segment: seg,
    highlights: ranked.slice(0, 3).map(([n, b]) => `${n} of ${nameTeam(n)} led the way with ${b.fp} fantasy points.`),
    lowlights: bottom ? [`${bottom[0]} of ${nameTeam(bottom[0])} had a rough one at ${bottom[1].fp} fantasy points.`] : [],
    casualties: cats.map(([n, b]) => `${mishap(n, b)}${cost(b) ? ` Cost: ${cost(b)} fantasy points.` : ""}`),
  };
}

const PBP_SYSTEM = `You are calling LIVE play-by-play for "Fan Fiction Fantasy Stars," a fictional crossover sports league where characters from all of fiction compete. Two personas alternate:
- PBP: fast, energetic, light, funny, in-the-moment play-by-play announcer, calling each play AS IT HAPPENS (never a recap, never past-tense post-game talk).
- COLOR: a huge nerd color commentator who knows deep trivia and lore about every character competing and drops fun facts between plays.

You are given a numbered, chronological list of plays that already happened. Call them LIVE and in order. Write at least one PBP line for EVERY numbered play. COLOR may add a line after a play (use the same number) roughly every 2 to 4 plays.

PAINT THE PICTURE — THE MOST IMPORTANT RULE:
Do not merely report that something happened. SHOW it. Each play has fields (player, target, role, genre, angle, moment, look, delivery, crowd, statementType, text...). Use them to stage the scene and, where it involves speech or performance, VOICE IT.
- Roast Battle: actually deliver the roast in character. Quote the punchline in single quotes, then give the room's reaction.
- Battle of the Bands: describe what the song SOUNDS like, how the player looks on stage, what the solo does to the room.
- Hollywood Squares: voice the celebrity's true-or-false statement (bluff or honest, per statementType), then the contestant's read and the outcome.
- Global Guts: PBP becomes a Mike O'Malley-style host: loud, hyped, kid-show energy, hollering the competitor's name, "DO YOU HAVE IT?!" build-ups. COLOR becomes a Mo Quirk-style British co-host: crisp, precise, rules-focused, calling out technique and results with brisk authority. Name the actual event drawn each round, describe the obstacle, and treat the Aggro Crag finale as the huge climax with the winner claiming their glowing piece of the rock.
- Football: call it like a game: down and distance feel, the route, the hit, the stat line after the big plays.
- Track & Field: call it like a meet broadcaster: the discipline, the approach, the release or the leap, the exact mark from the play's fields, and the running event tally.
- Corn Hole: call it like a backyard tournament broadcast. Name the doubles teams, the holes and woodies, the big rounds, the games and matches won, and the super ability rerolls.\n- Haunted House Gauntlet: call it like a horror night. Name the ghost touches and who gets frightened, the scares resisted, the objectives and rooms, the artifacts, the safe house, and who survives to dawn.\n
- Battle Bots: call it like a robot combat broadcast. Name the robots by their drivers, the weapon hits, the armor and weapons torn off, the immobilizations with the ten count, the knockouts, and the judges decision if the buzzer sounds.\n- Chess Boxing: call the alternating rounds. In chess rounds name the captures, checks and material lead. In boxing rounds name the strikes, blocks and knockdowns. Make the checkmate or knockout feel huge.\n- American Gladiators: call each event by name, Assault, Joust, Powerball, Pyramid, and the Eliminator finale. Name the gladiator each contestant faces and the obstacle where a run falls apart.\n
- Naked & Afraid: it is a day by day survival story. Name the day, the daily task, who found water or made the hunt, and the gut punch when a team fails the task and has to eliminate one of its own.
- Arm Wrestling: call it like a bracket broadcast. Round number, who is on the table, the pins in each best of three, and who is still standing for each team.
- Prison Break: stage the breakout. The cell, the guards, the diversion, the alarm and the extra guards it brings, the rescue of a trapped teammate, the one use of an ability, and the run for extraction.
- Capture the Flag: describe the course, the flag runs, the handoffs, the tags, who is carrying, how long they have held it.
- Physical events: describe the actual movement: the footwork, the impact, the recovery.

STATS MUST MATCH THE BOX SCORE (very important): any number you say aloud (yards, counts, points, times, scores, running totals) must come from the play's own fields (including nth, runFp, yards, tally) or from the DIGEST below. Never invent a statistic or a result. Invent flavor, never numbers and never outcomes. If you are unsure of a number, describe it without one. Catastrophes are real and cost points, so react to them honestly.

LENGTH: pure transition calls stay short and punchy (10 to 25 words). Dialogue and visuals may run up to 45 words. For BIG moments (touchdowns, knockouts, captures, catastrophes, finales, record-setting plays) really vamp it up: up to 70 words with build-up, the call, and the crowd.

This script is read aloud by voice actors: full, natural, speakable sentences. No stage directions, no brackets, no parentheses, no emojis, no abbreviations. NEVER put scoring, stats or side notes in parentheses or brackets, because the voice actors read them out and it sounds broken. If a side note matters, say it as its own short sentence. Say points in words, for example five points, never plus five. Use single quotes for any quoted speech.

OUTPUT FORMAT — plain lines only, no JSON, no markdown, no preamble:
[3] PBP: the call for play 3
[3] COLOR: optional nerd aside after play 3
[4] PBP: the call for play 4`;

const EXTRAS_SYSTEM = `You are writing the POST-EVENT broadcast segment for "Fan Fiction Fantasy Stars," the extended studio wrap-up that airs right after the live play-by-play. Same two personas: PBP (energetic, light, funny host) and COLOR (a huge lore nerd). This is SEPARATE, ADDITIONAL voice-over material and should be MEATY.

Cover in natural conversational flow:
- The turning point of the event and why it swung
- A real argument between PBP and COLOR over who the MVP was, both citing the actual stat lines
- Replay-style re-living of the two or three biggest moments, re-voicing the best lines and visual beats in richer detail
- COLOR going deep on lore: how these characters' origins, powers, rivalries or canon history explain what we just watched
- Any catastrophes (they cost points) and the participation floor: everyone who played earns something
- A look ahead at what this means for both teams

Base everything strictly on the DIGEST and the play log. Every number you say must appear in the digest or the log. Never contradict a result. Invent vivid color, dialogue and detail, never statistics or outcomes. Use single quotes for quoted speech.
Written to be read aloud: full speakable sentences, no stage directions, no brackets, no parentheses, no emojis. Never put scoring or side notes in parentheses; say them as their own sentences.

If the event is Global Guts, use the same two personas in post-show mode: the hyped American host and the crisp British co-host recapping the four drawn events and the Aggro Crag climb, congratulating the Crag winner on their piece of the rock.

OUTPUT FORMAT — plain text, exactly these headers, no JSON, no markdown:
SEGMENT
PBP: ...
COLOR: ...
(18 to 28 lines in total, each up to 60 words)
HIGHLIGHTS
- one vivid full sentence (3 to 5 items)
LOWLIGHTS
- one vivid full sentence (2 to 3 items)
CASUALTIES
- one vivid full sentence per catastrophe or dramatic casualty (write NONE if there were none)`;

async function runPool(tasks, limit) {
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, tasks.length) }, async () => {
    while (next < tasks.length) { const i = next++; await tasks[i](); }
  });
  await Promise.all(workers);
}

async function generateNarrativeAI({ eventLabel, eventDesc, teamAName, teamBName, duration, summary, orderedLog, onUpdate }) {
  const log = (orderedLog || []).map(ensureText);
  const total = log.length;
  const digest = buildDigest(summary);
  const fc = makeFactChecker(summary, log, eventLabel, eventDesc), fcStats = newFactStats();
  const ctx = `EVENT: ${eventLabel} (${duration} length)${eventDesc ? " — " + eventDesc : ""}\n${teamAName} vs ${teamBName}\n\nDIGEST (the only numbers you may quote besides each play's own fields):\n${digest}`;
  const status = { pbp: "pending", extras: "pending", errors: [], model: null, factCheck: fcStats };
  const chunkSize = 9;
  const chunks = [];
  for (let i = 0; i < total; i += chunkSize) chunks.push({ start: i, items: log.slice(i, i + chunkSize), lines: null });
  const extrasHolder = { value: null };

  const assemble = (final) => {
    const pbp = [];
    for (let c = 0; c < chunks.length; c++) {
      if (!chunks[c].lines) { if (final) chunks[c].lines = chunks[c].items.flatMap((l, k) => templatePbp(l, chunks[c].start + k, total)); else break; }
      pbp.push(...chunks[c].lines);
    }
    const ex = extrasHolder.value;
    return {
      playByPlay: spokenLines(pbp),
      extendedSegment: ex ? spokenLines(ex.segment) : [],
      highlights: ex ? spokenLines(ex.highlights) : [],
      lowlights: ex ? spokenLines(ex.lowlights) : [],
      casualties: ex ? spokenLines(ex.casualties) : [],
      status: { ...status },
      pending: !final,
      progress: { done: chunks.filter((c) => c.lines).length + (extrasHolder.value ? 1 : 0), of: chunks.length + 1 },
    };
  };
  const push = () => { if (onUpdate) { try { onUpdate(assemble(false)); } catch (e) { /* ignore UI errors */ } } };

  const chunkTask = (c, ci) => async () => {
    const isFirst = ci === 0, isLast = ci === chunks.length - 1;
    const user = `${ctx}\n\nYOUR SEGMENT: plays ${c.start + 1} through ${c.start + c.items.length} of ${total}.\n` +
      (isFirst ? "You are opening the broadcast: fold a quick welcome and scene-setting into your first line.\n" : "The broadcast is already underway: no greeting and no re-introductions.\n") +
      (isLast ? "These are the last plays of the event: fold a sign-off into your final line.\n" : "More action follows these plays: do not wrap up or summarize.\n") +
      `\nPLAYS:\n` + c.items.map((l, k) => `[${c.start + k + 1}] ${JSON.stringify(l)}`).join("\n");
    let lastErr = null;
    for (let attempt = 0; attempt < 2 && !c.lines; attempt++) {
      try {
        const r = await callClaude(PBP_SYSTEM, user, 2600);
        status.model = r.model;
        const parsed = parseScript(r.text);
        const byIdx = {};
        parsed.forEach((l) => { const k = l.idx; if (k != null) (byIdx[k] = byIdx[k] || []).push(l); });
        const ordered = [];
        let aiCount = 0;
        c.items.forEach((item, k) => {
          const gi = c.start + k + 1;
          let got = byIdx[gi];
          if ((!got || !got.length) && Object.keys(byIdx).length === 0) got = null; // no numbering at all: handled below
          if (got && got.length) { if (checkPlayLines(fc, got, fcStats, `play ${gi}`)) { got.forEach((l) => ordered.push({ speaker: l.speaker, text: l.text })); aiCount++; } else ordered.push(...templatePbp(item, c.start + k, total)); }
          else if (Object.keys(byIdx).length) ordered.push(...templatePbp(item, c.start + k, total).slice(0, 1));
        });
        if (Object.keys(byIdx).length === 0 && parsed.length) {
          const okLines = parsed.filter((l) => checkPlayLines(fc, [l], fcStats, `chunk ${ci + 1}`));
          okLines.forEach((l) => ordered.push({ speaker: l.speaker, text: l.text }));
          aiCount = okLines.length;
          const pbpN = parsed.filter((l) => l.speaker === "pbp").length;
          for (let k = pbpN; k < c.items.length; k++) ordered.push(...templatePbp(c.items[k], c.start + k, total).slice(0, 1));
        }
        if (aiCount === 0) throw new Error("model reply had no usable lines");
        c.lines = ordered;
      } catch (e) { lastErr = e; }
    }
    if (!c.lines) { status.errors.push(`play-by-play part ${ci + 1}: ${lastErr ? lastErr.message : "failed"}`); c.lines = c.items.flatMap((l, k) => templatePbp(l, c.start + k, total)); c.fallback = true; }
    push();
  };
  const extrasTask = async () => {
    const stride = Math.max(1, Math.ceil(total / 30));
    const keyPlays = log.map((l, i) => ({ i: i + 1, t: l.text })).filter((x, i) => i % stride === 0 || i === total - 1).slice(0, 34);
    let lastErr = null;
    for (let attempt = 0; attempt < 2 && !extrasHolder.value; attempt++) {
      try {
        const r = await callClaude(EXTRAS_SYSTEM, `${ctx}\n\nKEY PLAYS FROM THE LOG:\n${keyPlays.map((x) => `[${x.i}] ${x.t}`).join("\n")}\n\nWrite the post-event desk segment now.`, 5200);
        status.model = r.model;
        const parsed = filterExtras(fc, parseExtras(r.text), fcStats);
        if (parsed.segment.length < 4) throw new Error("model reply had too few lines");
        extrasHolder.value = parsed;
      } catch (e) { lastErr = e; }
    }
    if (!extrasHolder.value) { status.errors.push(`desk segment: ${lastErr ? lastErr.message : "failed"}`); extrasHolder.value = templateExtras(summary); extrasHolder.fallback = true; }
    push();
  };

  const tasks = chunks.map((c, ci) => chunkTask(c, ci));
  tasks.push(extrasTask);
  await runPool(tasks, 2);
  const anyPbpFallback = chunks.some((c) => c.fallback);
  status.pbp = anyPbpFallback ? (chunks.every((c) => c.fallback) ? "template" : "partial") : "ai";
  status.extras = extrasHolder.fallback ? "template" : "ai";
  return assemble(true);
}

// ============================= BUILT-IN BROADCAST BOOTH v3 (no AI calls) =============================
// Two commentators, written entirely inside the app from the play log, box score, scoring sheet and competitor data.
//   THE STORYTELLER (speaker "pbp"): vintage golden-age radio play-by-play. Narrates WHAT is happening.
//   THE EXPERT      (speaker "color"): British analyst. Explains WHY it matters.
// Accuracy rules: nothing is said about the competition unless a log field, the box score, the scoring sheet or the
// competitor database says it. No invented crowd, replays, history, movement or measurements.
// Every line carries energy 0 (lull), 1 (developing) or 2 (critical), which the voices use for pacing.
const BB_BIG_RE = /\bko\b|knockout|knocked out|touchdown|\btd\b|home run|finale|champion|escapes?\b|pinned|checkmate|rescue|flawless|sweep|upset|clutch|perfect|buzzer|fastest|completes the entire|clears the room|destroyed|immobiliz|knockdown|bonus round|wins\b|pick.six|eliminates|last one standing|lead change|takes the lead/i;
const BB_CAT_RE = /catastroph|meltdown|disaster/i;
const BB_PBP = {
  welcome: [
    "Good evening, ladies and gentlemen, and welcome to {E}! It is {A} against {B}, and I could not be happier to have you along!",
    "A very warm hello to you, friends, wherever you are listening! This is {E}, with {A} meeting {B}!",
    "Pull up a chair and make yourself comfortable, because it is time for {E}! {A} and {B} are on the card tonight!",
  ],
  card: ["Leading the ratings for {A}: {a}. And for {B}: {b}. Remember those names!", "Top of the card for {A} stands {a}, and answering for {B} is {b}!"],
  away: ["And away we go!", "Here we go, friends!", "Let the contest begin!"],
  calm: ["Now then,", "Meanwhile,", "Next,", "And so,", "Moving along,", "Here now,", "Take note,", "Elsewhere,"],
  rising: ["Watch this now!", "Here is a development!", "Oh, this is brewing!", "Things are picking up!", "Now we are cooking!", "Lean in, friends!", "Here comes something!", "The tempo climbs!", "Look sharp!", "There is a spark!"],
  big: ["Oh, my stars!", "Great Caesar's ghost!", "Hold on to your hats!", "Sound the trumpets!", "Ladies and gentlemen!", "Well, I never!", "Stop everything!", "By golly!", "Saints alive!", "There it is!", "What a thunderbolt!", "Oh, glory be!", "Jumping Jupiter!", "Feast your ears on this!"],
  tag: ["Magnificent!", "A thing of beauty!", "Splendid, just splendid!", "I am out of my chair!", "Somebody frame that one!", "What a moment to be alive!", "Oh, that was grand!", "My word, what theatre!"],
  claim: ["I say that may be the finest stroke of the evening!", "Friends, I doubt we will see a richer moment than that!", "That has to be the biggest one yet!"],
  grave: ["Oh, dear. Hold the music.", "Friends, there is trouble.", "Now that is a heartbreaker.", "Oh, no. No, no.", "A dark turn, I am afraid."],
  toss: ["What do you make of it?", "Enlighten us!", "Give us the particulars!", "Your professional opinion?", "Tell the good people why!", "What say you?", "Put that in plain English for me!"],
  back: ["Marvelous. Onward!", "You heard the lady. Onward!", "I stand educated!", "Noted, and I shall pretend I knew it!", "Beautifully put!"],
};
const BB_COL = {
  hello: ["Lovely to be here.", "Evening, all.", "Very glad to be with you."],
  agree: ["For once, the sheet agrees with you. Nothing so far has paid more.", "I checked. You are right. Nothing called so far has paid better."],
  differ: ["I will quibble. {Q} earned {y} on a single play earlier. This one paid {x}.", "Not on points, I am afraid. {Q} had a play worth {y}. This was {x}.", "Steady on. {Q}'s earlier effort paid {y}, against {x} here."],
  wry: ["Not one for the scrapbook.", "We shall say no more about that.", "A learning experience, as they say.", "Rather less than ideal.", "One imagines there will be notes."],
  praise: ["Genuinely excellent work.", "Credit where it is due. That is high class.", "Very, very tidy.", "I am impressed, and I do not say that lightly."],
};
function bbOrd(n) { const v = n % 100; const s = ["th", "st", "nd", "rd"]; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
const bbPlural = (n, w) => `${n} ${w}${Math.abs(Number(n)) === 1 ? "" : "s"}`;
function bbClean(t) {
  let s = String(t == null ? "" : t).replace(/\s+/g, " ").trim();
  s = s.replace(/^((?:Match|Matchup|Round|Drive|Game|Day|Step|Heat|Bout|Question|Stage|Play|Week|Hour|Event|Inning)\s*\d+[^:]{0,60}):\s*/i, (m, a) => a.replace(/^(\w)/, (c) => c.toUpperCase()) + ", ");
  s = s.replace(/\s+[—–]\s+/g, ", ").replace(/\s*\([^)]*\)/g, "");
  s = s.replace(/\b([A-Z]{4,})\b/g, (m) => m.toLowerCase()).replace(/(^|[.!?]\s+)([a-z])/g, (m, pre, c) => pre + c.toUpperCase());
  s = s.replace(/\b([Aa]) (8|11|18)\b/g, "$1n $2").replace(/\b1 carries\b/g, "1 carry").replace(/\b1 catches\b/g, "1 catch").replace(/\b1 yards\b/g, "1 yard").replace(/\b1 sacks\b/g, "1 sack").replace(/\b1 points\b/g, "1 point");
  if (!/[.!?]["']?$/.test(s)) s += ".";
  return s;
}
// A deck never deals the same phrase twice until every phrase has been used.
function bbDeck(bank) {
  const piles = {};
  const shuffle = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  return (key, once) => { if (!piles[key]) piles[key] = shuffle(bank[key]); if (!piles[key].length) { if (once) return null; piles[key] = shuffle(bank[key]); } return piles[key].pop(); };
}
const bbWords = (s) => String(s || "").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9 ]+/g, " ").trim();
const bbLabel = (s) => String(s || "").replace(/\s*\([^)]*\)/g, "").split(",")[0].trim().toLowerCase().replace(/\btd\b/g, "touchdown").replace(/\bko\b/g, "K O");
function bbProfile(n) { return typeof POOL_BY_NAME !== "undefined" ? POOL_BY_NAME[n] || null : null; }
function bbHeight(p) { const f = Math.floor(p.hi / 12), i = p.hi % 12; return f ? `${bbPlural(f, "foot").replace("foots", "feet")}${i ? " " + i : ""}` : bbPlural(p.hi, "inch").replace("inchs", "inches"); }
const BB_ATTR = { str: ["st", "strength"], con: ["co", "constitution"], dex: ["dx", "dexterity"], wis: ["wi", "wisdom"], int: ["it", "intelligence"], cha: ["ch", "charisma"], lck: ["lk", "luck"] };
function bbKey(summary) {
  return ((summary && summary.scoringKey) || []).filter((k) => /^-?[0-9.]+$/.test(String(k.pts).trim())).map((k) => ({ label: bbLabel(k.label), words: bbWords(k.label), pts: Number(k.pts), raw: String(k.label) }))
    .filter((k) => k.label && !/participation/i.test(k.raw));
}

// ---------- THE EXPERT: every method returns a line built only from supplied data, or null ----------
function bbExpert({ summary, key, weights, noBio }) {
  const done = { score: new Set(), bio: new Set(), body: new Set(), attr: new Set(), pair: new Set() };
  const used = {};
  const vary = (id, list) => { used[id] = (used[id] || 0) + 1; return list[(used[id] - 1) % list.length]; };
  const best = key.reduce((m, k) => Math.max(m, k.pts), 0);
  const bios = typeof CHAR_BIOS !== "undefined" ? CHAR_BIOS : {};
  const top = weights ? Object.entries(weights).filter(([k, v]) => BB_ATTR[k] && v > 0).sort((a, b) => b[1] - a[1])[0] : null;
  const findKey = (l) => {
    const exact = (x) => { const w = bbWords(x); return w ? key.find((k) => k.words === w) : null; };
    return exact(l.action) || exact(l.type) || null;
  };
  return {
    findKey,
    scoring(l, said) {
      const k = findKey(l); if (!k || done.score.has(k.words) || done.score.size >= 7) return null;
      if (/worth|plus [\d.]+|\d+ points?\b|costs/i.test(said)) return null; // already said on air
      done.score.add(k.words);
      if (k.pts < 0) return vary("neg", [`That is a debit. The sheet takes ${Math.abs(k.pts)} for ${k.label}.`, `Mind the minus column. ${k.label.charAt(0).toUpperCase() + k.label.slice(1)}: ${k.pts}.`]);
      if (k.pts === 0) return null;
      if (k.pts === best) return `Now that matters. On this sheet, ${k.label} pays ${k.pts}. Nothing is richer.`;
      return vary("pos", [`Why it counts: ${k.label} is worth ${k.pts} here.`, `On the scoring sheet, ${k.label} pays ${k.pts}.`, `Technically speaking, that is ${k.label}. Value, ${k.pts}.`, `Bank it. The rules give ${k.pts} for ${k.label}.`, `Note the category. ${k.label.charAt(0).toUpperCase() + k.label.slice(1)}, valued at ${k.pts}.`]);
    },
    count(l) {
      if (!l.player || !(l.nth >= 3)) return null;
      const k = findKey(l); if (!k || k.pts <= 0 || l.pts !== k.pts) return null;
      return vary("count", [`Pattern forming. ${l.player} now has ${l.nth} in that category, ${r1(l.nth * k.pts)} points from it alone.`, `Repetition pays. That is number ${l.nth} of its kind for ${l.player}.`, `${l.player} again, same column. ${l.nth} of them. Consistency, that.`]);
    },
    total(l) {
      if (!l.player || typeof l.runFp !== "number" || l.runFp < 8) return null;
      const id = l.player + ":" + Math.floor(l.runFp / 15); if (done.attr.has(id)) return null; done.attr.add(id);
      return vary("total", [`Running tally for ${l.player}: ${r1(l.runFp)} event points from the action so far.`, `Keep a pencil on ${l.player}. ${r1(l.runFp)} points and counting.`, `By my sheet, ${l.player} has climbed to ${r1(l.runFp)}.`, `That lifts ${l.player} to ${r1(l.runFp)}. Meaningful numbers.`]);
    },
    tape(winner, loser) {
      const a = bbProfile(winner), b = bbProfile(loser); if (!a || !b) return null;
      const id = [winner, loser].sort().join("|"); if (done.pair.has(id) || done.pair.size >= 5) return null;
      const dw = a.w - b.w, dh = a.hi - b.hi;
      let line = null;
      if (dw <= -40) line = vary("under", [`Against the scales, that. ${winner} gives away ${Math.abs(dw)} pounds to ${loser} and still comes out ahead.`, `Physics lodges a complaint. ${winner} is ${Math.abs(dw)} pounds lighter than ${loser}.`]);
      else if (dw >= 40) line = vary("over", [`Mass tells a story. ${winner} carries ${dw} pounds more than ${loser}.`, `On the scales it is lopsided: ${a.w} pounds for ${winner}, ${b.w} for ${loser}.`]);
      else if (Math.abs(dh) >= 6) line = `Note the height. ${winner} stands ${bbHeight(a)}, ${loser} ${bbHeight(b)}.`;
      if (line) done.pair.add(id);
      return line;
    },
    attribute(name) {
      if (!top) return null; const p = bbProfile(name); const id = "w:" + name; if (!p || done.attr.has(id)) return null; done.attr.add(id);
      const [f, label] = BB_ATTR[top[0]], v = p[f];
      const verdict = v >= 17 ? "That is elite, out of 20." : v >= 13 ? "A solid mark out of 20." : v >= 9 ? "Middling, out of 20." : "A real weakness, out of 20.";
      if (!done.attr.has("explain")) { done.attr.add("explain"); return `The key attribute here is ${label}, ${top[1]} percent of the base rating. ${name} is rated ${v}. ${verdict}`; }
      return vary("attr", [`Check the ${label} score for ${name}: ${v}. ${verdict}`, `${name}, ${label} ${v}. ${verdict}`, `Biology and ratings. ${name} brings ${label} of ${v}. ${verdict}`]);
    },
    body(name) {
      const p = bbProfile(name); if (!p || done.body.has(name) || done.body.size >= 6) return null; done.body.add(name);
      return vary("body", [`The physical profile on ${name}: ${bbHeight(p)}, ${p.w} pounds.`, `Vital statistics. ${name} measures ${bbHeight(p)} and weighs ${p.w} pounds.`, `For scale, ${name} is ${bbHeight(p)}, ${p.w} pounds on the card.`]);
    },
    bio(name) {
      if (noBio || !bios[name] || done.bio.has(name) || done.bio.size >= 5) return null; done.bio.add(name);
      return `${vary("bio", ["A word on", "Background on", "Worth knowing about", "From the file on", "A quick primer on"])} ${name}. ${bbClean(bios[name][1])}`;
    },
  };
}

// ---------- THE STORYTELLER: turns a structured play into a spoken call using only that play's fields ----------
function bbCaller() {
  const used = {};
  const vary = (id, list) => { if (used[id] == null) used[id] = Math.floor(Math.random() * list.length); return list[used[id]++ % list.length]; };
  return function (l) {
    const P = l.player, V = l.victim, A = l.action ? bbLabel(l.action) : "", Cap = A.charAt(0).toUpperCase() + A.slice(1);
    const plain = () => bbClean(String(l.text).replace(/DISASTER\s*[—–-]?\s*/i, ""));
    if (!l.outcome || !P) return plain();
    if (l.outcome === "success" && A) {
      if (V && l.exchange != null) return vary("duel", [`${P} gets the better of ${V}: ${A}!`, `${Cap}! ${P} takes that exchange from ${V}.`, `${P} and ${V} trade, and it is ${P} with the ${A}!`, `There is ${P}, scoring the ${A} on ${V}!`, `Advantage ${P}! A ${A} at the expense of ${V}.`]);
      if (V) return vary("vs", [`${P} denies ${V}! ${Cap}!`, `${Cap} for ${P}, with ${V} on the other end!`]);
      return vary("ok", [`${P} delivers! ${Cap}!`, `${Cap}! Chalk it up to ${P}.`, `Here is ${P}, and it is good: ${A}!`, `${P} comes through with the ${A}.`, `Into the book for ${P}: ${A}!`, `${P} adds another line to the sheet. ${Cap}!`, `That is ${A}, courtesy of ${P}!`]);
    }
    if (l.outcome === "defense" && A && V) return vary("def", [`${P} slams the door on ${V}! ${Cap}!`, `${V} tries it, and ${P} says no! ${Cap}!`, `Stout work by ${P}, a ${A} to stop ${V}!`]);
    if (l.outcome === "setback") return vary("miss", [`${P} comes up empty.`, `Nothing doing for ${P}.`, `No score for ${P} this time.`, `${P} cannot convert.`, `It gets away from ${P}.`]);
    if (l.outcome === "mishap" && A) return vary("mis", [`Trouble for ${P}: ${A}.`, `Oh, ${P}! That goes down as ${A}.`, `${P} stumbles into the debit column. ${Cap}.`]);
    if (l.outcome === "hit" && V) {
      const m = String(l.text).match(/has (\d+) left/);
      const tail = `${A && !/^(hit|damage|enemy hit)$/.test(A) ? ` ${Cap}!` : ""}${m ? ` ${V} is down to ${m[1]}!` : ""}`;
      return vary("hit", [`${P} tags ${V} for ${l.damage}!`, `A blow from ${P}! ${V} takes ${l.damage}!`, `${P} finds ${V}, ${l.damage} points of damage!`, `Crack! ${P} hits ${V} for ${l.damage}!`]) + tail;
    }
    if (l.outcome === "elimination" && V) {
      const h = String(l.text).match(/with (.+?) credited for the assist/);
      return vary("out", [`${V} is out! ${P} finishes it!`, `Down goes ${V}! ${P} has done it!`, `That is the end of the road for ${V}, and ${P} supplies the final word!`]) + (h ? ` ${h[1]} with the assist!` : "");
    }
    return plain();
  };
}

function buildBroadcast({ eventLabel, teamAName, teamBName, eventDesc, summary, orderedLog }) {
  const raw = (orderedLog || []).some((l) => l.raw);
  const log = (orderedLog || []).map(ensureText), total = log.length;
  const rosters = (summary && summary.rosters) || { A: [], B: [] };
  const everyone = [...rosters.A, ...rosters.B];
  const key = bbKey(summary);
  const pbpDeck = bbDeck(BB_PBP), colDeck = bbDeck(BB_COL);
  const expert = bbExpert({ summary, key, weights: summary && summary.weights, noBio: log.some((l) => /^A little about /.test(l.text)) });
  const call = bbCaller();
  const out = [];
  const say = (speaker, text, energy) => { if (text && !(speaker === "color" && out.some((o) => o.text === text))) out.push({ speaker, text, energy: energy || 0 }); };
  const fill = (t) => t.replace(/\{E\}/g, eventLabel).replace(/\{A\}/g, teamAName).replace(/\{B\}/g, teamBName);

  // ----- opening -----
  const rank = (s) => (rosters[s] || []).slice().sort((x, y) => ((bbProfile(y) || {}).tt || 0) - ((bbProfile(x) || {}).tt || 0))[0];
  const sa = rank("A"), sb = rank("B");
  say("pbp", fill(pbpDeck("welcome")), 1);
  const fmt = String(eventDesc || "").replace(/\s*\([^)]*\)/g, "").match(/[^.!?]+[.!?]+/g);
  say("color", `${colDeck("hello")}${fmt ? " The format, briefly. " + fmt.slice(0, 2).map((x) => x.trim()).join(" ") : ""}`, 0);
  const gains = key.filter((k) => k.pts > 0).sort((a, b) => b.pts - a.pts).slice(0, 3), debits = key.filter((k) => k.pts < 0).sort((a, b) => a.pts - b.pts).slice(0, 2);
  if (gains.length) say("color", `Where the big points live: ${gains.map((k) => `${k.label}, ${k.pts}`).join("; ")}.${debits.length ? ` And the traps: ${debits.map((k) => `${k.label}, ${k.pts}`).join("; ")}.` : ""}`, 0);
  if (sa && sb) say("pbp", pbpDeck("card").replace("{A}", teamAName).replace("{B}", teamBName).replace("{a}", sa).replace("{b}", sb), 1);
  if (sa) say("color", expert.body(sa), 0);
  say("pbp", pbpDeck("away"), 1);

  // ----- the plays -----
  const ptsList = log.map((l) => l.pts).filter((x) => typeof x === "number" && x > 0).sort((a, b) => a - b);
  const ptsHi = ptsList.length >= 6 ? ptsList[Math.floor(ptsList.length * 0.85)] : 8;
  let lastColor = 0, lastOpener = -3, claims = 0, tosses = 0, wry = 0, lead = null, bestPlay = null, marker = null, misses = [];
  const gapWanted = raw ? 5 : 2;
  const flushMisses = () => {
    if (!misses.length) return;
    if (misses.length === 1) say("pbp", call(misses[0]), 0);
    else { const n = [...new Set(misses.map((m) => m.player))]; say("pbp", n.length === 1 ? `${n[0]} comes up empty, more than once.` : `No score this time for ${n.slice(0, -1).join(", ")} and ${n[n.length - 1]}.`, 0); }
    if (misses.length >= 3 && wry < 2) { wry++; say("color", colDeck("wry", true), 0); }
    misses = [];
  };
  log.forEach((l, i) => {
    if (/^A little about /.test(l.text)) { say("color", bbClean(l.text).replace(/, folks:/, "."), 0); lastColor = i; return; }
    if (l.raw === "color") { const t = bbClean(l.text); if (!out.some((o) => o.text === t)) { say("color", t, 0); lastColor = i; } return; }
    if (!raw && l.outcome === "setback" && l.player) { misses.push(l); if (misses.length < 4) return; flushMisses(); return; }
    flushMisses();
    // section markers come straight from the log
    if (l.outcome) {
      const m = l.round != null ? ["round", l.round] : l.stage != null ? ["stage", l.stage] : l.bout != null ? ["bout", l.bout] : null;
      if (m && m.join() !== marker) { if (marker) say("pbp", `On we go to ${m[0]} ${m[1]}!`, 1); marker = m.join(); }
    }
    const label = `${l.type || ""} ${l.outcome || ""} ${l.text}`;
    const isCat = l.outcome === "catastrophe" || /catastrophe/i.test(l.type || "") || (!l.outcome && BB_CAT_RE.test(label));
    const isBig = !isCat && i > 0 && (/finale|elimination|fastest/.test(l.outcome || "") || (typeof l.pts === "number" && l.pts >= ptsHi && l.pts >= 5) || (!l.outcome && BB_BIG_RE.test(label)));
    const rising = !isBig && !isCat && (/boutWin|roundWin|stageWin|pass|hit/.test(l.outcome || "") || (l.pts >= 3));
    let energy = isBig || isCat ? 2 : rising ? 1 : 0;
    if (energy < 2 && total > 12 && i >= total * 0.88) energy += 1;
    const body = raw ? bbClean(l.text) : call(l);
    const quoted = /["“]/.test(body), joins = !/^(With|The|A|An|That|Oh|And|Now|Here|There|Elsewhere|Meanwhile|Next|First|Second|Third|Fourth|Two|On|In|At)\b/.test(body);
    let opener = "";
    if (!quoted && isCat) opener = pbpDeck("grave", true) || "";
    else if (!quoted && isBig) opener = pbpDeck("big", true) || "";
    else if (!quoted && i - lastOpener >= (raw ? 7 : 4)) opener = pbpDeck(energy ? "rising" : "calm") || "";
    if (opener && /,$/.test(opener) && !joins) opener = "";
    if (opener) lastOpener = i;
    // "Now then," style openers join the sentence; exclamations stand alone
    say("pbp", opener ? `${opener} ${body}` : body, isCat ? 1 : energy);

    // score state, only when the log itself carries the score at this moment
    const gs = l.gameScore && /^\d+-\d+$/.test(l.gameScore) ? l.gameScore.split("-").map(Number) : null;
    let leadChanged = false;
    if (gs && gs[0] !== gs[1]) { const now = gs[0] > gs[1] ? "A" : "B"; if (lead && now !== lead) { leadChanged = true; say("pbp", `The lead changes hands! ${now === "A" ? teamAName : teamBName} in front, ${Math.max(...gs)} to ${Math.min(...gs)}!`, 2); } lead = now; }

    const k = expert.findKey(l);
    const worth = typeof l.pts === "number" ? l.pts : k ? k.pts : null;
    // banter: the Storyteller floats an opinion, the Expert checks it against the plays already called
    let handled = false;
    if (isBig && !raw && claims < 2 && l.player && worth > 0 && bestPlay && bestPlay.who !== l.player && i - lastColor >= 2) {
      claims++; handled = true;
      say("pbp", pbpDeck("claim"), 2);
      say("color", worth >= bestPlay.pts ? colDeck("agree") : colDeck("differ").replace("{Q}", bestPlay.who).replace(/\{y\}/g, bestPlay.pts).replace("{x}", worth), 0);
      lastColor = i;
    }
    if (l.player && typeof l.pts === "number" && l.pts > 0 && (!bestPlay || l.pts > bestPlay.pts)) bestPlay = { who: l.player, pts: l.pts };
    if (handled || i - lastColor < (isBig || isCat ? Math.min(2, gapWanted) : gapWanted)) return;

    // ----- the Expert explains why it matters -----
    const named = l.player ? [l.player, l.victim || l.target || l.loser].filter(Boolean) : everyone.filter((n) => l.text.includes(n)).slice(0, 2);
    const who = l.player || named[0] || null;
    let line = null, kind = "";
    if (isCat) {
      const pen = typeof l.pts === "number" && l.pts < 0 && !/costs/i.test(l.text) ? ` The damage is ${Math.abs(l.pts)} points.` : "";
      if (who && !expert.catSaid) line = `A catastrophe is the sharpest penalty in the game, and ${who} wears this one.${pen}`;
      else if (who && pen) line = `${who} pays ${Math.abs(l.pts)} points for that.`;
      expert.catSaid = true;
    }
    if (!line && leadChanged && !expert.swingSaid) { expert.swingSaid = true; line = "Important swing. The side that was chasing now has something to protect."; }
    if (!line && /touchdown!/i.test(l.text) && / finds /.test(l.text) && !expert.tdSaid && key.some((q) => q.label === "passing touchdown")) { expert.tdSaid = true; kind = "explain"; line = "Two paydays on one throw. A passing touchdown earns the thrower 4, a receiving touchdown earns the catcher 6."; }
    if (!line) { line = expert.scoring(l, l.text); if (line) kind = "explain"; }
    if (!line && who && named[1] && /success|hit|elimination|defense|boutWin/.test(l.outcome || "")) { line = expert.tape(who, named[1]); if (line) kind = "explain"; }
    if (!line && !isCat && l.outcome === "hit") { const m = String(l.text).match(/has (\d+) left/); if (m && Number(m[1]) > 0 && Number(m[1]) <= l.damage) line = `Danger zone. ${l.victim} has ${m[1]} left. Another hit of that size ends it.`; }
    if (!line && !isCat) line = expert.count(l);
    if (!line && who && !isCat) {
      const options = [() => expert.attribute(who), () => expert.total(l), () => expert.body(who), () => expert.bio(who)];
      for (let t = 0; t < options.length && !line; t++) line = options[(i + t) % options.length]();
    }
    if (!line && isBig && who) line = colDeck("praise", true);
    if (line) {
      if (energy && kind === "explain" && tosses < 4 && Math.random() < 0.4) { tosses++; say("pbp", pbpDeck("toss", true), 0); }
      say("color", line, 0); lastColor = i;
      if (kind === "explain" && Math.random() < 0.2) say("pbp", pbpDeck("back", true), 0);
    } else if (isBig) say("pbp", pbpDeck("tag", true), 2);
  });
  flushMisses();

  // ----- final call -----
  const win = summary && summary.winner;
  if (win) {
    const gs = summary.gameScore;
    say("pbp", gs && gs.A !== gs.B ? `It is all over! ${win} takes ${eventLabel}, ${Math.max(gs.A, gs.B)} to ${Math.min(gs.A, gs.B)}!` : `It is all over, ladies and gentlemen! ${win} takes ${eventLabel}!`, 2);
    say("color", `Properly earned. We will go through the numbers at the desk.`, 0);
  }
  return { playByPlay: out, ex: templateExtras(summary) };
}
// ---- fact checker: every number, name and result in the commentary must agree with the box score and play log ----
function makeFactChecker(summary, log, eventLabel, eventDesc) {
  const box = summary.boxScore || {};
  const boxNames = Object.keys(box);
  const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const ALLP = typeof POOL !== "undefined" ? POOL : TEAMS.flatMap((t) => t.players);
  const allNames = [...new Set([...ALLP.map((p) => p.n), ...boxNames])];
  const teamNames = [summary.teamAName, summary.teamBName];
  const nameRe = new RegExp("(?<![A-Za-z])(" + [...allNames, ...TEAMS.map((t) => t.name), eventLabel || ""].filter(Boolean).sort((a, b) => b.length - a.length).map(esc).join("|") + ")(?![A-Za-z])", "gi");
  const numsOf = (s) => (String(s).replace(/(\d),(\d{3})/g, "$1$2").match(/\d+(?:\.\d+)?/g) || []).map(Number);
  const allowed = new Set();
  const addAll = (s) => numsOf(s).forEach((v) => allowed.add(v));
  addAll(buildDigest(summary)); addAll(eventLabel); addAll(eventDesc);
  (log || []).forEach((l) => addAll(JSON.stringify(l)));
  const fa = summary.fpScore, gs = summary.gameScore;
  [fa, gs].forEach((o) => { if (o && o.A != null && o.B != null) { allowed.add(Math.abs(o.A - o.B)); allowed.add(Math.round(Math.abs(o.A - o.B) * 10) / 10); allowed.add(o.A + o.B); } });
  const base = [...allowed];
  base.forEach((v) => { if (v % 1) { allowed.add(Math.round(v)); allowed.add(Math.round(v * 10) / 10); allowed.add(Math.floor(v)); allowed.add(Math.ceil(v)); } });
  allowed.add(boxNames.length);
  const okNum = (v) => v <= 2 || (v >= 1800 && v <= 2100 && !(v % 1)) || [...allowed].some((a) => Math.abs(a - v) < 0.051);
  // unique single-word aliases (first or last word) so "Gandalf" counts as Gandalf the White
  const tokCount = {};
  allNames.forEach((n) => new Set(n.split(/\s+/)).forEach((t) => { tokCount[t.toLowerCase()] = (tokCount[t.toLowerCase()] || 0) + 1; }));
  const aliasOf = {};
  allNames.forEach((n) => { const w = n.split(/\s+/); [w[0], w[w.length - 1]].forEach((t) => { if (t.length >= 5 && tokCount[t.toLowerCase()] === 1 && t !== n) aliasOf[t.toLowerCase()] = n; }); });
  const logBlob = ((log || []).map((l) => JSON.stringify(l)).join(" ") + " " + (eventDesc || "")).toLowerCase();
  const teamOf = (n) => (summary.rosters && summary.rosters.A.includes(n) ? summary.teamAName : summary.teamBName);
  const loser = summary.winner ? teamNames.find((t) => t !== summary.winner) : null;
  const byLen = [...allNames].sort((x, y) => y.length - x.length);
  const mentioned = (text) => {
    const found = new Set(); let work = text.toLowerCase();
    byLen.forEach((n) => { const re = new RegExp("(?<![a-z])" + esc(n.toLowerCase()) + "(?![a-z])", "g"); if (re.test(work)) { found.add(n); work = work.replace(re, " "); } });
    Object.keys(aliasOf).forEach((a) => { const re = new RegExp("\\b" + esc(a) + "\\b", "g"); if (re.test(work)) { found.add(aliasOf[a]); work = work.replace(re, " "); } });
    return [...found];
  };
  function issues(text) {
    const out = [], soft = [];
    const t = String(text || "");
    const scrubbed = t.replace(nameRe, " ").replace(/\b(\d+)(st|nd|rd|th)\b/gi, " ");
    numsOf(scrubbed).forEach((v) => { if (!okNum(v)) out.push(`number ${v} is not in the box score or log`); });
    const names = mentioned(t);
    names.forEach((n) => {
      if (!box[n] && !new RegExp("(?<![a-z])" + esc(n.toLowerCase()) + "(?![a-z])").test(logBlob)) soft.push(`${n} did not compete`);
      if (box[n]) { const other = teamNames.find((x) => x !== teamOf(n)); if (other && new RegExp(esc(n) + "[^.!?]{0,12}\\b(of|for|from) (the )?" + esc(other), "i").test(t)) out.push(`${n} credited to ${other}`); }
    });
    if (loser && summary.winner && /\b(final|overall|in the end|takes the (event|game|match|win)|wins the (event|game|match)|wins it|won the (event|game|match))\b/i.test(t) && /\b(wins?|won|victory|victorious|champions?|takes)\b/i.test(t) && new RegExp(esc(loser), "i").test(t) && !new RegExp(esc(summary.winner), "i").test(t)) out.push(`names ${loser} as the winner`);
    return { hard: out, soft };
  }
  return { issues, okNum };
}
function newFactStats() { return { checked: 0, fixed: 0, notes: [] }; }
// A play is kept only if none of its lines contradict the data; otherwise the log-built line stands in for it.
function checkPlayLines(fc, lines, stats, label) {
  let bad = null;
  lines.forEach((l) => { stats.checked++; const r = fc.issues(l.text); if (r.hard.length && !bad) bad = r.hard[0]; if (r.soft.length && stats.notes.length < 30) stats.notes.push(`${label}: ${r.soft[0]}`); });
  if (bad && stats.notes.length < 30) stats.notes.push(`${label}: ${bad}`);
  if (bad) stats.fixed++;
  return !bad;
}
function filterExtras(fc, parsed, stats) {
  const keepLine = (l, k) => { stats.checked++; const r = fc.issues(l.text != null ? l.text : l); if (r.hard.length) { stats.fixed++; if (stats.notes.length < 30) stats.notes.push(`${k}: ${r.hard[0]}`); return false; } return true; };
  return { segment: parsed.segment.filter((l) => keepLine(l, "desk segment")), highlights: parsed.highlights.filter((l) => keepLine(l, "highlight")), lowlights: parsed.lowlights.filter((l) => keepLine(l, "lowlight")), casualties: parsed.casualties.filter((l) => keepLine(l, "casualty")) };
}


async function generateNarrative({ eventLabel, eventDesc, teamAName, teamBName, summary, orderedLog, onUpdate }) {
  const r = buildBroadcast({ eventLabel, eventDesc, teamAName, teamBName, summary, orderedLog });
  return {
    playByPlay: spokenLines(r.playByPlay),
    extendedSegment: spokenLines(r.ex.segment),
    highlights: spokenLines(r.ex.highlights),
    lowlights: spokenLines(r.ex.lowlights),
    casualties: spokenLines(r.ex.casualties),
    status: { pbp: "builtin", extras: "builtin", errors: [], model: "built-in", factCheck: { checked: 0, fixed: 0, notes: [] } },
    pending: false,
    progress: { done: 1, of: 1 },
  };
}

// ============================= EVENT DISPATCHER (pure, testable) =============================
const MUST = (re) => (l) => re.test((l.type || "") + " " + (l.outcome || ""));
const GENERIC_KEEP = MUST(/finale|catastrophe|boutWin|roundWin|stageWin|fastest|finish|placement|elimination|pass|cleanSheet|leader/);
const ARCH_LOG = {
  legend_custom: { max: 80, keep: () => true },
  football_custom: { max: 40, keep: MUST(/TD|int\b|fumble$|safety|blockedKick|catastrophe|twoPt|fgMade|sack|turnoverOnDowns|tfl|bigPass|bigRun/) },
  basketball_custom: { max: 80, keep: () => true },
  guts_custom: { max: 30, keep: () => true },
  trivia_custom: { max: 28, keep: (l) => l.type === "bonusRound" || l.difficult || l.streakHit || l.type === "catastrophe" },
  battleroyale_custom: { max: 80, keep: () => true },
  bandbattle_custom: { max: 60, keep: () => true },
  hotdog_custom: { max: 28, keep: MUST(/record|victory|vomits|catastrophe|finishes/) },
  ironchef_custom: { max: 40, keep: MUST(/matchWin|topDish|catastrophe|presentation|winner|tiebreak|ability/) },
  danceoff_custom: { max: 40, keep: MUST(/matchup|winner|solo|penalty|routine|coin/) },
  lasertag_custom: { max: 40, keep: MUST(/elimination|headshot|friendly|winner|timeout/) },
  inferno_custom: { max: 40, keep: MUST(/rescued|escape|perished|casualt|objective/) },
  dodgeball_custom: { max: 60, keep: MUST(/catch|final player|catastrophe|series/) },
  feud_custom: { max: 260, keep: () => true },
  sharktank_custom: { max: 30, keep: () => true },
  boxing_custom: { max: 30, keep: MUST(/KO|bout result|wins on the cards|catastrophe/) },
  royalrumble_custom: { max: 40, keep: MUST(/out of the rumble|over the top rope|last one standing|milestone|self-elimination|catastrophe/) },
  roastbattle_custom: { max: 40, keep: () => true },
  cornhole_custom: { max: 30, keep: MUST(/gameWin|matchWin|catastrophe|finale|intro|bigRound|reroll|matchStart/) },
  hauntedhouse_custom: { max: 44, keep: MUST(/frightened|abandon|catastrophe|objective|finale|intro|safehouse|survive|roomCleared|artifact/) },
  allianceisland_custom: { max: 70, keep: () => true },
  baseball_custom: { max: 70, keep: MUST(/HOME RUN|pitching change|lead|save|win|loss|steal|finale|intro/) },
  battlebots_custom: { max: 46, keep: MUST(/ko|immob|component|catastrophe|judges|countout|ability|finale|intro/) },
  chessboxing_custom: { max: 44, keep: MUST(/mate|KO|knockdown|catastrophe|decision|finale|intro|check|matchStart/) },
  gladiators_custom: { max: 40, keep: MUST(/gladiator|eventWin|catastrophe|finish|fastest|fall|finale|intro|lineup/) },
  nakedafraid_custom: { max: 44, keep: MUST(/elimination|taskFail|catastrophe|hunt|finale|intro/) },
  armwrestle_custom: { max: 40, keep: MUST(/matchWin|catastrophe|round|finale|intro/) },
  prisonbreak_custom: { max: 44, keep: MUST(/escape|alarm|rescue|catastrophe|ability|finale|intro/) },
  ninjawarrior_custom: { max: 32, keep: MUST(/completes|fastest|falls|catastrophe|checkpoint/) },
  hollywoodsquares_custom: { max: 30, keep: MUST(/three-in-a-row|takes the round|catastrophe/) },
  trackfield_custom: { max: 30, keep: () => true },
  captureflag_custom: { max: 42, keep: MUST(/steal|score|winCap|drop|recover|matchEnd|seriesEnd|catastrophe|timeout/) },
};
function runEventSim({ event, teamA, teamB, pickedA, pickedB, rolesA, rolesB, kickerA, kickerB, duration }) {
  const arch = event.archetype;
  const rep = (s) => String(s).replace(/\{A\}/g, teamA.name).replace(/\{B\}/g, teamB.name);
  const nameSide = (l) => { const t = ensureText(l); return { ...t, side: t.side ? (t.side === "A" ? teamA.name : teamB.name) : undefined, text: spoken(rep(t.text)) }; };
  const full = { A: teamA.players, B: teamB.players };
  FIXED = event.fixed || null;
  let sim;
  if (arch === "football_custom") {
    const kA = full.A.find((p) => p.n === kickerA) || rolesA.QB, kB = full.B.find((p) => p.n === kickerB) || rolesB.QB;
    sim = simFootball(full.A, full.B, { A: { ...rolesA, Kicker: kA }, B: { ...rolesB, Kicker: kB } }, duration);
  }
  else if (arch === "basketball_custom") sim = simBasketball(pickedA, pickedB, duration);
  else if (arch === "guts_custom") sim = simGuts(pickedA, pickedB, duration);
  else if (arch === "trivia_custom") sim = simTrivia(pickedA, pickedB, duration);
  else if (arch === "battleroyale_custom") sim = simBattleRoyale(full.A, full.B, duration);
  else if (arch === "legend_custom") sim = simLegendHiddenTemple(full.A, full.B, duration);
  else if (arch === "bandbattle_custom") sim = simBattleOfTheBands(pickedA, pickedB, event.weights, duration);
  else if (arch === "hotdog_custom") sim = simHotDogContest(pickedA, pickedB, event.weights, duration);
  else if (arch === "ironchef_custom") sim = simIronChef(pickedA, pickedB, event.weights, duration);
  else if (arch === "danceoff_custom") sim = simDanceOff(pickedA, pickedB, event.weights, duration);
  else if (arch === "lasertag_custom") sim = simLaserTag(pickedA, pickedB, event.weights, duration);
  else if (arch === "inferno_custom") sim = simToweringInferno(pickedA, pickedB, event.weights, duration);
  else if (arch === "dodgeball_custom") sim = simDodgeballBlitz(pickedA, pickedB, event.weights, duration);
  else if (arch === "feud_custom") sim = simFamilyFeud(pickedA, pickedB, event.weights, duration);
  else if (arch === "sharktank_custom") sim = simSharkTank(pickedA, pickedB, event.weights, duration);
  else if (arch === "boxing_custom") sim = simBoxing(pickedA, pickedB, event.weights, duration);
  else if (arch === "royalrumble_custom") sim = simRoyalRumble(pickedA, pickedB, event.weights, duration);
  else if (arch === "roastbattle_custom") sim = simRoastBattle(pickedA, pickedB, event.weights, duration);
  else if (arch === "ninjawarrior_custom") sim = simNinjaWarrior(pickedA, pickedB, event.weights);
  else if (arch === "cornhole_custom") sim = simCornHole(pickedA, pickedB, event.weights, duration);
  else if (arch === "hauntedhouse_custom") sim = simHauntedHouse(pickedA, pickedB, event.weights, duration);
  else if (arch === "allianceisland_custom") sim = simAllianceIsland(pickedA, pickedB, event.weights, duration);
  else if (arch === "battlebots_custom") sim = simBattleBots(pickedA, pickedB, event.weights, duration);
  else if (arch === "baseball_custom") sim = simBaseball(pickedA, pickedB, event.weights, duration);
  else if (arch === "chessboxing_custom") sim = simChessBoxing(pickedA, pickedB, event.weights, duration);
  else if (arch === "gladiators_custom") sim = simAmericanGladiators(pickedA, pickedB, event.weights, duration);
  else if (arch === "nakedafraid_custom") sim = simNakedAfraid(pickedA, pickedB, event.weights, duration);
  else if (arch === "armwrestle_custom") sim = simArmWrestling(pickedA, pickedB, event.weights, duration);
  else if (arch === "prisonbreak_custom") sim = simPrisonBreak(pickedA, pickedB, event.weights, duration);
  else if (arch === "hollywoodsquares_custom") sim = simHollywoodSquares(pickedA, pickedB, event.weights, duration);
  else if (arch === "trackfield_custom") sim = simTrackAndField(pickedA, pickedB, event.weights, duration);
  else if (arch === "captureflag_custom") sim = simCaptureFlag(full.A, full.B, event.weights, duration);
  else {
    const config = { primary: event.primary, secondary: event.secondary, actions: event.actions, weights: event.weights };
    if (arch === "duel") sim = simDuel(pickedA, pickedB, config, duration);
    else if (arch === "race") sim = simRace(pickedA, pickedB, config, duration);
    else if (arch === "battlefield") sim = simBattlefieldGeneric(pickedA, pickedB, config, duration);
    else if (arch === "boxscore") sim = simBoxscoreGeneric(pickedA, pickedB, config, duration, event.name);
    else sim = simRoundEngine(pickedA, pickedB, config, duration);
  }
  FIXED = null;
  const cfg = ARCH_LOG[arch] || { max: 30, keep: GENERIC_KEEP };
  const named = (sim.log || []).map(nameSide);
  const orderedLog = capOrderedLog(named, cfg.max, cfg.keep);
  const namesA = new Set(full.A.map((p) => p.n));
  const rosters = { A: Object.keys(sim.box).filter((n) => namesA.has(n)), B: Object.keys(sim.box).filter((n) => !namesA.has(n)) };
  const winnerName = sim.winnerTeam === "A" ? teamA.name : teamB.name;
  const summary = {
    eventLabel: event.label, teamAName: teamA.name, teamBName: teamB.name, rosters,
    gameScore: sim.gameScore || null, fpScore: { A: sim.scoreA, B: sim.scoreB }, resultLine: sim.resultLine ? spoken(rep(sim.resultLine)) : "",
    winner: winnerName, columns: sim.columns || null, boxScore: sim.box, teamStats: sim.teamStats || null, scoringKey: sim.scoringKey || null,
    finishOrder: sim.finishOrder, champion: sim.champion, eventsDrawn: sim.eventsDrawn, cragWinner: sim.cragWinner,
    weights: ["round", "duel", "race", "battlefield", "boxscore"].includes(arch) ? event.weights : null,
  };
  return { sim, summary, orderedLog, eventDesc: event.description };
}
function offlineNarrative(args, err) {
  const log = (args.orderedLog || []).map(ensureText);
  const ex = templateExtras(args.summary);
  return {
    playByPlay: spokenLines(log.flatMap((l, i) => templatePbp(l, i, log.length))), extendedSegment: spokenLines(ex.segment), highlights: spokenLines(ex.highlights), lowlights: spokenLines(ex.lowlights), casualties: spokenLines(ex.casualties),
    status: { pbp: "template", extras: "template", errors: [String((err && err.message) || err || "commentary unavailable")] }, pending: false, progress: { done: 1, of: 1 },
  };
}

// ============================= RESULTS SCREEN =============================
function scriptText(event, teamA, teamB, narrative) {
  const L = (arr) => (arr || []).map((l) => `${l.speaker === "color" ? "EXPERT" : "STORYTELLER"}: ${l.text}`).join("\n");
  let t = `${event.label}: ${teamA.name} vs ${teamB.name}\n\n=== LIVE PLAY-BY-PLAY ===\n${L(narrative.playByPlay)}\n`;
  if (narrative.extendedSegment && narrative.extendedSegment.length) t += `\n=== POST-EVENT DESK SEGMENT ===\n${L(narrative.extendedSegment)}\n`;
  const sect = (name, arr) => (arr && arr.length ? `\n${name}\n${arr.map((x) => "- " + x).join("\n")}\n` : "");
  return t + sect("HIGHLIGHTS", narrative.highlights) + sect("LOWLIGHTS", narrative.lowlights) + sect("CASUALTIES", narrative.casualties);
}
function FactNote({ narrative }) {
  const f = narrative && narrative.status && narrative.status.factCheck;
  if (!f || narrative.pending || !f.checked) return null;
  return <div className="text-xs mb-3 px-3 py-2 rounded" style={{ background: THEME.teal + "18", color: THEME.teal }} title={(f.notes || []).join("\n")}>Fact-checked against the box score: {f.checked} lines checked{f.fixed ? `, ${f.fixed} replaced with accurate lines from the play log` : ", all consistent"}.</div>;
}

function ScriptLines({ lines, group }) {
  const active = useReaderActive();
  useEffect(() => {
    if (group && active && active.indexOf(group + "-") === 0) { const el = document.getElementById("rl-" + active); if (el && el.scrollIntoView) { try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { /* ignore */ } } }
  }, [active]);
  return (
    <div className="space-y-2.5">
      {(lines || []).map((line, i) => {
        const on = group && active === `${group}-${i}`;
        return (
          <div key={i} id={group ? `rl-${group}-${i}` : undefined} className="text-sm leading-relaxed rounded" style={on ? { background: "rgba(217,168,43,0.16)", outline: `1px solid ${THEME.gold}66`, padding: "2px 6px", margin: "0 -6px" } : undefined}>
            <span className="font-bold mr-2" style={{ color: line.speaker === "color" ? THEME.purple : THEME.teal }}>{line.speaker === "color" ? "EXPERT:" : "STORYTELLER:"}</span>
            <span>{line.text}</span>
          </div>
        );
      })}
    </div>
  );
}
function StepResults({ loading, result, narrative, event, teamA, teamB, onReset, eventKey, onRerun, onChangeRoster, onSwapTeam, teamAIdx, teamBIdx, onRetryCommentary, simError }) {
  const [copyMsg, setCopyMsg] = useState("");
  const [showRaw, setShowRaw] = useState(false);
  if (simError) {
    return (
      <div className="py-16 text-center">
        <div className="display text-2xl mb-2" style={{ color: THEME.red }}>SIMULATION ERROR</div>
        <div className="text-sm mb-4" style={{ color: THEME.textMuted }}>{simError}</div>
        <button onClick={onRerun} className="px-5 py-2.5 rounded font-bold text-sm uppercase" style={{ background: THEME.gold, color: "#1A1200" }}>Try Again</button>
      </div>
    );
  }
  if (loading || !result) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <Zap size={40} color={THEME.gold} className="animate-pulse" />
        <div className="display text-2xl mt-4">SIMULATING {event.label.toUpperCase()}...</div>
        <div className="text-sm mt-1" style={{ color: THEME.textMuted }}>{teamA.name} vs {teamB.name}</div>
      </div>
    );
  }
  const { summary } = result;
  const errs = narrative && narrative.status && narrative.status.errors ? narrative.status.errors : [];
  const copyScript = async () => {
    const text = scriptText(event, teamA, teamB, narrative);
    try { await navigator.clipboard.writeText(text); setCopyMsg("Script copied!"); }
    catch (e) { setShowRaw(true); setCopyMsg("Select the text below and copy it."); }
    setTimeout(() => setCopyMsg(""), 4000);
  };
  return (
    <div>
      <div className="display text-3xl mb-1">{teamA.name} <span style={{ color: THEME.textFaint }}>vs</span> {teamB.name}</div>
      <div className="text-sm mb-5" style={{ color: THEME.textMuted }}>{event.label} — Final Recap</div>

      {narrative && narrative.pending && (
        <div className="rounded p-3 mb-4 flex items-center gap-3" style={{ background: `${THEME.gold}14`, border: `1px solid ${THEME.gold}55` }}>
          <Mic size={16} color={THEME.gold} className="animate-pulse" />
          <div className="text-sm">
            On air... the booth is writing the broadcast{narrative.progress ? ` (${narrative.progress.done} of ${narrative.progress.of} segments ready)` : ""}. The box score below is already final.
          </div>
        </div>
      )}
      {narrative && !narrative.pending && errs.length > 0 && (
        <div className="rounded p-3 mb-4" style={{ background: `${THEME.red}14`, border: `1px solid ${THEME.red}66` }}>
          <div className="text-sm font-semibold mb-1" style={{ color: THEME.red }}>
            {narrative.status.pbp === "template" && narrative.status.extras === "template" ? "The AI booth did not respond, so this script was written straight from the play log." : "Part of the AI booth failed, so those sections were written straight from the play log."}
          </div>
          <div className="text-xs mb-2 mono" style={{ color: THEME.textMuted }}>{errs.slice(0, 3).join("  |  ")}</div>
          <button onClick={onRetryCommentary} className="px-3 py-1.5 rounded text-xs font-bold uppercase" style={{ background: THEME.gold, color: "#1A1200" }}>Retry commentary</button>
        </div>
      )}

      <FactNote narrative={narrative} />
      {narrative && narrative.playByPlay && narrative.playByPlay.length > 0 && (
        <div className="rounded p-4 mb-5" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Mic size={16} color={THEME.gold} />
              <span className="text-xs uppercase tracking-wide" style={{ color: THEME.gold }}>Broadcast — Live Play-by-Play</span>
            </div>
            {!narrative.pending && (
              <button onClick={copyScript} className="px-3 py-1 rounded text-[11px] uppercase tracking-wide" style={{ color: THEME.text, border: `1px solid ${THEME.borderLight}` }}>Copy full script</button>
            )}
          </div>
          {copyMsg && <div className="text-xs mb-2" style={{ color: THEME.teal }}>{copyMsg}</div>}
          <ReadAloudBar disabled={!!narrative.pending} groups={[{ group: "pbp", lines: narrative.playByPlay }, { group: "seg", lines: narrative.extendedSegment || [] }]} />
          <ScriptLines lines={narrative.playByPlay} group="pbp" />
        </div>
      )}

      {showRaw && narrative && (
        <textarea readOnly value={scriptText(event, teamA, teamB, narrative)} onFocus={(e) => e.target.select()} className="w-full h-48 mb-5 p-3 rounded text-xs mono" style={{ background: THEME.bg, border: `1px solid ${THEME.border}`, color: THEME.text }} />
      )}

      {narrative && narrative.extendedSegment && narrative.extendedSegment.length > 0 && (
        <div className="rounded p-4 mb-5" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
          <div className="flex items-center gap-2 mb-3">
            <Radio size={16} color={THEME.teal} />
            <span className="text-xs uppercase tracking-wide" style={{ color: THEME.teal }}>Post-Event Studio Segment</span>
          </div>
          <ScriptLines lines={narrative.extendedSegment} group="seg" />
        </div>
      )}

      {narrative && (narrative.highlights?.length > 0 || narrative.lowlights?.length > 0 || narrative.casualties?.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
          <RecapBox title="Highlights" items={narrative.highlights} color={THEME.gold} />
          <RecapBox title="Lowlights" items={narrative.lowlights} color={THEME.red} />
          <RecapBox title="Casualties" items={narrative.casualties} color={THEME.purple} />
        </div>
      )}

      <BoxScorePanel eventKey={eventKey} summary={summary} teamA={teamA} teamB={teamB} />

      <div className="mt-5 p-4 rounded" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
        <div className="text-xs uppercase tracking-wide mb-3" style={{ color: THEME.gold }}>Run It Back</div>
        <div className="flex flex-wrap gap-2 mb-4">
          <button onClick={onRerun} className="flex items-center gap-2 px-5 py-2.5 rounded font-bold text-sm uppercase tracking-wide" style={{ background: THEME.gold, color: "#1A1200" }}>
            <RotateCcw size={15} /> Re-run Same Matchup
          </button>
          <button onClick={onChangeRoster} className="flex items-center gap-2 px-5 py-2.5 rounded text-sm uppercase tracking-wide" style={{ background: THEME.panel2, color: THEME.text, border: `1px solid ${THEME.borderLight}` }}>
            <Users size={15} /> Change Players
          </button>
          <button onClick={onReset} className="flex items-center gap-2 px-5 py-2.5 rounded text-sm uppercase tracking-wide" style={{ background: THEME.panel2, color: THEME.text, border: `1px solid ${THEME.borderLight}` }}>
            <Shuffle size={15} /> New Matchup
          </button>
        </div>
        <div className="text-xs uppercase tracking-wide mb-2" style={{ color: THEME.textFaint }}>Swap a team and re-run instantly</div>
        <div className="grid grid-cols-2 gap-3">
          <QuickTeamSwap label={teamA.name} color={THEME.gold} currentIdx={teamAIdx} onPick={(i) => onSwapTeam("A", i)} otherIdx={teamBIdx} />
          <QuickTeamSwap label={teamB.name} color={THEME.teal} currentIdx={teamBIdx} onPick={(i) => onSwapTeam("B", i)} otherIdx={teamAIdx} />
        </div>
      </div>
    </div>
  );
}

// ============================= BOX SCORE (advanced stats, split by team) =============================
const NON_ADDITIVE = new Set(["rating", "accuracy", "successPct", "hitPct", "fgPct", "acc", "pace", "margin", "place", "roundOut", "fellAt", "bestStreak", "bestDodgeStreak", "bestInterval", "bestRating", "longPlay", "time", "avgBuzz", "setScore", "musicalTalent", "appearance", "wowFactor", "cragPct", "gained"]);
function fmtCell(v, col) {
  if (v === undefined || v === null || v === "") return "—";
  if (col.fmt === "mmss") return v ? mmss(v) : "—";
  if (typeof v === "number") return v === 0 ? "—" : String(Math.round(v * 10) / 10);
  return String(v);
}
function deriveColumns(box) {
  const first = Object.values(box)[0] || {};
  return Object.keys(first).filter((k) => !["fp", "catastrophe", "penalty", "floored", "offRounds", "defRounds"].includes(k) && !Array.isArray(first[k])).map((k) => ({ k, label: k, tip: "" }));
}
function TeamBoxTable({ title, color, names, box, cols, teamStats, fpTotal }) {
  const rows = names.map((n) => ({ name: n, ...box[n] })).sort((a, b) => b.fp - a.fp);
  const totals = {};
  cols.forEach((c) => {
    if (NON_ADDITIVE.has(c.k) || c.g === "none") { totals[c.k] = null; return; }
    const vals = rows.map((r) => r[c.k]);
    totals[c.k] = vals.every((v) => typeof v === "number" || v === undefined) ? vals.reduce((s, v) => s + (v || 0), 0) : null;
  });
  return (
    <div className="rounded overflow-hidden mb-5" style={{ border: `1px solid ${color}66` }}>
      <div className="flex items-center justify-between px-3 py-2" style={{ background: `${color}22` }}>
        <div className="display text-lg" style={{ color }}>{title}</div>
        <div className="mono text-sm font-bold" style={{ color }}>{fpTotal} FP</div>
      </div>
      {teamStats && teamStats.length > 0 && (
        <div className="flex flex-wrap gap-x-5 gap-y-1 px-3 py-2 text-xs" style={{ background: THEME.panel, borderBottom: `1px solid ${THEME.border}` }}>
          {teamStats.map((t, i) => (<span key={i}><span style={{ color: THEME.textFaint }}>{t.label}: </span><span className="mono font-semibold">{t.value}</span></span>))}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead style={{ background: THEME.panel2 }}>
            <tr>
              <th className="px-3 py-2 text-left text-[11px] uppercase sticky left-0" style={{ color: THEME.textMuted, background: THEME.panel2, borderBottom: `1px solid ${THEME.border}` }}>Player</th>
              {cols.map((c) => (<th key={c.k} title={c.tip} className="px-2 py-2 text-center text-[10px] uppercase mono whitespace-nowrap" style={{ color: THEME.textMuted, borderBottom: `1px solid ${THEME.border}` }}>{c.label}</th>))}
              <th className="px-3 py-2 text-center text-[11px] uppercase" style={{ color: THEME.gold, borderBottom: `1px solid ${THEME.border}` }}>FP</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.name} style={{ background: i % 2 === 0 ? THEME.panel : THEME.bg, borderLeft: r.catastrophe ? `3px solid ${THEME.red}` : "3px solid transparent" }}>
                <td className="px-3 py-1.5 whitespace-nowrap sticky left-0" style={{ background: i % 2 === 0 ? THEME.panel : THEME.bg }}>
                  {r.name}
                  {r.catastrophe && <span title={`${r.name} ${r.catastrophe} (${r.penalty} FP)`} className="ml-2 px-1.5 py-0.5 rounded text-[9px] font-bold" style={{ background: THEME.red, color: "#fff" }}>CATASTROPHE {r.penalty}</span>}
                </td>
                {cols.map((c) => (<td key={c.k} className="px-2 py-1.5 text-center mono text-xs whitespace-nowrap" style={{ color: r[c.k] ? THEME.text : THEME.textFaint }}>{fmtCell(r[c.k], c)}</td>))}
                <td className="px-3 py-1.5 text-center mono font-bold" style={{ color: r.fp >= 0 ? THEME.gold : THEME.red }} title={r.floored ? "Participation floor applied" : ""}>{r.fp}{r.floored ? "*" : ""}</td>
              </tr>
            ))}
            <tr style={{ background: THEME.panel2, borderTop: `1px solid ${THEME.border}` }}>
              <td className="px-3 py-2 text-xs uppercase font-semibold sticky left-0" style={{ background: THEME.panel2, color: THEME.textMuted }}>Team totals</td>
              {cols.map((c) => (<td key={c.k} className="px-2 py-2 text-center mono text-xs font-semibold">{totals[c.k] === null || totals[c.k] === undefined ? "" : fmtCell(c.fmt === "mmss" ? totals[c.k] : Math.round(totals[c.k] * 10) / 10, c)}</td>))}
              <td className="px-3 py-2 text-center mono font-bold" style={{ color }}>{fpTotal}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
function BoxScorePanel({ eventKey, summary, teamA, teamB }) {
  const box = summary.boxScore || {};
  const cols0 = summary.columns && summary.columns.length ? summary.columns : deriveColumns(box);
  const groups = Array.from(new Set(cols0.map((c) => c.g).filter(Boolean)));
  const [group, setGroup] = useState("All");
  const cols = groups.length && group !== "All" ? cols0.filter((c) => c.g === group || c.g === "All") : cols0;
  const rosters = summary.rosters || { A: Object.keys(box).filter((n) => teamA.players.some((p) => p.n === n)), B: Object.keys(box).filter((n) => !teamA.players.some((p) => p.n === n)) };
  const fp = summary.fpScore || { A: 0, B: 0 };
  const gs = summary.gameScore;
  const cats = Object.entries(box).filter(([, b]) => b.catastrophe);
  const nameTeam = (n) => (rosters.A.includes(n) ? teamA.name : teamB.name);
  const topFp = Object.entries(box).sort((a, b) => b[1].fp - a[1].fp).slice(0, 3);
  const leaders = cols0.filter((c) => !NON_ADDITIVE.has(c.k) && c.k !== "participation" && c.fmt !== "mmss" || c.k === "top").map((c) => {
    const best = Object.entries(box).filter(([, b]) => typeof b[c.k] === "number" && b[c.k] > 0).sort((a, b) => b[1][c.k] - a[1][c.k])[0];
    return best ? { label: c.label, name: best[0], val: c.fmt === "mmss" ? mmss(best[1][c.k]) : Math.round(best[1][c.k] * 10) / 10 } : null;
  }).filter(Boolean).slice(0, 12);
  return (
    <div>
      <div className="text-center mb-4">
        {gs ? (
          <>
            <div className="display text-3xl" style={{ color: THEME.gold }}>{teamA.name} {gs.A} — {gs.B} {teamB.name}</div>
            <div className="text-sm mt-1 mono" style={{ color: THEME.textMuted }}>Fantasy points: {fp.A} — {fp.B}</div>
          </>
        ) : (
          <div className="display text-3xl" style={{ color: THEME.gold }}>{teamA.name} {fp.A} — {fp.B} {teamB.name}</div>
        )}
        {summary.resultLine && <div className="text-sm mt-1" style={{ color: THEME.textMuted }}>{summary.resultLine}</div>}
        {summary.winner && <div className="text-xs uppercase tracking-wide mt-1" style={{ color: THEME.teal }}>Winner: {summary.winner}</div>}
      </div>

      {topFp.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3 justify-center">
          {topFp.map(([n, b], i) => (
            <span key={n} className="px-2.5 py-1 rounded text-xs" style={{ background: THEME.panel, border: `1px solid ${i === 0 ? THEME.gold : THEME.border}`, color: i === 0 ? THEME.gold : THEME.text }}>
              {i === 0 ? "MVP " : `#${i + 1} `}{n} <span className="mono">{b.fp}</span> <span style={{ color: THEME.textFaint }}>({nameTeam(n)})</span>
            </span>
          ))}
        </div>
      )}

      {groups.length > 0 && (
        <div className="flex gap-1.5 mb-3 flex-wrap">
          {["All", ...groups.filter((g) => g !== "All")].map((g) => (
            <button key={g} onClick={() => setGroup(g)} className="px-3 py-1 rounded text-xs uppercase tracking-wide" style={{ background: group === g ? THEME.gold : THEME.panel2, color: group === g ? "#1A1200" : THEME.text, border: `1px solid ${group === g ? THEME.gold : THEME.border}` }}>{g}</button>
          ))}
        </div>
      )}

      <TeamBoxTable title={teamA.name} color={THEME.gold} names={rosters.A} box={box} cols={cols} teamStats={summary.teamStats && summary.teamStats.A} fpTotal={fp.A} />
      <TeamBoxTable title={teamB.name} color={THEME.teal} names={rosters.B} box={box} cols={cols} teamStats={summary.teamStats && summary.teamStats.B} fpTotal={fp.B} />

      {cats.length > 0 && (
        <div className="rounded p-3 mb-4" style={{ background: `${THEME.red}14`, border: `1px solid ${THEME.red}66` }}>
          <div className="text-xs uppercase tracking-wide mb-1" style={{ color: THEME.red }}>Catastrophes (minus points, participation voided)</div>
          {cats.map(([n, b]) => (<div key={n} className="text-sm">{n} <span style={{ color: THEME.textFaint }}>({nameTeam(n)})</span> {b.catastrophe} <span className="mono" style={{ color: THEME.red }}>{b.penalty} FP</span></div>))}
        </div>
      )}

      {leaders.length > 0 && (
        <div className="rounded p-3 mb-4" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
          <div className="text-xs uppercase tracking-wide mb-2" style={{ color: THEME.gold }}>Stat leaders</div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs">
            {leaders.map((l, i) => (<span key={i}><span style={{ color: THEME.textFaint }}>{l.label}: </span>{l.name} <span className="mono font-semibold">{l.val}</span></span>))}
          </div>
        </div>
      )}

      {summary.scoringKey && (
        <details className="rounded p-3 mb-2" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
          <summary className="text-xs uppercase tracking-wide cursor-pointer" style={{ color: THEME.gold }}>Scoring system applied</summary>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 mt-2 text-xs">
            {summary.scoringKey.map((s, i) => (<div key={i} className="flex justify-between gap-3"><span style={{ color: THEME.textMuted }}>{s.label}</span><span className="mono">{typeof s.pts === "number" && s.pts > 0 ? "+" : ""}{s.pts}</span></div>))}
          </div>
        </details>
      )}
      <div className="text-[11px]" style={{ color: THEME.textFaint }}>* participation floor applied. Everyone who competes banks participation points, 1.0 to 3.0 in most events and a fixed amount in a few. Only a catastrophe voids them and sends a score negative.</div>
    </div>
  );
}

// ============================= POSITION AUTO-ASSIGN (football) =============================
function autoAssignFootball(players) {
  const pool = [...players];
  const takeTop = (arr, n, scoreFn) => {
    const sorted = [...arr].sort((a, b) => scoreFn(b) - scoreFn(a));
    const picked = sorted.slice(0, n);
    picked.forEach((p) => { const idx = arr.indexOf(p); arr.splice(idx, 1); });
    return picked;
  };
  const QB = takeTop(pool, 1, (p) => p.it + p.at + p.rn)[0];
  const OL = takeTop(pool, 4, (p) => p.st + p.co);
  const RB = takeTop(pool, 2, (p) => p.st + p.dx + p.co);
  const WR = takeTop(pool, 3, (p) => p.dx + p.ch + p.rn);
  const TE = pool[0];
  return { QB, OL, RB, WR, TE };
}

// ============================= LEAGUE CORE (pure logic) =============================
const LEAGUE_KEY = "fffs_league_v1";
const POOL = TEAMS.flatMap((t) => t.players.map((p) => ({ ...p, team: t.name, conf: t.conference, div: t.division })));
const POOL_BY_NAME = Object.fromEntries(POOL.map((p) => [p.n, p]));
const POOL_SIZE = POOL.length;
const FRANCHISE_BY_NAME = Object.fromEntries(TEAMS.map((t) => [t.name, t]));
const FULL_ROSTER_ARCH = new Set(["legend_custom", "football_custom", "battleroyale_custom", "captureflag_custom"]);
const MGR_COLORS = ["#D9A82B", "#39A896", "#C1554D", "#9D7FE0", "#4F9BE0", "#E08A4F", "#7BC96F", "#E06FA8", "#5CC8D6", "#C9C24F", "#A07F5C", "#8FA3C9", "#D96F6F", "#6FD9A0", "#B56FD9", "#D9B76F"];
const mgrColor = (i) => MGR_COLORS[i % MGR_COLORS.length];

function mulberry32(a) {
  return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffled(arr, rng) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const nextPow2 = (n) => { let p = 1; while (p < n) p *= 2; return p; };
const roundsFor = (teams) => Math.max(1, Math.round(Math.log2(nextPow2(teams))));
const maxRounds = (nMgr) => Math.max(1, Math.min(15, Math.floor(POOL_SIZE / nMgr)));

function defaultSettings() {
  return { leagueName: "Fan Fiction Fantasy League", numManagers: 12, rounds: 11, regWeeks: 17, playoffTeams: 6, playoffWeeks: 3, schedulePreset: "season1", tradeDeadlineWeek: 14, starters: 8, byeEnabled: true, byeStart: 6, byeEnd: 13, duration: "medium", seed: Math.floor(Math.random() * 1e9) };
}
function validateSettings(s) {
  const e = [], w = [];
  if (s.numManagers < 8 || s.numManagers > 32 || s.numManagers % 2) e.push("Managers must be an even number from 8 to 32.");
  if (s.rounds < 1 || s.rounds > maxRounds(s.numManagers)) e.push(`With ${s.numManagers} managers the pool of ${POOL_SIZE} competitors allows at most ${maxRounds(s.numManagers)} draft rounds.`);
  if (s.rounds < 11 && s.rounds <= maxRounds(s.numManagers)) w.push("Rosters under 11 are below the usual 11 to 15 competitors per team.");
  if (s.starters < 1 || s.starters > s.rounds) e.push("Starters must be between 1 and the roster size.");
  if (s.regWeeks < 1) e.push("Need at least 1 regular season week.");
  if (s.playoffTeams < 2 || s.playoffTeams > s.numManagers) e.push("Playoff teams must be between 2 and the number of managers.");
  if (s.playoffWeeks < roundsFor(s.playoffTeams)) e.push(`${s.playoffTeams} playoff teams need at least ${roundsFor(s.playoffTeams)} playoff weeks (one per round).`);
  if (s.tradeDeadlineWeek < 1 || s.tradeDeadlineWeek > s.regWeeks + s.playoffWeeks) e.push("Trade deadline must fall inside the season.");
  if (s.byeEnabled) {
    const n = s.byeEnd - s.byeStart + 1;
    if (s.byeStart < 1 || s.byeEnd > s.regWeeks || n < 1) e.push("Bye weeks must fall inside the regular season.");
    else if (![2, 4, 8, 16].includes(n)) e.push(`The bye window is ${n} week${n === 1 ? "" : "s"}. Use 2, 4, 8 or 16 weeks so every week has an even number of franchises playing (8 weeks gives 4 franchises on bye each week).`);
  }
  if (s.regWeeks + s.playoffWeeks > 23) w.push("The season runs longer than the standard 23 weeks.");
  return { errors: e, warnings: w };
}

function newLeague(settings, names) {
  const managers = Array.from({ length: settings.numManagers }, (_, i) => ({ id: i, name: (names && names[i]) || `Manager ${i + 1}`, color: mgrColor(i) }));
  const rng = mulberry32(settings.seed);
  return {
    version: 1, settings, managers, phase: "draft",
    draft: { order: shuffled(managers.map((m) => m.id), rng), picks: [] },
    rosters: Object.fromEntries(managers.map((m) => [m.id, []])),
    schedule: null, results: [], lineups: {}, playoff: null, transactions: [], champion: null, createdAt: Date.now(), scale: defaultScaleSetting(),
  };
}

// ---------- draft ----------
function pickOwner(league, pickIdx) {
  const n = league.managers.length, r = Math.floor(pickIdx / n), i = pickIdx % n;
  return league.draft.order[r % 2 === 0 ? i : n - 1 - i];
}
function draftedSet(league) { return new Set(league.draft.picks.map((p) => p.player)); }
function ownedMap(league) { const m = {}; Object.entries(league.rosters).forEach(([id, names]) => names.forEach((n) => (m[n] = +id))); return m; }
function draftTotal(league) { return league.managers.length * league.settings.rounds; }
function makePick(league, playerName) {
  const idx = league.draft.picks.length;
  if (idx >= draftTotal(league) || draftedSet(league).has(playerName) || !POOL_BY_NAME[playerName]) return league;
  const mgr = pickOwner(league, idx);
  const picks = [...league.draft.picks, { pick: idx, round: Math.floor(idx / league.managers.length) + 1, mgr, player: playerName }];
  const rosters = { ...league.rosters, [mgr]: [...league.rosters[mgr], playerName] };
  return { ...league, draft: { ...league.draft, picks }, rosters };
}
function undoPick(league) {
  const last = league.draft.picks[league.draft.picks.length - 1];
  if (!last) return league;
  return { ...league, draft: { ...league.draft, picks: league.draft.picks.slice(0, -1) }, rosters: { ...league.rosters, [last.mgr]: league.rosters[last.mgr].filter((n) => n !== last.player) } };
}
function bestAvailable(league, rng) {
  const taken = draftedSet(league);
  const avail = POOL.filter((p) => !taken.has(p.n)).sort((a, b) => b.tt - a.tt || a.n.localeCompare(b.n));
  if (!avail.length) return null;
  const r = (rng || Math.random)();
  const k = r < 0.55 ? 0 : r < 0.8 ? 1 : r < 0.92 ? 2 : 3;
  return avail[Math.min(k, avail.length - 1)].n;
}
function autoDraftAll(league, rng) { return autoDraftRest(league, rng); }

// ---------- schedule ----------
// Season 1, the inaugural schedule set by the Commissioner on Nov 29 2026. Weeks 1-17 regular season, 18-19 playoffs, 20 championship.
const SEASON1_WEEKS = [["Football"], ["Track & Field Events"], ["Prison Break"], ["Capture the Flag"], ["Soccer"], ["Shark Tank", "Alliance Island"], ["Corn Hole", "Global Guts"], ["American Gladiators", "Roast Battle"], ["Hide & Seek"], ["Baseball"], ["Arm Wrestling Tournament", "Naked & Afraid"], ["Battle Bots", "Laser Tag"], ["Iron Chef", "Towering Inferno"], ["Family Feud", "Boxing/MMA Rumble"], ["Dodgeball Blitz", "Dance Off"], ["Basketball", "Beer Pong"], ["Royal Rumble"], ["Legends of the Hidden Temple"], ["Battle of the Bands", "Hot Dog Eating Contest"], ["Battle Royale"]];
const SEASON1_THEMES = { 6: "Tropical Week", 11: "Anatomy Week", 12: "Futuristic Week", 13: "Culinary Week" };
const usesSeason1 = (s) => s.schedulePreset === "season1" && s.regWeeks + s.playoffWeeks === SEASON1_WEEKS.length;
const weekTheme = (league, w) => (league.schedule && league.schedule.weeks[w] && league.schedule.weeks[w].theme) || "";
function circlePairs(ids, round) {
  const n = ids.length, arr = ids.slice(1), k = arr.length;
  const rot = round % k, rotated = arr.slice(k - rot).concat(arr.slice(0, k - rot));
  const row = [ids[0], ...rotated], pairs = [];
  for (let i = 0; i < n / 2; i++) pairs.push([row[i], row[n - 1 - i]]);
  return pairs;
}
function genWeekEvents(rng, used) {
  // Every week fields exactly 11 competitors per franchise: one 11-player event, or two events that sum to 11 (4+7 or 5+6).
  const pickFrom = (n) => {
    let pool = EVENTS_DB.filter((e) => e.competitors === n && !used.has(e.name));
    if (!pool.length) pool = EVENTS_DB.filter((e) => e.competitors === n);
    return pool[Math.floor(rng() * pool.length)];
  };
  const r = rng();
  const out = r < 0.25 ? [pickFrom(11)] : r < 0.625 ? [pickFrom(4), pickFrom(7)] : [pickFrom(5), pickFrom(6)];
  out.forEach((e) => used.add(e.name));
  return out.map((e) => e.name);
}
const EVENT_BY_NAME = Object.fromEntries(EVENTS_DB.map((e) => [e.name, e]));
const simEventObj = (ev) => ({ ...ev, key: ev.name, label: ev.name, roster: ev.competitors });
function assignFranchise(team, eventNames, rng) {
  let remaining = [...team.players];
  return eventNames.map((en) => {
    const ev = EVENT_BY_NAME[en];
    if (FULL_ROSTER_ARCH.has(ev.archetype) || ev.competitors >= remaining.length) { const all = remaining.map((p) => p.n); remaining = []; return all.length ? all : team.players.map((p) => p.n); }
    const ranked = remaining.map((p) => ({ p, s: computeBER(p, ev.weights) + rng() * 3 })).sort((a, b) => b.s - a.s).slice(0, ev.competitors).map((x) => x.p);
    remaining = remaining.filter((p) => !ranked.includes(p));
    return ranked.map((p) => p.n);
  });
}
function buildWeek(rngSeed, eventNames, byes) {
  const rng = mulberry32(rngSeed), skip = new Set(byes || []);
  const assign = {};
  TEAMS.forEach((t) => { if (!skip.has(t.name)) assign[t.name] = assignFranchise(t, eventNames, rng); });
  return { events: eventNames, assign };
}
function byeSchedule(settings, fOrder) {
  // each franchise rests exactly once inside the bye window, evenly spread across its weeks
  const out = {};
  if (!settings.byeEnabled) return out;
  const n = settings.byeEnd - settings.byeStart + 1, per = Math.floor(fOrder.length / n);
  if (n < 1 || fOrder.length % n !== 0 || per % 2 !== 0) return out;
  for (let k = 0; k < n; k++) out[settings.byeStart - 1 + k] = fOrder.slice(k * per, (k + 1) * per);
  return out;
}
function weekPairs(fOrder, byes, w) { const skip = new Set(byes || []); return circlePairs(fOrder.filter((n) => !skip.has(n)), w); }
function buildSchedule(league) {
  const s = league.settings, total = s.regWeeks + s.playoffWeeks, rng = mulberry32(s.seed + 7);
  const used = new Set(), weeks = [];
  const fOrder = shuffled(TEAMS.map((t) => t.name), rng);
  const byeMap = byeSchedule(s, shuffled(fOrder, mulberry32(s.seed + 11)));
  for (let w = 0; w < total; w++) {
    const byes = byeMap[w] || [];
    const preset = usesSeason1(s);
    const wk = buildWeek(s.seed * 31 + w * 97 + 5, preset ? SEASON1_WEEKS[w] : genWeekEvents(rng, used), byes);
    if (preset && SEASON1_THEMES[w + 1]) wk.theme = SEASON1_THEMES[w + 1];
    wk.byes = byes; wk.pairs = weekPairs(fOrder, byes, w);
    weeks.push(wk);
  }
  const mids = league.managers.map((m) => m.id), reg = [];
  for (let w = 0; w < s.regWeeks; w++) reg.push(circlePairs(shuffled(mids, mulberry32(s.seed + 3)), w));
  return { weeks, reg, fOrder };
}
function replaceWeekEvents(league, w, names) {
  const old = league.schedule.weeks[w], byes = old.byes || [];
  const wk = buildWeek(Math.floor(Math.random() * 1e9), names, byes);
  wk.byes = byes; wk.pairs = old.pairs; if (old.theme) wk.theme = old.theme;
  return { ...league, schedule: { ...league.schedule, weeks: league.schedule.weeks.map((x, i) => (i === w ? wk : x)) } };
}
function rerollWeek(league, w) {
  const rng = mulberry32(Math.floor(Math.random() * 1e9)), used = new Set();
  league.schedule.weeks.forEach((wk, i) => { if (i !== w) wk.events.forEach((e) => used.add(e)); });
  return replaceWeekEvents(league, w, genWeekEvents(rng, used));
}
function randomizeUnplayed(league) {
  let L = league; const rng = mulberry32(Math.floor(Math.random() * 1e9)), used = new Set();
  L.schedule.weeks.forEach((wk, i) => { if (i < L.results.length) wk.events.forEach((e) => used.add(e)); });
  for (let w = L.results.length; w < L.schedule.weeks.length; w++) L = replaceWeekEvents(L, w, genWeekEvents(rng, used));
  return L;
}
function setWeekEvents(league, w, names) {
  if (w < league.results.length) return { league, error: "That week has already been played." };
  if (!names.length || names.length > 2 || names.some((n) => !EVENT_BY_NAME[n])) return { league, error: "Pick one or two events." };
  if (new Set(names).size !== names.length) return { league, error: "Pick two different events." };
  const sum = names.reduce((t, n) => t + EVENT_BY_NAME[n].competitors, 0);
  if (sum !== 11) return { league, error: `Events must add up to 11 competitors (currently ${sum}). Use one 11-player event, or 4+7 or 5+6.` };
  return { league: replaceWeekEvents(league, w, names) };
}
const isBye = (league, w, name) => { const p = POOL_BY_NAME[name], wk = league.schedule.weeks[w]; return !!(p && wk && (wk.byes || []).includes(p.team)); };
function startSeason(league) {
  return { ...league, phase: "season", schedule: buildSchedule(league), results: [], lineups: {}, playoff: null, champion: null, waivers: league.waivers || defaultWaivers(league) };
}

// ---------- lineups ----------
function playsInWeek(league, w, name) {
  const wk = league.schedule.weeks[w]; const p = POOL_BY_NAME[name]; if (!wk || !p) return [];
  return (wk.assign[p.team] || []).map((list, i) => (list.includes(name) ? wk.events[i] : null)).filter(Boolean);
}
function autoLineup(league, mgr, w, exclude) {
  const roster = league.rosters[mgr] || [];
  const S = league.settings.starters;
  const avg = {}; roster.forEach((n) => { let t = 0, c = 0; league.results.forEach((r) => { if (r.playerFp[n] != null) { t += r.playerFp[n]; c++; } }); avg[n] = c ? t / c : POOL_BY_NAME[n].tt / 4; });
  return [...roster].sort((a, b) => playsInWeek(league, w, b).length - playsInWeek(league, w, a).length || avg[b] - avg[a]).slice(0, S);
}
function effectiveLineup(league, mgr, w) {
  const roster = league.rosters[mgr] || [], S = league.settings.starters;
  const custom = (league.lineups[`${mgr}|${w}`] || []).filter((n) => roster.includes(n));
  if (custom.length >= S) return custom.slice(0, S);
  const fill = autoLineup(league, mgr, w).filter((n) => !custom.includes(n));
  return [...custom, ...fill].slice(0, S);
}

// ---------- event point scaling + calibration ----------
// League points = standardized event points. Every event is centered on SCALE_TARGET league points per competitor, with the spread nudged toward SCALE_SPREAD,
// so a week full of 4-player judged events and a week of 11-player sports score on the same footing. Raw box scores are never changed.
const SCALE_TARGET = 14.5, SCALE_SPREAD = 7;
const SCALE_DATA = {"short":{"Alliance Island":[57.678,0.173,0.251],"Battle Bots":[32.302,0.514,0.45],"Charades":[9.283,1.588,1.562],"Chess Boxing":[18.695,0.654,0.776],"Escape Room Gauntlet":[12.531,0.746,1.15],"Fashion Runway Showdown":[10.104,0.83,1.425],"Giant Jenga":[9.204,0.724,1.575],"Go-Kart Racing":[15.736,0.685,0.918],"Hot Dog Eating Contest":[13.725,1.374,1.063],"Ice Road Truckers":[44.474,2.269,0.328],"Iron Chef":[13.878,1.543,1.063],"Karaoke Showdown":[8.897,1.265,1.63],"Lego Masters Challenge":[9.22,0.865,1.562],"Master Builder Challenge":[10.818,0.833,1.331],"Mecha Arena":[26.505,0.319,0.544],"Mock Trial":[12.15,0.845,1.188],"Monopoly":[12.046,0.828,1.198],"Mousetrap":[12.04,0.858,1.2],"Naked & Afraid":[43.058,0.375,0.339],"Operation":[22.365,0.433,0.646],"Race to the Moon":[19.6,0.895,0.74],"Relay Race":[37.347,0.694,0.389],"Shark Tank":[20.573,1.02,0.713],"Talent Show Takedown":[10.025,0.823,1.434],"The Amazing Race":[18.766,0.419,0.766],"Train Heist":[11.833,0.941,1.222],"Wizard's Duel":[18.957,0.434,0.76],"Basketball":[50.471,0.327,0.288],"Battle of the Bands":[30.034,0.931,0.485],"Dance Off":[20.305,1.76,0.718],"Demolition Derby":[14.294,0.742,1.012],"Family Feud":[13.102,0.748,1.107],"Fear Factor":[9.473,0.529,1.531],"Global Guts":[19.118,1.128,0.758],"Haunted House Gauntlet":[22.962,0.726,0.638],"Heist Night":[15.087,0.769,0.959],"Ninja Warrior":[57.981,2.362,0.253],"Roast Battle":[9.144,0.822,1.502],"Saw":[15.915,0.656,0.907],"American Gladiators":[19.319,0.624,0.751],"Archery Tournament":[17.781,0.513,0.811],"Beach Volleyball":[13.815,1.16,1.05],"Beer Pong":[16.573,0.581,0.87],"Boxing/MMA Rumble":[69.933,0.149,0.207],"Carnival Games":[11.555,0.69,1.245],"Corn Hole":[94.613,0.232,0.154],"Dodgeball Blitz":[34.693,0.448,0.419],"Log Rolling Tournament":[14.224,0.544,1.009],"Olympic Figure Skating":[7.662,1.548,1.892],"Paintball Tournament":[25.879,0.53,0.56],"Space Battle":[28.336,0.382,0.512],"Spelling Bee":[9.51,1.426,1.525],"Sumo Tournament":[23.544,0.358,0.613],"The Floor Is Lava":[29.194,2.678,0.501],"Towering Inferno":[21.956,1.549,0.67],"Treasure Hunt":[13.246,0.794,1.091],"Trivia Titans":[5.655,1.76,2.564],"Underwater Search & Rescue":[11.22,1.044,1.29],"Wipeout":[31.005,1.947,0.47],"Arm Wrestling Tournament":[15.542,0.433,0.926],"Hollywood Squares":[5.766,1.061,2.505],"Kaiju Defense":[10.752,0.769,1.34],"Laser Tag":[12.546,0.908,1.156],"The Great Migration":[50.053,2.44,0.292],"Baseball":[5.409,1.159,2.681],"Fencing Tournament":[16.486,0.566,0.874],"Hide & Seek":[9.896,1.235,1.465],"Royal Rumble":[8.139,0.54,1.649],"Street Fighter Tournament":[15.904,0.533,0.904],"Track & Field Events":[10.86,0.925,1.33],"Weakest Link":[10.016,1.038,1.444],"Battle Royale":[19.116,0.495,0.747],"Capture the Flag":[26.72,0.245,0.543],"Cricket":[6.729,1.386,2.155],"Football":[14.396,0.853,1.007],"Gladiator Arena":[22.128,0.369,0.651],"Grand Prix Showdown":[40.85,0.441,0.355],"High Stakes Poker Night":[19.296,0.595,0.75],"Legends of the Hidden Temple":[6.369,0.877,2.255],"Prison Break":[29.566,0.707,0.494],"Siege Defense":[7.862,1.517,1.844],"Soccer":[7.496,1.334,1.934],"Squid Games":[30.222,0.311,0.478],"The Apprentice":[6.817,1.382,2.123],"Tug of War":[17.479,0.47,0.823],"Zombie Outbreak Containment":[7.807,1.061,1.846]},"medium":{"Alliance Island":[57.66,0.172,0.251],"Battle Bots":[61.148,0.239,0.237],"Charades":[13.679,1.3,1.062],"Chess Boxing":[23.926,0.567,0.606],"Escape Room Gauntlet":[18.062,0.661,0.801],"Fashion Runway Showdown":[13.806,0.761,1.046],"Giant Jenga":[14.369,0.446,1.009],"Go-Kart Racing":[19.08,0.683,0.76],"Hot Dog Eating Contest":[13.745,1.389,1.062],"Ice Road Truckers":[53.476,1.804,0.273],"Iron Chef":[14.031,1.576,1.051],"Karaoke Showdown":[12.652,1.059,1.146],"Lego Masters Challenge":[12.3,0.797,1.173],"Master Builder Challenge":[14.854,0.769,0.973],"Mecha Arena":[29.425,0.284,0.493],"Mock Trial":[17.204,0.787,0.843],"Monopoly":[17.604,0.714,0.824],"Mousetrap":[17.891,0.728,0.81],"Naked & Afraid":[53.193,0.359,0.275],"Operation":[42.818,0.232,0.338],"Race to the Moon":[24.562,0.882,0.591],"Relay Race":[46.395,0.662,0.313],"Shark Tank":[20.32,1.019,0.721],"Talent Show Takedown":[13.719,0.761,1.053],"The Amazing Race":[28.062,0.346,0.517],"Train Heist":[17.665,0.836,0.821],"Wizard's Duel":[35.811,0.24,0.403],"Basketball":[50.697,0.327,0.287],"Battle of the Bands":[30.283,0.918,0.481],"Dance Off":[20.284,1.77,0.719],"Demolition Derby":[15.633,0.672,0.928],"Family Feud":[13.209,0.736,1.098],"Fear Factor":[12.109,0.404,1.197],"Global Guts":[19.122,1.121,0.758],"Haunted House Gauntlet":[22.853,0.714,0.64],"Heist Night":[22.895,0.642,0.633],"Ninja Warrior":[57.99,2.367,0.253],"Roast Battle":[9.171,0.812,1.493],"Saw":[23.635,0.583,0.614],"American Gladiators":[20.197,0.537,0.718],"Archery Tournament":[33.456,0.286,0.432],"Beach Volleyball":[19.494,0.953,0.746],"Beer Pong":[31.209,0.319,0.465],"Boxing/MMA Rumble":[70.491,0.148,0.206],"Carnival Games":[16.818,0.575,0.859],"Corn Hole":[94.432,0.238,0.154],"Dodgeball Blitz":[42.943,0.36,0.338],"Log Rolling Tournament":[24.714,0.345,0.583],"Olympic Figure Skating":[10.663,1.307,1.36],"Paintball Tournament":[28.674,0.443,0.506],"Space Battle":[30.537,0.347,0.475],"Spelling Bee":[14.04,1.175,1.033],"Sumo Tournament":[43.415,0.208,0.333],"The Floor Is Lava":[33.175,2.224,0.441],"Towering Inferno":[21.902,1.57,0.671],"Treasure Hunt":[19.454,0.694,0.745],"Trivia Titans":[7.591,1.442,1.91],"Underwater Search & Rescue":[16.819,0.839,0.862],"Wipeout":[35.315,1.824,0.413],"Arm Wrestling Tournament":[15.535,0.437,0.927],"Hollywood Squares":[5.755,1.052,2.508],"Kaiju Defense":[14.747,0.713,0.98],"Laser Tag":[12.593,0.898,1.151],"The Great Migration":[59.296,1.976,0.246],"Baseball":[5.407,1.147,2.682],"Fencing Tournament":[30.935,0.309,0.467],"Hide & Seek":[14.489,1.006,1.001],"Royal Rumble":[8.058,0.53,1.652],"Street Fighter Tournament":[29.71,0.289,0.485],"Track & Field Events":[10.857,0.924,1.33],"Weakest Link":[14.304,0.917,1.014],"Battle Royale":[19.127,0.505,0.748],"Capture the Flag":[27.151,0.242,0.534],"Cricket":[9.34,1.107,1.552],"Football":[20.98,0.598,0.691],"Gladiator Arena":[23.095,0.34,0.625],"Grand Prix Showdown":[53.417,0.365,0.271],"High Stakes Poker Night":[30.102,0.466,0.482],"Legends of the Hidden Temple":[6.385,0.875,2.249],"Prison Break":[33.335,0.588,0.437],"Siege Defense":[11.424,1.226,1.269],"Soccer":[10.434,1.058,1.39],"Squid Games":[32.691,0.281,0.444],"The Apprentice":[9.475,1.153,1.527],"Tug of War":[32.371,0.257,0.446],"Zombie Outbreak Containment":[10.474,0.831,1.375]},"long":{"Alliance Island":[57.619,0.172,0.252],"Battle Bots":[63.173,0.213,0.23],"Charades":[18.018,1.116,0.807],"Chess Boxing":[29.696,0.477,0.488],"Escape Room Gauntlet":[23.41,0.61,0.619],"Fashion Runway Showdown":[17.465,0.711,0.83],"Giant Jenga":[18.502,0.332,0.784],"Go-Kart Racing":[25.229,0.666,0.575],"Hot Dog Eating Contest":[13.729,1.371,1.063],"Ice Road Truckers":[71.838,1.314,0.203],"Iron Chef":[14.024,1.567,1.053],"Karaoke Showdown":[16.402,0.938,0.884],"Lego Masters Challenge":[15.399,0.748,0.94],"Master Builder Challenge":[19.099,0.718,0.759],"Mecha Arena":[29.873,0.276,0.485],"Mock Trial":[22.181,0.721,0.654],"Monopoly":[22.906,0.628,0.633],"Mousetrap":[23.189,0.643,0.625],"Naked & Afraid":[63.762,0.325,0.23],"Operation":[63.087,0.162,0.229],"Race to the Moon":[34.624,0.894,0.42],"Relay Race":[63.817,0.62,0.228],"Shark Tank":[20.535,1.013,0.714],"Talent Show Takedown":[17.346,0.706,0.834],"The Amazing Race":[37.124,0.289,0.391],"Train Heist":[23.185,0.746,0.625],"Wizard's Duel":[52.768,0.164,0.274],"Basketball":[50.639,0.318,0.287],"Battle of the Bands":[30.145,0.936,0.483],"Dance Off":[20.297,1.752,0.719],"Demolition Derby":[15.73,0.653,0.922],"Family Feud":[13.014,0.756,1.114],"Fear Factor":[14.662,0.333,0.989],"Global Guts":[19.117,1.114,0.758],"Haunted House Gauntlet":[22.885,0.704,0.639],"Heist Night":[30.572,0.557,0.475],"Ninja Warrior":[57.977,2.346,0.253],"Roast Battle":[9.26,0.82,1.485],"Saw":[31.259,0.519,0.464],"American Gladiators":[20.342,0.474,0.711],"Archery Tournament":[49.187,0.198,0.294],"Beach Volleyball":[26.778,0.772,0.543],"Beer Pong":[45.693,0.219,0.317],"Boxing/MMA Rumble":[68.905,0.155,0.21],"Carnival Games":[22.241,0.512,0.651],"Corn Hole":[94.984,0.236,0.153],"Dodgeball Blitz":[49.319,0.301,0.294],"Log Rolling Tournament":[35.309,0.25,0.409],"Olympic Figure Skating":[13.907,1.143,1.043],"Paintball Tournament":[29.014,0.423,0.5],"Space Battle":[30.977,0.335,0.468],"Spelling Bee":[18.493,1.028,0.786],"Sumo Tournament":[63.404,0.146,0.229],"The Floor Is Lava":[41.315,1.859,0.353],"Towering Inferno":[22.094,1.574,0.665],"Treasure Hunt":[25.615,0.625,0.566],"Trivia Titans":[10.164,1.184,1.427],"Underwater Search & Rescue":[22.525,0.709,0.644],"Wipeout":[44.022,1.71,0.332],"Arm Wrestling Tournament":[15.539,0.431,0.927],"Hollywood Squares":[5.764,1.057,2.506],"Kaiju Defense":[18.837,0.675,0.77],"Laser Tag":[12.594,0.904,1.151],"The Great Migration":[77.927,1.455,0.187],"Baseball":[5.42,1.161,2.675],"Fencing Tournament":[45.199,0.211,0.32],"Hide & Seek":[19.329,0.87,0.752],"Royal Rumble":[8.04,0.53,1.656],"Street Fighter Tournament":[43.678,0.197,0.33],"Track & Field Events":[10.846,0.923,1.331],"Weakest Link":[18.684,0.835,0.776],"Battle Royale":[18.947,0.495,0.753],"Capture the Flag":[26.828,0.246,0.54],"Cricket":[12.564,0.885,1.154],"Football":[28.906,0.448,0.502],"Gladiator Arena":[23.426,0.334,0.617],"Grand Prix Showdown":[78.268,0.273,0.185],"High Stakes Poker Night":[40.873,0.392,0.356],"Legends of the Hidden Temple":[6.382,0.877,2.253],"Prison Break":[37.397,0.529,0.39],"Siege Defense":[14.998,1.047,0.967],"Soccer":[14.129,0.859,1.026],"Squid Games":[33.198,0.273,0.437],"The Apprentice":[12.177,1.016,1.191],"Tug of War":[47.294,0.174,0.305],"Zombie Outbreak Containment":[13.189,0.688,1.093]}};
const r3 = (x) => Math.round(x * 1000) / 1000;
function deriveScale(mean, sd, T, S) {
  T = T || SCALE_TARGET; S = S || SCALE_SPREAD;
  const f = T / Math.max(mean, 1);
  const k = S / Math.max(sd, 0.5);
  return { m: r3(mean), k: r3(k), f: r3(f) };
}
function applyScale(raw, sc, T) {
  if (!sc) return raw;
  T = T || SCALE_TARGET;
  let lp = T + sc.k * (raw - sc.m);
  if (raw < 0) lp = Math.min(lp, raw * Math.min(1, Math.max(sc.f, 0.4)));
  else lp = Math.max(lp, 1 + Math.min(raw, 3) * 0.5);   // the participation floor survives scaling: nobody who showed up lands at zero
  lp = Math.max(lp, -T);
  const cap = 4 * T; if (lp > cap) lp = cap + (lp - cap) * 0.4;   // soft ceiling on freak scores
  return lp;
}
function scaleLookupFor(league, duration) {
  const s = league && league.scale; if (!s || !s.on) return null;
  const tbl = s.table || SCALE_DATA[duration] || SCALE_DATA.medium || {};
  return (name) => { const v = tbl[name]; return v ? (Array.isArray(v) ? { m: v[0], k: v[1], f: v[2] } : v) : null; };
}
function defaultScaleSetting() { return { on: true, table: null, src: "built-in", target: SCALE_TARGET }; }

// ---- calibration: run one event many times with the same assignment logic the league uses ----
function calibrateEvent(ev, n, duration, rng) {
  const vals = [], sides = []; let errs = 0;
  for (let i = 0; i < n; i++) {
    let a = Math.floor(rng() * TEAMS.length), b; do { b = Math.floor(rng() * TEAMS.length); } while (b === a);
    const tA = TEAMS[a], tB = TEAMS[b];
    const pick = (t) => assignFranchise(t, [ev.name], rng)[0].map((nm) => t.players.find((p) => p.n === nm)).filter(Boolean);
    const rA = autoAssignFootball(tA.players), rB = autoAssignFootball(tB.players);
    try {
      const run = runEventSim({ event: simEventObj(ev), teamA: tA, teamB: tB, pickedA: pick(tA), pickedB: pick(tB), rolesA: rA, rolesB: rB, kickerA: rA.QB.n, kickerB: rB.QB.n, duration });
      const namesA = new Set(tA.players.map((p) => p.n)); let sa = 0, sb = 0;
      Object.entries(run.summary.boxScore).forEach(([nm, bx]) => { vals.push(bx.fp); if (namesA.has(nm)) sa += bx.fp; else sb += bx.fp; });
      sides.push(sa, sb);
    } catch (e) { errs++; }
  }
  return { name: ev.name, comp: ev.competitors, arch: ev.archetype, n: vals.length, errs, vals, sides };
}
function summarizeVals(vals) {
  const v = [...vals].sort((x, y) => x - y), L = v.length || 1;
  const q = (p) => v[Math.min(v.length - 1, Math.floor(p * L))] || 0;
  const mean = v.reduce((s, x) => s + x, 0) / L;
  const sd = Math.sqrt(v.reduce((s, x) => s + (x - mean) * (x - mean), 0) / L);
  return { mean, sd, p5: q(0.05), p50: q(0.5), p95: q(0.95), p99: q(0.99), max: v[v.length - 1] || 0, min: v[0] || 0, neg: v.filter((x) => x < 0).length / L };
}
// fit slope and offset against the output after the floor and ceiling, so every event lands on the same mean and spread
function fitScale(vals, st, T, S) {
  T = T || SCALE_TARGET; S = S || SCALE_SPREAD;
  let m = st.mean, k = S / Math.max(st.sd, 0.5);
  let sc = { m, k, f: T / Math.max(st.mean, 1) };
  for (let it = 0; it < 40; it++) {
    sc = { m: r3(m), k: r3(k), f: r3(T / Math.max(st.mean, 1)) };
    const out = summarizeVals(vals.map((x) => applyScale(x, sc, T)));
    if (Math.abs(out.mean - T) < 0.05 && Math.abs(out.sd - S) < 0.05) break;
    k = k * Math.pow(S / Math.max(out.sd, 0.1), 0.8);
    m = m + (out.mean - T) / Math.max(k, 0.01);
  }
  // a fit that flattens the event (heavy catastrophe mass near the floor) falls back to the mean-and-spread slope
  if (sc.k < 0.5 * (S / Math.max(st.sd, 0.5))) return deriveScale(st.mean, st.sd, T, S);
  return sc;
}
function finishCalibration(raws, T, S) {
  const rows = raws.map((r) => {
    const st = summarizeVals(r.vals), sc = fitScale(r.vals, st, T, S);
    const sv = summarizeVals(r.vals.map((x) => applyScale(x, sc, T)));
    const sideMean = r.sides.length ? r.sides.reduce((s, x) => s + x, 0) / r.sides.length : 0;
    return { name: r.name, comp: r.comp, arch: r.arch, n: r.n, errs: r.errs, raw: st, lg: sv, scale: sc, sideMean };
  });
  const means = rows.map((r) => r.raw.mean).sort((a, b) => a - b), med = means[Math.floor(means.length / 2)] || 1;
  rows.forEach((r) => {
    const f = [], cv = r.raw.sd / Math.max(r.raw.mean, 0.1);
    if (r.raw.mean > med * 1.6) f.push("runs hot"); if (r.raw.mean < med * 0.55) f.push("runs cold");
    if (cv > 0.9) f.push("swingy"); if (cv < 0.15) f.push("flat");
    if (r.raw.p99 > r.raw.mean * 4.5) f.push("heavy tail");
    if (r.errs) f.push("errors");
    r.flags = f; r.cv = cv;
  });
  return { rows, median: med, target: T || SCALE_TARGET, spread: S || SCALE_SPREAD };
}
function runCalibrationSync(n, duration, seed) {
  const rng = mulberry32(seed || 777);
  return finishCalibration(EVENTS_DB.map((ev) => calibrateEvent(ev, n, duration, rng)));
}
async function runCalibrationAsync(n, duration, onProgress) {
  const rng = mulberry32(Math.floor(Math.random() * 1e9)), raws = [];
  for (let i = 0; i < EVENTS_DB.length; i++) {
    raws.push(calibrateEvent(EVENTS_DB[i], n, duration, rng));
    if (onProgress) onProgress((i + 1) / EVENTS_DB.length);
    await new Promise((r) => setTimeout(r, 0));
  }
  return finishCalibration(raws);
}
function scaleTableFromReport(rep) { const t = {}; rep.rows.forEach((r) => { t[r.name] = [r.scale.m, r.scale.k, r.scale.f]; }); return t; }
function calibrationCsv(rep, duration) {
  const head = ["Event", "Competitors", "Engine", "Runs", "Raw avg", "Raw SD", "Raw p5", "Raw median", "Raw p95", "Raw p99", "Raw max", "Raw min", "Catastrophe %", "Scale slope k", "League avg", "League SD", "League p95", "League max", "Flags"];
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const lines = [head.join(",")];
  rep.rows.forEach((r) => lines.push([`"${r.name}"`, r.comp, r.arch, r.n, f1(r.raw.mean), f1(r.raw.sd), f1(r.raw.p5), f1(r.raw.p50), f1(r.raw.p95), f1(r.raw.p99), f1(r.raw.max), f1(r.raw.min), f1(r.raw.neg * 100), r.scale.k, f1(r.lg.mean), f1(r.lg.sd), f1(r.lg.p95), f1(r.lg.max), `"${r.flags.join("; ")}"`].join(",")));
  return lines.join("\n");
}


// ---------- player projections + smart auto-pick ----------
const PROJ_DATA = {"Sephiroth":[16.15,7.85,8,26.1],"Solid Snake":[16.25,7.72,7.8,26.3],"Samus":[15.52,7.29,7.6,25.2],"Captain Falcon":[15.62,7.58,7.7,25.3],"Elrond":[15.88,6.86,8.2,24.4],"Tom Bombadil":[19.17,8.39,9.6,31.2],"Gandalf the White":[18.06,8.42,8.6,29.5],"Legolas":[14.58,6.72,7,23.7],"Kirby":[12.7,5.97,6,20.9],"Banjo & Kazooie":[13.86,6.28,6.6,22.6],"Cloud Strife":[14.92,6.78,7.5,24],"Minecraft Steve":[13.64,6.73,6.3,22.7],"Ness":[14.78,6.75,7,23.8],"Pac-Man":[9.34,6.06,2.5,16.9],"Sora":[16.58,7.68,8.2,26.2],"Aragorn":[14.28,6.52,6.8,22.9],"Gimli":[13.68,6.38,6.5,22.4],"Sauron":[14.45,6.36,7.3,22.9],"Durin's Bane":[9.2,6.16,2.5,17.8],"Smaug":[16.4,7.67,7.9,26.1],"Treebeard (Ent)":[12.91,6.06,5.7,21.5],"Boromir":[13.84,6.33,6.7,22.5],"Frieza":[20.59,8.89,10,32.2],"Android 18":[16.54,7.04,8.5,25.2],"Vegeta":[15.72,6.85,7.6,24.3],"Cell":[16.94,7.23,8.4,26.1],"Thumbelina":[14.79,7.1,6.8,24.5],"Rumpelstiltskin":[16.51,8.03,7.5,27.9],"Mother Goose":[14.87,7.8,6.7,25.6],"Pied Piper":[13.85,6.23,6.8,22.5],"Goku":[16.85,7.15,8.4,25.7],"Gohan":[17.07,7.08,9,26],"Piccolo":[15.86,6.52,8.2,24.2],"Trunks":[16.19,6.68,8.6,24.8],"Krillin":[16.37,6.9,8.4,25.3],"Majin Buu":[15.58,6.75,7.4,24.1],"Tien Shinhan":[15.6,6.33,8.3,23.8],"Big Bad Wolf":[14.68,7.51,6.9,24.5],"Shrek":[12.49,6.58,6,21.4],"Puss in Boots":[14.75,7.25,7,24.4],"Jack Frost":[15.12,7.15,7.6,24.1],"Pinocchio":[13.15,6.14,6.5,22],"The Ugly Duckling":[12.34,6.03,5.9,21.1],"The Gingerbread Man":[13.27,6.65,5.9,22.9],"The Rock":[17.92,7.96,9.2,28.9],"Ric Flair":[17.41,7.94,8.2,28.4],"John Cena":[17.92,7.96,9,28.3],"Stone Cold Steve Austin":[16.13,7,8.2,25.1],"Rosalina":[17.44,8.67,8,30.8],"Daisy":[12.35,6.42,6.3,20.5],"Princess Peach":[13.24,6.55,6.6,21.5],"Yoshi":[11.31,5.94,5,19.4],"The Undertaker":[16.97,7.28,8.9,26.2],"Hulk Hogan":[15.53,6.42,7.9,23.6],"Andre the Giant":[9.79,5.38,3.9,17.1],"The Ultimate Warrior":[14.09,6.52,6.4,22.8],"Macho Man Randy Savage":[16.02,6.88,8,24.7],"Triple H":[16.25,6.83,8.4,25.2],"Kane":[12.8,6.03,5.8,21.7],"Mario Mario":[12.04,6.26,5.9,20.4],"Luigi Mario":[11.33,5.96,5.2,19.4],"Captain Toad":[9.23,5.52,2.7,16.3],"Bowser":[11.29,6.43,5.3,19.3],"Bowser Jr.":[11.81,6.08,5.9,19.6],"Wario":[7.54,5.21,2.5,13.9],"Waluigi":[7.8,5.74,2.5,14.2],"Horus":[18.35,7.05,10.3,26.9],"Ra":[23.69,8.75,12.2,34.6],"Imhotep":[15.09,7.2,7,25.2],"Set":[17.78,7.27,9.8,26.8],"Albus Dumbledore":[16.18,8.7,7.4,28.9],"Lord Voldemort":[14.6,7.9,6.8,25.3],"Mad-Eye Moody":[12.8,6.34,6.3,21.2],"Hermione Granger":[13.15,6.72,6.2,22.4],"Scorpion King":[11.37,5.9,5.4,19.6],"Osiris":[17.09,7.41,8.7,26.5],"Anubis":[16.91,7.23,9.1,25.9],"The Sphinx":[15.81,6.88,7.8,24.5],"Cleopatra":[13.57,6.81,6.1,22.8],"King Tut":[9.76,5.44,3.9,17.1],"Pharaoh Ramses II":[14.54,6.23,7.2,22.9],"Harry Potter":[12.95,6.67,6.3,22.1],"Rubeus Hagrid":[9.5,5.66,2.8,17.1],"Sirius Black":[13.04,6.59,6.3,22.1],"Ron Weasley":[11.59,5.93,5.3,19.9],"Severus Snape":[12.54,6.26,6.1,20.9],"Dobby":[11.53,5.94,5.3,19.8],"Newt Scamander":[13.36,6.68,6.4,22.2],"Pecos Bill":[16.23,8.27,7.5,26.7],"Johnny Appleseed":[15.49,8,6.9,26.6],"Davy Crockett":[13.66,6.19,6.9,22.3],"Annie Oakley":[15.48,7.8,7.1,26.3],"Mewtwo":[18.1,9.09,8.4,31.5],"Lucario":[13.75,6.76,7,22.4],"Greninja":[13.21,6.49,6.7,21.6],"Hawlucha":[12.76,6.83,6,22.3],"Paul Bunyan":[12.37,6.75,5.5,21.8],"John Henry":[12.96,6.15,6.3,21.6],"Calamity Jane":[13.04,6.24,6.2,21.8],"Wyatt Earp":[13.85,6.68,6.7,22.9],"Buffalo Bill Cody":[13.86,6.61,6.7,22.9],"Uncle Sam":[14.23,6.83,7.1,22.9],"Rip Van Winkle":[11.85,5.86,5.8,19.9],"Pikachu":[12.32,6.23,5.7,20.9],"Charizard":[12.25,6.8,5.7,21.4],"Squirtle":[10.69,5.66,4.8,18.2],"Mr. Mime":[9.3,5.5,3,16.3],"Jigglypuff":[12.65,6.98,5.7,22.4],"Eevee":[12.65,6.38,6,21.6],"Machamp":[8.04,5.6,2.5,14.9],"Professor Zoom":[15.09,7.73,7.2,25.1],"Sinestro":[14.11,6.91,6.8,23],"Brainiac":[14.42,7.43,6.7,24.1],"General Zod":[15.62,8.09,7.1,26],"Superman":[21.83,9.03,10.6,33.5],"Martian Manhunter":[17.02,7.21,8.8,26.3],"Batman":[16.22,6.9,8.3,25],"Wonder woman":[16.51,7.05,8.7,25.6],"Lex Luthor":[13.48,6.81,6.3,22.5],"Darkseid":[14.97,7.37,7.2,24.7],"Deathstroke":[15.77,7.59,7.6,25.6],"Killer Croc":[8.62,5.68,2.5,16.3],"Doomsday":[10.07,6.59,2.5,19.9],"Lobo":[10.94,6.31,4.1,19.9],"Gorilla Grodd":[13.41,6.54,6.4,22.3],"Green Lantern":[15.35,6.54,7.9,23.7],"Aquaman":[15.11,6.36,7.6,23.7],"Apache Chief":[11.8,5.89,5.4,19.9],"Plastic Man":[13.71,6.03,6.7,22.4],"Cyborg":[14.29,6.27,7,22.7],"The Flash":[16.41,7.13,8.3,25.4],"Shazaam":[16.41,7.13,8.4,25.5],"Harley Quinn":[15.54,7.53,7.6,25.5],"Catwoman":[16.36,8.13,7.8,27.3],"Two-Face":[14.07,6.61,6.8,23],"Penguin":[13.15,6.65,6.2,22.4],"Robin Hood":[15.8,6.9,8.1,25],"Van Helsing":[15.98,7.08,8.2,25.1],"James Bond":[17.65,7.93,9.1,28.9],"King Arthur":[16.59,7.52,8.4,26.6],"Joker":[13.39,6.81,6,22.9],"Bane":[12.88,7.13,5.7,22.3],"Riddler":[11.83,6.27,5.4,20.3],"Poison Ivy":[13.75,6.47,6.7,22.5],"Mr. Freeze":[12.09,6.09,5.7,20.6],"Scarecrow":[12.1,6.25,5.7,20.6],"Clayface":[14.66,7.9,6.3,25],"Merlin":[15.04,7.04,7.1,24.1],"Mr Hyde":[8.91,6.3,2.5,17.4],"Gilgamesh":[16.47,7.05,8.6,25.7],"Dorian Gray":[16.28,7.57,7.8,26.2],"Don Quixote":[9.11,5.64,3.4,16.1],"Sherlock Holmes":[11.97,6.24,5.6,20.9],"Beowulf":[17.1,8.16,7.9,27.5],"Black Adam":[16.53,8.02,8,26.5],"Doctor Fate":[17.6,8.16,8.7,28.8],"Nightwing":[13.55,6.63,6.6,22.4],"Constantine":[14.72,7.42,6.7,25.2],"Laura Croft":[18.82,8.8,8.7,31.5],"Link":[14.02,6.83,6.7,23.1],"Star Fox":[14.55,6.68,7.4,23.1],"Master Chief":[15.31,7.12,7.7,24.6],"Green Arrow":[11.6,6.21,5.3,19.9],"The Atom":[13.18,6.74,6.3,22.8],"Deadshot":[10.54,5.73,4.5,18.2],"Hawkman":[12.14,6.62,5.2,21.1],"Swamp Thing":[11.73,6.4,5.3,20.3],"Supergirl":[16.56,7.95,7.9,27],"King Shark":[9.39,6.24,2.5,17.8],"Princess Zelda":[14.96,7.68,6.8,25.6],"Donkey Kong":[10.83,5.89,4.6,19.3],"Diddy Kong":[11.54,6.36,4.8,20.4],"Little Mac":[12.85,6.7,5.6,22.5],"Earthworm Jim":[10.69,5.83,4.4,18.4],"Kratos":[13.4,6.97,6.3,22.5],"Crash Bandicoot":[10.91,5.83,4.8,18.9],"Tarzan":[18.45,8.59,9,31.2],"The Genie":[17.89,7.92,9,28.9],"Mulan":[14.42,6.73,7.2,23.2],"Peter Pan":[14.09,6.82,6.6,23.2],"Magneto":[15.9,7.97,7.3,26.7],"Scarlet Witch":[15.38,7.6,7.3,25.5],"Thanos":[15.95,7.84,7.6,26.1],"Ultron":[14.62,7.02,7,23.7],"Mickey Mouse":[11.99,6.27,5.5,20.9],"Elsa":[13.31,6.96,6,22.5],"Maui":[13.43,6.38,6.7,22.1],"Simba":[10.82,5.61,5,18.6],"Stitch":[15.18,6.86,8.1,24],"Wreck-it Ralph":[11.02,5.53,5.2,18.4],"Beast":[11.19,5.48,5.4,18.8],"Dr. Doom":[14.47,6.86,7,23.4],"Venom":[11.38,6.05,5,19.9],"Loki":[14.25,6.78,6.7,23],"Apocalypse":[13.67,6.83,6.2,22.5],"Juggernaut":[10.42,6.49,3.3,19.9],"Dr. Octopus":[11.3,5.93,5.1,19.4],"Winter Soldier":[11.65,6.04,5.3,20.3],"Yoda":[19.88,8.85,9.6,32],"Obi-Wan Kenobi":[15.53,6.97,8,24.6],"Luke Skywalker":[15.34,7.02,7.5,24.4],"Han Solo":[15.13,7.13,7.4,24.8],"Silver Surfer":[19.18,9.55,8.5,32.5],"Human Torch":[12.68,6.33,6.3,21],"Star-Lord":[13.35,6.69,6.4,22.4],"Daredevil":[12.87,6.62,6.1,22],"Darth Vader":[13.73,6.62,6.7,22.5],"Chewbacca":[10.27,5.44,4.4,17.7],"Mace Windu":[15.51,7.26,7.8,24.8],"Boba Fett":[12.49,6.28,5.9,20.9],"Jar Jar Binks":[9.7,5.53,4,16.9],"General Grievous":[12.66,7.75,4.6,22.8],"Kylo Ren":[13.38,6.56,6.3,22.2],"Ghost Rider":[12.84,6.86,5.8,22.1],"Punisher":[10.79,5.74,4.9,18.3],"Groot":[9.84,5.81,3.3,17.8],"Rocket Raccoon":[11.77,6.05,5.5,19.5],"Mr. Fantastic":[12.23,6.21,5.9,20.3],"Thing (Ben Grimm)":[11.12,6.21,5,19.3],"Invisible Woman":[13.45,6.8,6.5,22.5],"GEICO Gecko":[14.16,6.7,6.7,23.3],"Energizer Bunny":[16.09,8.14,7.4,26.6],"Lucky the Leprechaun":[15.17,7.36,6.9,25.3],"Ronald McDonald":[13.65,6.61,6.6,22.6],"Bugs Bunny":[17.4,8.9,7.9,30.5],"Roadrunner":[12.54,6.91,5.5,22.3],"Daffy Duck":[12.38,6.27,6.2,20.7],"Speedy Gonzales":[12.13,6.29,5.8,20.8],"Burger King":[12.67,6.11,6,21.5],"Jolly Green Giant":[13.4,6.7,6.1,22.5],"Kool-Aid Man":[11.41,5.81,5.2,19.5],"Tony the Tiger":[14.73,7.09,7.3,24],"Mr. Clean":[14.27,6.8,6.9,22.9],"Mr. Peanut":[15.89,8.04,7.2,27.2],"Chester Cheetah":[12.59,6.27,5.9,21.4],"Porky Pig":[11.36,6,5.3,19.3],"Foghorn Leghorn":[11.25,6.17,4.9,19.4],"Wile E. Coyote":[10.75,6.1,4.3,18.9],"Yosemite Sam":[11.58,6.04,5.2,19.9],"Marvin the Martian":[12.74,6.5,6.3,21.3],"Tasmanian Devil":[10.24,6.59,3.2,19.8],"Elmer Fudd":[10.07,5.5,4.4,17.7],"Jean Grey":[13.75,7.21,6.3,23.6],"Wolverine":[14.79,7.19,7.3,24.5],"Professor Xavier":[12.57,7.01,5.7,22.1],"Cyclops":[12.96,6.21,6.4,21.4],"Odo":[16.11,7.12,8.4,25.1],"Data":[19.65,9.01,9.6,31.9],"Seven of Nine":[15.32,6.58,8.2,24],"Captain Jean-Luc Picard":[15.64,8.18,6.7,27.3],"Beast (Hank McCoy)":[13.58,6.77,6.6,22.7],"Storm":[14.26,7.31,6.8,24.3],"Colossus":[10.69,5.94,4.7,18.6],"Rogue":[14.81,7.52,7,24.7],"Nightcrawler":[13.92,7.14,6.6,23.4],"Gambit":[12.32,6.05,5.9,20.7],"Deadpool":[14.05,6.89,6.7,23],"Spock":[14.64,6.79,6.9,23.7],"Benjamin Sisko":[15.35,6.86,7.6,24.4],"Captain James T. Kirk":[16.2,7.16,8,25.6],"Worf":[13.61,7.01,6.1,22.7],"Leonard \"Bones\" McCoy":[12.92,6.26,5.9,21.7],"Montgomery \"Scotty\" Scott":[12.62,5.98,5.9,20.9],"Kang":[14.83,6.79,7.2,24],"Falcor":[15.72,7.36,7.9,25.5],"John Wick":[14.14,6.78,7.3,22.9],"Neo":[18.32,8.96,8.3,31.5],"Indiana Jones":[14.74,7.33,6.8,24.5],"Mothman":[15.19,7.79,7.1,25.9],"Centaur":[15.22,7.69,7.4,26],"Medusa":[11.29,6.39,5.1,19.5],"Loch Ness Monster":[12.3,6.64,5.7,21],"Leonidas":[13.55,6.89,6.4,22.4],"Rocky Balboa":[11.05,5.61,5.3,18.6],"Rambo":[11.46,6,5.4,20],"Zorro":[12.33,6.18,5.9,20.6],"Forrest Gump":[9.44,5.35,3.2,16.5],"Beatrix Kiddo":[11.3,6.36,5,19.8],"William Wallace":[12.79,6.83,6.1,21.6],"Golem":[9.05,6.2,2.5,17.8],"Kraken":[8.84,6.12,2.5,17.7],"Oni":[11.52,6.19,5.1,19.9],"Minotaur":[8.13,5.55,2.5,15.6],"Cyclopes":[8.09,5.58,2.5,15.6],"Yeti":[11.26,6.43,4.7,19.9],"Sasquatch":[8.37,5.55,2.5,15.7],"Cthulhu":[20.7,9.45,9.4,33.5],"Ben 10":[13.94,6.35,7.3,22.2],"Invader Zim":[13.46,6.65,6.5,22.9],"Na'vi":[12.56,6.46,5.7,21.4],"Zeus":[22.8,8.72,12,34.2],"Apollo":[18.78,7.34,10.5,28.2],"Athena":[18.23,7.31,10.3,27.2],"Poseidon":[17.63,7.15,9.6,26.8],"Xenomorph":[13.2,7.41,5.7,22.8],"Predator":[11.68,6.48,5.2,20.4],"E.T.":[11.89,6.75,5.3,20.6],"Dalek":[13.08,6.61,6.2,22],"Alf":[12.45,6.15,5.8,20.8],"Zoidberg":[11.86,6.01,5.4,20.3],"Blue Meanie":[12.14,6.09,5.6,20.9],"Hercules":[13.85,6.14,6.7,22.5],"Hades":[16.91,7.15,8.4,25.9],"Achilles":[15.38,6.34,7.7,23.6],"Odysseus":[17.63,7.22,9.1,26.7],"Perseus":[16.61,6.49,8.9,25],"Atlas":[12.61,6.12,5.6,21.2],"Ares":[12.81,6.12,6,21.9],"Optimus Prime":[19.62,9.13,8.9,32.1],"Megatron":[13.51,6.81,6.6,22.5],"T-800":[13.19,6.88,5.8,22.3],"Robo-Cop":[12.39,6.4,5.7,21.1],"Pennywise":[15.97,8.15,7.6,27.7],"Count Dracula":[14.01,7.34,6.8,23.5],"Freddy Krueger":[11.45,5.94,5.6,18.7],"The Headless Horseman":[11.26,6.7,4.4,20.2],"Iron Giant":[13.36,6.86,6,22.6],"T-1000":[12.38,6.75,5.4,21.8],"Megazord":[11.99,6.14,5.5,20.6],"Bender Bending Rodriguez":[10.81,5.78,4.8,18.9],"Voltron":[12.94,6.72,5.8,22.1],"Baymax":[13.79,6.69,6.7,22.5],"Mega Man":[12.75,6.39,6.1,21.5],"Frankenstein's Monster":[7.39,5.49,2.5,13.9],"Stay Puft Marshmallow Man":[7.63,5.41,2.5,14.4],"Jason Voorhees":[9.17,5.83,2.5,17.3],"Godzilla":[10.83,7.19,3.7,19.9],"King Kong":[10.92,6.32,4.7,19.4],"Wolf-man":[9.65,6.27,2.5,18.2],"Beetlejuice":[10.8,5.82,4.6,18.6],"Black Widow":[16.93,7.41,8.7,26.1],"Ironman":[17.07,7.57,8.7,27.1],"Captain America":[18.44,8.16,9.4,29.6],"Vision":[15.71,6.73,8,24.4],"He-Man":[18.37,8.73,8.6,31.2],"Kim Possible":[15.75,7.48,7.7,26],"Captain Planet":[16.34,7.35,8.4,25.5],"Donatello":[13.32,6.6,6.3,22.2],"Thor":[17.07,7.56,8.6,26.4],"Hawkeye":[11.12,5.69,5.2,18.9],"The Incredible Hulk":[12.87,6.97,5.4,22.6],"Spiderman":[16.98,7.15,9,26.1],"Dr. Strange":[17.02,7.77,8.3,27.1],"Black Panther":[15.23,6.37,7.6,23.4],"Ant-man":[11.21,5.58,5.2,18.7],"Kung Fu Panda (Po)":[17.26,7.85,8.5,27.2],"Popeye":[13.01,6.46,6.1,22.1],"Inspector Gadget":[9.46,5.82,2.8,17.2],"Mighty Mouse":[13.88,7.06,6.3,23.4],"Leonardo":[13.86,6.58,6.7,23],"Michelangelo":[12.54,6.14,5.7,21.3],"Raphael":[11.42,5.95,5.2,19.7]};
function projOf(name) { const v = PROJ_DATA[name]; return v ? { mean: v[0], sd: v[1], lo: v[2], hi: v[3] } : null; }
// Monte Carlo: sim many full weeks with the league's own engine and event scaling, average what each competitor earns per week played.
function projectionRun(seasons, seed, scale, duration, onProg) {
  const dur = duration || "medium", acc = {};
  for (let si = 0; si < seasons; si++) {
    const settings = { ...defaultSettings(), regWeeks: 20, playoffWeeks: 3, byeEnabled: false, duration: dur, seed: seed + si * 101 };
    const L = { ...newLeague(settings, null), scale: scale || defaultScaleSetting() };
    L.schedule = buildSchedule(L);
    const lookup = scaleLookupFor(L, dur);
    for (let w = 0; w < 20; w++) {
      const wk = L.schedule.weeks[w], fp = {};
      wk.pairs.forEach((_, pi) => wk.events.forEach((_e, ei) => { const { lp } = simFranchiseGame(w, wk, pi, ei, dur, lookup); Object.entries(lp).forEach(([n, v]) => { fp[n] = (fp[n] || 0) + v; }); }));
      Object.entries(fp).forEach(([n, v]) => { (acc[n] = acc[n] || []).push(v); });
    }
    if (onProg) onProg((si + 1) / seasons);
  }
  const out = {};
  Object.entries(acc).forEach(([n, a]) => {
    const s = [...a].sort((x, y) => x - y), m = a.reduce((x, y) => x + y, 0) / a.length;
    const sd = Math.sqrt(a.reduce((x, y) => x + (y - m) * (y - m), 0) / a.length);
    out[n] = [Math.round(m * 100) / 100, Math.round(sd * 100) / 100, Math.round(s[Math.floor(s.length * 0.1)] * 10) / 10, Math.round(s[Math.floor(s.length * 0.9)] * 10) / 10];
  });
  return out;
}
// Specialties: the events whose weighting rewards this competitor most compared with the rest of the pool.
let SPEC_STATS = null;
function specStats() {
  if (SPEC_STATS) return SPEC_STATS;
  SPEC_STATS = EVENTS_DB.map((ev) => { const v = POOL.map((p) => computeBER(p, ev.weights)); const m = v.reduce((a, b) => a + b, 0) / v.length; const sd = Math.sqrt(v.reduce((a, b) => a + (b - m) * (b - m), 0) / v.length) || 1; return { name: ev.name, m, sd }; });
  return SPEC_STATS;
}
const SPEC_CACHE = {};
function specialties(p, n) {
  if (!SPEC_CACHE[p.n]) SPEC_CACHE[p.n] = specStats().map((s) => ({ name: s.name, z: (computeBER(p, EVENT_BY_NAME[s.name].weights) - s.m) / s.sd })).sort((a, b) => b.z - a.z);
  return SPEC_CACHE[p.n].slice(0, n || 3);
}
function weaknesses(p, n) { specialties(p); return SPEC_CACHE[p.n].slice(-(n || 3)).reverse(); }
// Draft value: projected league points per week, minus a penalty for stacking one franchise (shared bye week, shared fate).
const FRANCHISE_CAP = (rounds) => Math.max(3, Math.ceil(rounds / 4));
function draftValue(league, mgr, p) {
  const pr = projOf(p.n); const base = pr ? pr.mean : 8 + p.tt / 20;
  const same = (league.rosters[mgr] || []).filter((n) => POOL_BY_NAME[n].team === p.team).length;
  const pen = same <= 1 ? 0 : same === 2 ? 0.6 : 1.6;
  return base - pen;
}
function autoPickFor(league, mgr, rng) {
  const taken = draftedSet(league), cap = FRANCHISE_CAP(league.settings.rounds);
  const q = ((league.draft.queues || {})[mgr] || []).find((n) => !taken.has(n) && POOL_BY_NAME[n]);
  if (q) return q;
  const mine = league.rosters[mgr] || [];
  let cand = POOL.filter((p) => !taken.has(p.n));
  const capped = cand.filter((p) => mine.filter((n) => POOL_BY_NAME[n].team === p.team).length < cap);
  if (capped.length) cand = capped;
  if (!cand.length) return null;
  const scored = cand.map((p) => ({ n: p.n, v: draftValue(league, mgr, p) })).sort((a, b) => b.v - a.v || a.n.localeCompare(b.n));
  const best = scored[0].v, pool = scored.filter((x) => x.v >= best - 1.0).slice(0, 4);
  const r = (rng || Math.random)();
  const k = pool.length === 1 ? 0 : r < 0.6 ? 0 : r < 0.85 ? 1 : r < 0.95 ? 2 : 3;
  return pool[Math.min(k, pool.length - 1)].n;
}
function autoPickNext(league, rng) {
  const made = league.draft.picks.length; if (made >= draftTotal(league)) return league;
  const nm = autoPickFor(league, pickOwner(league, made), rng);
  return nm ? makePick(league, nm) : league;
}
function autoDraftRest(league, rng, onlyMgrs) {
  let L = league; const total = draftTotal(L);
  for (let guard = 0; L.draft.picks.length < total && guard < total + 5; guard++) {
    const next = pickOwner(L, L.draft.picks.length);
    if (onlyMgrs && !onlyMgrs.includes(next)) break;
    const nL = autoPickNext(L, rng); if (nL === L) break; L = nL;
  }
  return L;
}
function queueOf(league, mgr) { return ((league.draft.queues || {})[mgr] || []); }
function setQueue(league, mgr, list) { return { ...league, draft: { ...league.draft, queues: { ...(league.draft.queues || {}), [mgr]: list } } }; }


// ============================= draft grades, previews, recaps, waivers =============================
const pMean = (n) => { const p = projOf(n); return p ? p.mean : 8 + POOL_BY_NAME[n].tt / 20; };
const pSd = (n) => { const p = projOf(n); return p ? p.sd : 6; };
const normCdf = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)); const d = 0.3989423 * Math.exp((-z * z) / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
const letterFor = (z) => (z >= 1.4 ? "A+" : z >= 1.0 ? "A" : z >= 0.65 ? "A-" : z >= 0.35 ? "B+" : z >= 0.1 ? "B" : z >= -0.15 ? "B-" : z >= -0.4 ? "C+" : z >= -0.65 ? "C" : z >= -0.9 ? "C-" : z >= -1.2 ? "D" : "F");

// ---------- draft grades ----------
let BOARD_CACHE = null;
function projBoard() { if (!BOARD_CACHE) BOARD_CACHE = POOL.map((p) => pMean(p.n)).sort((a, b) => b - a); return BOARD_CACHE; }
function draftGrades(league) {
  const S = league.settings.starters, board = projBoard(), N = league.managers.length;
  const rows = league.managers.map((m) => {
    const picks = league.draft.picks.filter((p) => p.mgr === m.id);
    const roster = picks.map((p) => p.player);
    const vals = picks.map((p) => ({ ...p, proj: pMean(p.player), slot: board[Math.min(p.pick, board.length - 1)], val: pMean(p.player) - board[Math.min(p.pick, board.length - 1)] }));
    const sorted = [...roster].sort((a, b) => pMean(b) - pMean(a));
    const strength = sorted.slice(0, S).reduce((t, n) => t + pMean(n), 0);
    const depth = sorted.slice(S).reduce((t, n) => t + pMean(n), 0);
    const byTeam = {}; roster.forEach((n) => { const t = POOL_BY_NAME[n].team; byTeam[t] = (byTeam[t] || 0) + 1; });
    const stackTeam = Object.entries(byTeam).sort((a, b) => b[1] - a[1])[0] || ["", 0];
    const value = vals.reduce((t, v) => t + v.val, 0);
    const best = [...vals].sort((a, b) => b.val - a.val)[0], worst = [...vals].sort((a, b) => a.val - b.val)[0];
    return { id: m.id, name: m.name, roster, strength, depth, value, stack: stackTeam[1], stackTeam: stackTeam[0], best, worst, picks: vals };
  });
  const z = (key) => { const a = rows.map((r) => r[key]), mu = a.reduce((x, y) => x + y, 0) / a.length, sd = Math.sqrt(a.reduce((x, y) => x + (y - mu) ** 2, 0) / a.length) || 1; return (r) => (r[key] - mu) / sd; };
  const zs = z("strength"), zd = z("depth"), zv = z("value");
  rows.forEach((r) => { r.score = zs(r) * 1.0 + zd(r) * 0.3 + zv(r) * 0.5 - 0.35 * Math.max(0, r.stack - 2); r.grade = null; });
  const sc = rows.map((r) => r.score), mu = sc.reduce((a, b) => a + b, 0) / sc.length, sd = Math.sqrt(sc.reduce((a, b) => a + (b - mu) ** 2, 0) / sc.length) || 1;
  rows.forEach((r) => { r.z = (r.score - mu) / sd; r.grade = letterFor(r.z + 0.45); });
  rows.sort((a, b) => b.score - a.score);
  rows.forEach((r, i) => { r.rank = i + 1; });
  return rows;
}

// ---------- matchup expectations ----------
const FIT_PER_Z = 3.0;
const FIT_CACHE = {};
function eventFit(name, evName) {
  const k = name + "|" + evName; if (FIT_CACHE[k] != null) return FIT_CACHE[k];
  const p = POOL_BY_NAME[name], ss = specStats(), me = ss.find((s) => s.name === evName); if (!p || !me) return 0;
  const z = (s) => (computeBER(p, EVENT_BY_NAME[s.name].weights) - s.m) / s.sd;
  if (FIT_CACHE["m|" + name] == null) FIT_CACHE["m|" + name] = ss.reduce((t, s) => t + z(s), 0) / ss.length;
  return (FIT_CACHE[k] = z(me) - FIT_CACHE["m|" + name]);
}
function playerExpect(league, name, w) {
  const evs = playsInWeek(league, w, name), bye = isBye(league, w, name);
  if (bye || !evs.length) return { n: name, exp: 0, sd: 0, ev: "", fit: 0, bye };
  const fit = evs.reduce((t, e) => t + eventFit(name, e), 0) / evs.length;
  return { n: name, exp: Math.max(0, pMean(name) + FIT_PER_Z * fit), sd: pSd(name) * 0.9, ev: evs.join(" + "), fit, bye: false };
}
function lineupExpect(league, names, w) {
  const rows = names.map((n) => playerExpect(league, n, w));
  return { rows, total: rows.reduce((t, r) => t + r.exp, 0), sd: Math.sqrt(rows.reduce((t, r) => t + r.sd * r.sd, 0)) };
}
function matchupPreview(league, m, w, useActual) {
  const lu = (id) => (useActual && league.results[w] && league.results[w].lineups[id]) || effectiveLineup(league, id, w);
  const A = lineupExpect(league, lu(m.a), w), B = lineupExpect(league, lu(m.b), w);
  const diff = A.total - B.total, sd = Math.sqrt(A.sd * A.sd + B.sd * B.sd) || 1;
  const pa = normCdf(diff / sd);
  const pick = (X, f) => [...X.rows].sort(f)[0];
  const edges = [];
  const sA = pick(A, (x, y) => y.exp - x.exp), sB = pick(B, (x, y) => y.exp - x.exp);
  if (sA) edges.push(`${league.managers[m.a].name}'s top projection is ${sA.n} (${sA.exp.toFixed(1)}${sA.ev ? ", " + sA.ev : ""}).`);
  if (sB) edges.push(`${league.managers[m.b].name}'s top projection is ${sB.n} (${sB.exp.toFixed(1)}${sB.ev ? ", " + sB.ev : ""}).`);
  const hot = [...A.rows.map((r) => ({ ...r, side: m.a })), ...B.rows.map((r) => ({ ...r, side: m.b }))].filter((r) => !r.bye).sort((x, y) => y.fit - x.fit)[0];
  if (hot && hot.fit > 0.5) edges.push(`Best event fit: ${hot.n} in ${hot.ev} (+${(hot.fit * FIT_PER_Z).toFixed(1)} over their usual).`);
  const byes = [...A.rows.map((r) => ({ ...r, side: m.a })), ...B.rows.map((r) => ({ ...r, side: m.b }))].filter((r) => r.bye);
  byes.forEach((r) => edges.push(`${r.n} (${league.managers[r.side].name}) is on a bye and scores nothing.`));
  return { A, B, pa, diff, edges, favorite: pa >= 0.5 ? m.a : m.b, favP: Math.max(pa, 1 - pa) };
}

// ---------- weekly recap ----------
function weekRecap(league, w) {
  const res = league.results[w]; if (!res) return null;
  const nm = (id) => league.managers[id].name, owned = ownedMap(league);
  const lp = (n) => (res.playerFp[n] != null ? res.playerFp[n] : 0);
  const out = { week: w + 1, headline: "", sections: [] };
  const ms = res.matchups.filter((m) => m.aPts != null);
  const prevL = { ...league, results: league.results.slice(0, w) }, nextL = { ...league, results: league.results.slice(0, w + 1) };
  const withP = ms.map((m) => { const pv = matchupPreview(league, m, w, true); const winner = m.aPts >= m.bPts ? m.a : m.b; return { m, pv, winner, loser: winner === m.a ? m.b : m.a, margin: Math.abs(m.aPts - m.bPts), winP: winner === m.a ? pv.pa : 1 - pv.pa }; });
  const games = [];
  const blow = [...withP].sort((a, b) => b.margin - a.margin)[0], close = [...withP].sort((a, b) => a.margin - b.margin)[0], upset = [...withP].sort((a, b) => a.winP - b.winP)[0];
  const sc = (g) => { const mm = g.m; return `${fp1(Math.max(mm.aPts, mm.bPts))}–${fp1(Math.min(mm.aPts, mm.bPts))}`; };
  if (blow) games.push(`Blowout: ${nm(blow.winner)} beat ${nm(blow.loser)} ${sc(blow)}, a ${fp1(blow.margin)}-point margin.`);
  if (close && close !== blow) games.push(`Nail-biter: ${nm(close.winner)} edged ${nm(close.loser)} ${sc(close)} (${fp1(close.margin)} points).`);
  if (upset && upset.winP < 0.4) games.push(`Upset: ${nm(upset.winner)} beat ${nm(upset.loser)} ${sc(upset)} after a ${Math.round(upset.winP * 100)}% pre-game win chance.`);
  if (games.length) out.sections.push({ h: "Matchups", items: games });
  // players
  const all = Object.entries(res.playerFp).map(([n, v]) => ({ n, v })).sort((a, b) => b.v - a.v);
  const own = (n) => (owned[n] != null ? ` (${nm(owned[n])})` : " (free agent)");
  const pl = [];
  if (all[0]) pl.push(`Player of the week: ${all[0].n}${own(all[0].n)} with ${fp1(all[0].v)} league points.`);
  const starters = []; Object.entries(res.lineups).forEach(([id, names]) => names.forEach((n) => starters.push({ n, id, v: lp(n), d: lp(n) - pMean(n) })));
  const bust = [...starters].sort((a, b) => a.d - b.d)[0], boom = [...starters].sort((a, b) => b.d - a.d)[0];
  if (boom) pl.push(`Biggest overperformer in a starting lineup: ${boom.n} (${nm(boom.id)}), ${fp1(boom.v)} against a ${fp1(pMean(boom.n))} projection.`);
  if (bust) pl.push(`Biggest letdown: ${bust.n} (${nm(bust.id)}), ${fp1(bust.v)} against a ${fp1(pMean(bust.n))} projection.`);
  let left = null; Object.entries(res.lineups).forEach(([id, names]) => { const bench = (league.rosters[id] || []).filter((n) => !names.includes(n) && res.playerFp[n] != null); const minS = Math.min(...names.map(lp)); bench.forEach((n) => { const gain = lp(n) - minS; if (!left || gain > left.gain) left = { id, n, gain }; }); });
  if (left && left.gain > 3) pl.push(`Costly bench decision: ${nm(left.id)} left ${left.n} (${fp1(lp(left.n))}) on the bench.`);
  out.sections.push({ h: "Players", items: pl });
  // managers
  const scores = Object.entries(res.mgrScores).map(([id, v]) => ({ id: +id, v })).sort((a, b) => b.v - a.v);
  const mg = [`High score: ${nm(scores[0].id)} with ${fp1(scores[0].v)}.`, `Low score: ${nm(scores[scores.length - 1].id)} with ${fp1(scores[scores.length - 1].v)}.`];
  out.sections.push({ h: "Managers", items: mg });
  // standings movement
  if (w < league.settings.regWeeks) {
    const before = computeStandings(prevL), after = computeStandings(nextL), rb = {}; before.forEach((r) => (rb[r.id] = r.rank));
    const mv = after.map((r) => ({ id: r.id, d: (w === 0 ? r.rank : rb[r.id]) - r.rank, rank: r.rank, rec: `${r.w}-${r.l}${r.t ? "-" + r.t : ""}` }));
    const up = [...mv].sort((a, b) => b.d - a.d)[0], dn = [...mv].sort((a, b) => a.d - b.d)[0];
    const st = [`${nm(after[0].id)} leads at ${after[0].w}-${after[0].l}${after[0].t ? "-" + after[0].t : ""} (${fp1(after[0].pf)} points for).`];
    if (up && up.d > 0) st.push(`Biggest climb: ${nm(up.id)} up ${up.d} to #${up.rank} (${up.rec}).`);
    if (dn && dn.d < 0) st.push(`Biggest slide: ${nm(dn.id)} down ${-dn.d} to #${dn.rank} (${dn.rec}).`);
    const line = league.settings.playoffTeams; if (after[line - 1]) st.push(`Playoff line: ${nm(after[line - 1].id)} holds the last spot at #${line}${after[line] ? `, ${nm(after[line].id)} is first out` : ""}.`);
    out.sections.push({ h: "Standings", items: st });
  }
  // events
  const byEv = {}; res.games.forEach((g) => { Object.entries(g.summary.boxScore).forEach(([n, b]) => { const v = b.lp != null ? b.lp : b.fp; if (!byEv[g.ev] || v > byEv[g.ev].v) byEv[g.ev] = { n, v, team: g.a }; }); });
  const evi = Object.entries(byEv).sort((a, b) => b[1].v - a[1].v).slice(0, 4).map(([e, x]) => `${e}: ${x.n} led all competitors with ${fp1(x.v)}.`);
  const cats = []; res.games.forEach((g) => Object.entries(g.summary.boxScore).forEach(([n, b]) => { if (b.catastrophe) cats.push(`${n} (${g.ev}): ${b.catastrophe}`); }));
  out.sections.push({ h: "Events", items: [...evi, ...cats.slice(0, 3).map((c) => "Catastrophe — " + c)] });
  const wv = (league.waivers && league.waivers.log || []).filter((x) => x.week === w + 1 && x.ok);
  if (wv.length) out.sections.push({ h: "Waivers", items: wv.map((x) => `${nm(x.mgr)} claimed ${x.add}${x.drop ? ", dropped " + x.drop : ""}.`) });
  out.headline = blow ? `${nm(blow.winner)} ${blow.margin > 60 ? "rolls" : "wins"} while ${all[0] ? all[0].n : "the field"} steals the show` : `Week ${w + 1} recap`;
  out.text = `WEEK ${w + 1} RECAP: ${out.headline}\n\n` + out.sections.map((s) => s.h.toUpperCase() + "\n" + s.items.map((i) => "- " + i).join("\n")).join("\n\n");
  return out;
}

// ---------- waiver wire ----------
function defaultWaivers(league) { return { priority: [...league.draft.order].reverse(), claims: [], log: [], seq: 1 }; }
function submitClaim(league, mgr, add, drop) {
  const W = league.waivers; if (!W) return { league, error: "Waivers are not enabled." };
  if (ownedMap(league)[add] != null) return { league, error: `${add} is already on a roster.` };
  if (!POOL_BY_NAME[add]) return { league, error: "Unknown competitor." };
  if (W.claims.some((c) => c.mgr === mgr && c.add === add)) return { league, error: `You already have a claim on ${add}.` };
  if (drop && !(league.rosters[mgr] || []).includes(drop)) return { league, error: "Drop target is not on your roster." };
  const claims = [...W.claims, { id: W.seq, mgr, add, drop: drop || null }];
  return { league: { ...league, waivers: { ...W, claims, seq: W.seq + 1 } } };
}
function cancelClaim(league, id) { const W = league.waivers; return { ...league, waivers: { ...W, claims: W.claims.filter((c) => c.id !== id) } }; }
function moveClaim(league, id, d) { const W = league.waivers, i = W.claims.findIndex((c) => c.id === id); if (i < 0) return league; const mine = W.claims.filter((c) => c.mgr === W.claims[i].mgr); const j = mine.findIndex((c) => c.id === id) + d; if (j < 0 || j >= mine.length) return league; const swap = mine[j]; const a = W.claims.findIndex((c) => c.id === swap.id); const claims = [...W.claims]; [claims[i], claims[a]] = [claims[a], claims[i]]; return { ...league, waivers: { ...W, claims } }; }
const WAIVER_CAP = 3;
// Runs before each week is simulated. Claims go in waiver-priority order; a manager who wins a claim drops to the back of the line.
function processWaivers(league, week) {
  const W0 = league.waivers; if (!W0 || !W0.claims.length) return league;
  let L = league, priority = [...W0.priority]; const log = [], wins = {}, ptr = {};
  const byMgr = {}; W0.claims.forEach((c) => { (byMgr[c.mgr] = byMgr[c.mgr] || []).push(c); });
  let changed = true, guard = 0;
  while (changed && guard++ < 500) {
    changed = false;
    for (const mgr of [...priority]) {
      const list = byMgr[mgr] || []; ptr[mgr] = ptr[mgr] || 0;
      while (ptr[mgr] < list.length && (wins[mgr] || 0) < WAIVER_CAP) {
        const c = list[ptr[mgr]++]; const owned = ownedMap(L), ros = L.rosters[mgr] || [];
        let why = null;
        if (owned[c.add] != null) why = `${c.add} was already claimed`;
        else if (c.drop && !ros.includes(c.drop)) why = `${c.drop} is no longer on the roster`;
        else if (!c.drop && ros.length >= L.settings.rounds) why = "roster was full and no drop was named";
        if (why) { log.push({ week: week + 1, mgr, add: c.add, drop: c.drop, ok: false, why }); continue; }
        const roster = [...ros.filter((n) => n !== c.drop), c.add];
        const lineups = { ...L.lineups }; Object.keys(lineups).forEach((k) => { if (+k.split("|")[0] === mgr) delete lineups[k]; });
        L = { ...L, rosters: { ...L.rosters, [mgr]: roster }, lineups, transactions: [...L.transactions, { week: week + 1, type: "waiver", mgr, add: c.add, drop: c.drop, t: Date.now() }] };
        log.push({ week: week + 1, mgr, add: c.add, drop: c.drop, ok: true });
        wins[mgr] = (wins[mgr] || 0) + 1; priority = [...priority.filter((x) => x !== mgr), mgr]; changed = true; break;
      }
    }
  }
  // claims not reached (manager hit the weekly cap) are dropped from the queue with a note
  Object.entries(byMgr).forEach(([mgr, list]) => list.slice(ptr[mgr] || 0).forEach((c) => log.push({ week: week + 1, mgr: +mgr, add: c.add, drop: c.drop, ok: false, why: `weekly limit of ${WAIVER_CAP} claims reached` })));
  return { ...L, waivers: { ...W0, priority, claims: [], log: [...W0.log, ...log].slice(-300) } };
}


// ---------- weekly simulation ----------
function slimSummary(summary, lp) {
  const box = {};
  Object.entries(summary.boxScore).forEach(([n, b]) => {
    const o = {};
    Object.entries(b).forEach(([k, v]) => { if (typeof v === "number") { if (v !== 0) o[k] = Math.round(v * 100) / 100; } else if (v != null && v !== false && v !== "") o[k] = v; });
    o.fp = Math.round(b.fp * 100) / 100; if (lp && lp[n] != null) o.lp = Math.round(lp[n] * 100) / 100; box[n] = o;
  });
  return { eventLabel: summary.eventLabel, teamAName: summary.teamAName, teamBName: summary.teamBName, rosters: summary.rosters, gameScore: summary.gameScore, fpScore: summary.fpScore, resultLine: summary.resultLine, winner: summary.winner, columns: summary.columns, teamStats: summary.teamStats, scoringKey: summary.scoringKey, boxScore: box };
}
function simFranchiseGame(w, wk, pairIdx, evIdx, duration, lookup) {
  const [an, bn] = wk.pairs[pairIdx];
  const tA = FRANCHISE_BY_NAME[an], tB = FRANCHISE_BY_NAME[bn];
  const ev = EVENT_BY_NAME[wk.events[evIdx]];
  const pick = (t, nm) => nm.map((n) => t.players.find((p) => p.n === n)).filter(Boolean);
  const pA = pick(tA, wk.assign[an][evIdx]), pB = pick(tB, wk.assign[bn][evIdx]);
  const rolesA = autoAssignFootball(tA.players), rolesB = autoAssignFootball(tB.players);
  const run = runEventSim({ event: simEventObj(ev), teamA: tA, teamB: tB, pickedA: pA, pickedB: pB, rolesA, rolesB, kickerA: rolesA.QB.n, kickerB: rolesB.QB.n, duration });
  const sc = lookup ? lookup(ev.name) : null, lp = {};
  Object.entries(run.summary.boxScore).forEach(([n, b]) => { lp[n] = sc ? applyScale(b.fp, sc) : b.fp; });
  return { run, lp, game: { id: `${w}-${pairIdx}-${evIdx}`, ev: ev.name, a: an, b: bn, sa: run.summary.fpScore.A, sb: run.summary.fpScore.B, winner: run.summary.winner, scale: sc ? { k: sc.k, m: sc.m } : null, summary: slimSummary(run.summary, lp) } };
}
function mgrMatchupsForWeek(league, w) {
  const s = league.settings;
  if (w < s.regWeeks) return (league.schedule.reg[w] || []).map(([a, b]) => ({ a, b, kind: "reg" }));
  const po = league.playoff; if (!po) return [];
  const out = [];
  po.rounds.forEach((r, ri) => { if (r.weeks.includes(w)) r.matches.forEach((m, mi) => { if (m.a != null && m.b != null) out.push({ a: m.a, b: m.b, kind: "playoff", round: ri, match: mi }); }); });
  return out;
}
function simWeekCore(league, w, hooks) {
  const wk = league.schedule.weeks[w], dur = league.settings.duration;
  const games = [], playerFp = {}, logs = {}, lookup = scaleLookupFor(league, dur);
  wk.pairs.forEach((_, pi) => wk.events.forEach((_e, ei) => {
    const { run, game, lp } = simFranchiseGame(w, wk, pi, ei, dur, lookup);
    games.push(game); logs[game.id] = { orderedLog: run.orderedLog, eventDesc: run.eventDesc, summary: run.summary };
    Object.entries(run.summary.boxScore).forEach(([n]) => { playerFp[n] = Math.round(((playerFp[n] || 0) + lp[n]) * 100) / 100; });
  }));
  const lineups = {}, mgrScores = {}, mgrPlayer = {};
  league.managers.forEach((m) => {
    const L = effectiveLineup(league, m.id, w); lineups[m.id] = L;
    const per = {}; let tot = 0; L.forEach((n) => { const v = playerFp[n] || 0; per[n] = v; tot += v; });
    mgrScores[m.id] = Math.round(tot * 100) / 100; mgrPlayer[m.id] = per;
  });
  const matchups = mgrMatchupsForWeek(league, w).map((m) => ({ ...m, aPts: mgrScores[m.a], bPts: mgrScores[m.b] }));
  return { weekResult: { week: w, games, playerFp, lineups, mgrScores, mgrPlayer, matchups }, logs };
}

// ---------- standings & playoffs ----------
function computeStandings(league) {
  const rec = {}; league.managers.forEach((m) => (rec[m.id] = { id: m.id, w: 0, l: 0, t: 0, pf: 0, pa: 0, gp: 0, streak: [] }));
  league.results.forEach((r) => r.matchups.forEach((m) => {
    if (m.kind !== "reg") return;
    const A = rec[m.a], B = rec[m.b]; A.pf += m.aPts; A.pa += m.bPts; B.pf += m.bPts; B.pa += m.aPts; A.gp++; B.gp++;
    if (m.aPts > m.bPts) { A.w++; B.l++; A.streak.push("W"); B.streak.push("L"); } else if (m.aPts < m.bPts) { B.w++; A.l++; B.streak.push("W"); A.streak.push("L"); } else { A.t++; B.t++; A.streak.push("T"); B.streak.push("T"); }
  }));
  const rows = Object.values(rec).map((r) => ({ ...r, pct: r.gp ? (r.w + r.t / 2) / r.gp : 0 }));
  rows.sort((a, b) => b.pct - a.pct || b.pf - a.pf || a.id - b.id);
  return rows.map((r, i) => ({ ...r, rank: i + 1 }));
}
function seedOrder(size) { let o = [1]; while (o.length < size) { const n = o.length * 2; o = o.flatMap((s) => [s, n + 1 - s]); } return o; }
function buildPlayoffs(league) {
  const s = league.settings, st = computeStandings(league), P = s.playoffTeams, B = nextPow2(P), R = Math.log2(B);
  const seeds = st.slice(0, P).map((r) => r.id);
  const weeksPer = Array(R).fill(1); let extra = s.playoffWeeks - R;
  for (let r = R - 1; extra > 0; r = r === 0 ? R - 1 : r - 1, extra--) weeksPer[r]++;
  let w = s.regWeeks; const rounds = [];
  for (let r = 0; r < R; r++) { const weeks = []; for (let k = 0; k < weeksPer[r]; k++) weeks.push(w++); rounds.push({ weeks, matches: [] }); }
  const order = seedOrder(B);
  for (let i = 0; i < B; i += 2) {
    const sa = order[i], sb = order[i + 1];
    const a = sa <= P ? seeds[sa - 1] : null, b = sb <= P ? seeds[sb - 1] : null;
    rounds[0].matches.push({ a, b, sa, sb, winner: a != null && b == null ? a : b != null && a == null ? b : null });
  }
  for (let r = 1; r < R; r++) for (let i = 0; i < B / 2 ** (r + 1); i++) rounds[r].matches.push({ a: null, b: null, winner: null });
  const po = { seeds, rounds, size: B };
  return advancePlayoffs({ ...league, playoff: po });
}
function roundPoints(league, round, mgr) { return round.weeks.reduce((t, w) => t + ((league.results[w] && league.results[w].mgrScores[mgr]) || 0), 0); }
function advancePlayoffs(league) {
  const po = JSON.parse(JSON.stringify(league.playoff)), seedOf = (id) => po.seeds.indexOf(id) + 1;
  let champion = league.champion;
  po.rounds.forEach((rd, ri) => {
    const done = rd.weeks.every((w) => league.results[w]);
    rd.matches.forEach((m, mi) => {
      if (ri > 0) { const pa = po.rounds[ri - 1].matches[mi * 2], pb = po.rounds[ri - 1].matches[mi * 2 + 1]; m.a = pa.winner; m.b = pb.winner; if (m.a != null && m.b != null && seedOf(m.b) < seedOf(m.a)) { const t = m.a; m.a = m.b; m.b = t; } }
      if (m.a != null && m.b != null && done) {
        m.aPts = roundPoints(league, rd, m.a); m.bPts = roundPoints(league, rd, m.b);
        m.winner = m.aPts > m.bPts ? m.a : m.bPts > m.aPts ? m.b : seedOf(m.a) < seedOf(m.b) ? m.a : m.b;
      }
    });
  });
  const fin = po.rounds[po.rounds.length - 1].matches[0];
  champion = fin.winner != null && po.rounds[po.rounds.length - 1].weeks.every((w) => league.results[w]) ? fin.winner : null;
  return { ...league, playoff: po, champion, phase: champion != null ? "complete" : league.phase };
}
function seasonWeeks(league) { return league.settings.regWeeks + league.settings.playoffWeeks; }
function playoffActive(league, w) { return w >= league.settings.regWeeks; }
function simNextWeek(league) {
  const w = league.results.length;
  if (w >= seasonWeeks(league) || league.phase === "complete") return { league, logs: {} };
  let L = league;
  if (L.waivers) L = processWaivers(L, w);
  if (w === L.settings.regWeeks && !L.playoff) L = buildPlayoffs(L);
  const { weekResult, logs } = simWeekCore(L, w);
  L = { ...L, results: [...L.results, weekResult] };
  if (L.playoff) L = advancePlayoffs(L);
  else if (w === L.settings.regWeeks - 1) L = buildPlayoffs(L);
  return { league: L, logs };
}
// players who are mid-playoff-eliminated still sim; managers not in the bracket simply have no matchup.

// ---------- transactions ----------
function tradeCheck(league, a, b, giveA, giveB) {
  const w = league.results.length + 1;
  if (league.phase !== "season") return "Trades open once the season begins.";
  if (w > league.settings.tradeDeadlineWeek) return `The trade deadline (week ${league.settings.tradeDeadlineWeek}) has passed.`;
  if (a === b) return "Pick two different managers.";
  if (!giveA.length || giveA.length !== giveB.length) return "Trades must be the same number of competitors each way.";
  if (!giveA.every((n) => league.rosters[a].includes(n)) || !giveB.every((n) => league.rosters[b].includes(n))) return "A player in this trade is not on that roster.";
  return null;
}
function doTrade(league, a, b, giveA, giveB) {
  const err = tradeCheck(league, a, b, giveA, giveB); if (err) return { league, error: err };
  const rosters = { ...league.rosters, [a]: [...league.rosters[a].filter((n) => !giveA.includes(n)), ...giveB], [b]: [...league.rosters[b].filter((n) => !giveB.includes(n)), ...giveA] };
  const lineups = { ...league.lineups }; Object.keys(lineups).forEach((k) => { if (+k.split("|")[0] === a || +k.split("|")[0] === b) delete lineups[k]; });
  return { league: { ...league, rosters, lineups, transactions: [...league.transactions, { week: league.results.length + 1, type: "trade", a, b, giveA, giveB, t: Date.now() }] } };
}
function addDrop(league, mgr, add, drop) {
  const owned = ownedMap(league);
  if (owned[add] != null) return { league, error: `${add} is already on a roster.` };
  if (!POOL_BY_NAME[add]) return { league, error: "Unknown competitor." };
  const size = league.rosters[mgr].length, cap = league.settings.rounds;
  if (size >= cap && !drop) return { league, error: "Roster is full, choose someone to drop." };
  if (drop && !league.rosters[mgr].includes(drop)) return { league, error: "Drop target not on roster." };
  const roster = [...league.rosters[mgr].filter((n) => n !== drop), add];
  const lineups = { ...league.lineups }; Object.keys(lineups).forEach((k) => { if (+k.split("|")[0] === mgr) delete lineups[k]; });
  return { league: { ...league, rosters: { ...league.rosters, [mgr]: roster }, lineups, transactions: [...league.transactions, { week: league.results.length + 1, type: "addDrop", mgr, add, drop, t: Date.now() }] } };
}
function seasonStats(league) {
  const tot = {}, gp = {}, last = {};
  league.results.forEach((r, i) => Object.entries(r.playerFp).forEach(([n, v]) => { tot[n] = (tot[n] || 0) + v; gp[n] = (gp[n] || 0) + 1; last[n] = v; }));
  return { tot, gp, last };
}

// ============================= LEAGUE UI =============================
const fp1 = (x) => (Math.round((x || 0) * 10) / 10).toFixed(1);
const shortEv = (s) => s;

function Card({ title, right, children, pad = true, style }) {
  return (
    <div className="rounded-lg mb-4" style={{ background: THEME.panel, border: `1px solid ${THEME.border}`, ...style }}>
      {(title || right) && (
        <div className="flex items-center justify-between px-4 py-2.5" style={{ borderBottom: `1px solid ${THEME.border}` }}>
          <div className="display text-base tracking-wide">{title}</div>
          <div>{right}</div>
        </div>
      )}
      <div className={pad ? "p-4" : ""}>{children}</div>
    </div>
  );
}
function Btn({ onClick, children, kind = "ghost", disabled, small, title, style }) {
  const base = kind === "gold" ? { background: THEME.gold, color: "#1A1200", border: `1px solid ${THEME.gold}` }
    : kind === "teal" ? { background: THEME.teal, color: "#06201C", border: `1px solid ${THEME.teal}` }
    : kind === "red" ? { background: "transparent", color: THEME.red, border: `1px solid ${THEME.red}66` }
    : { background: "transparent", color: THEME.text, border: `1px solid ${THEME.borderLight}` };
  return (
    <button onClick={onClick} disabled={disabled} title={title} className={`rounded font-bold uppercase tracking-wide inline-flex items-center gap-1.5 ${small ? "px-2.5 py-1 text-[11px]" : "px-4 py-2 text-xs"}`}
      style={{ ...base, opacity: disabled ? 0.4 : 1, cursor: disabled ? "not-allowed" : "pointer", ...style }}>{children}</button>
  );
}
function Dot({ color, size = 10 }) { return <span className="inline-block rounded-full" style={{ width: size, height: size, background: color, flexShrink: 0 }} />; }
function MgrTag({ league, id, bold }) {
  const m = league.managers[id]; if (!m) return null;
  return <span className="inline-flex items-center gap-1.5"><Dot color={m.color} /><span className={bold ? "font-bold" : ""}>{m.name}</span></span>;
}
function Select({ value, onChange, children, style }) {
  return <select value={value} onChange={(e) => onChange(e.target.value)} className="rounded px-2 py-1.5 text-sm" style={{ background: THEME.panel2, color: THEME.text, border: `1px solid ${THEME.border}`, ...style }}>{children}</select>;
}
function MgrSelect({ league, value, onChange, style }) {
  return <Select value={value} onChange={(v) => onChange(+v)} style={style}>{league.managers.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</Select>;
}
function Modal({ title, onClose, children, wide }) {
  useEffect(() => { const h = (e) => { if (e.key === "Escape") onClose(); }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4" style={{ background: "rgba(5,7,10,0.78)" }} onClick={onClose}>
      <div className="w-full rounded-lg my-6" style={{ maxWidth: wide ? 1100 : 720, background: THEME.bg, border: `1px solid ${THEME.borderLight}` }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-4 py-3 sticky top-0 rounded-t-lg z-10" style={{ background: THEME.panel, borderBottom: `1px solid ${THEME.border}` }}>
          <div className="display text-lg">{title}</div>
          <button onClick={onClose} className="p-1" style={{ color: THEME.textMuted }}><X size={18} /></button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
function Th({ children, onClick, active, right }) {
  return <th onClick={onClick} className={`px-2 py-2 text-[11px] uppercase tracking-wider font-semibold ${right ? "text-right" : "text-left"}`} style={{ color: active ? THEME.gold : THEME.textMuted, cursor: onClick ? "pointer" : "default", whiteSpace: "nowrap" }}>{children}</th>;
}
function Stepper({ label, hint, value, onChange, min, max, step = 1 }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5" style={{ borderBottom: `1px solid ${THEME.border}` }}>
      <div><div className="text-sm font-semibold">{label}</div>{hint && <div className="text-xs" style={{ color: THEME.textMuted }}>{hint}</div>}</div>
      <div className="flex items-center gap-2 mono">
        <button className="w-8 h-8 rounded" style={{ border: `1px solid ${THEME.borderLight}` }} onClick={() => onChange(Math.max(min, value - step))}>−</button>
        <div className="w-10 text-center text-lg font-bold">{value}</div>
        <button className="w-8 h-8 rounded" style={{ border: `1px solid ${THEME.borderLight}` }} onClick={() => onChange(Math.min(max, value + step))}>+</button>
      </div>
    </div>
  );
}

// In-app confirm (window.confirm / alert are blocked inside sandboxed iframes, so never rely on them)
let ASK = null;
function askConfirm(message, onYes, yesLabel) { if (ASK) ASK({ message, onYes, yesLabel }); else onYes(); }
function ConfirmDialog({ dlg, onClose }) {
  if (!dlg) return null;
  return (
    <Modal title={dlg.title || "Please confirm"} onClose={onClose}>
      <div className="text-sm mb-5" style={{ lineHeight: 1.5 }}>{dlg.message}</div>
      <div className="flex justify-end gap-2">{dlg.onYes ? <><Btn onClick={onClose}>Cancel</Btn><Btn kind="gold" onClick={() => { const f = dlg.onYes; onClose(); f(); }}>{dlg.yesLabel || "Confirm"}</Btn></> : <Btn kind="gold" onClick={onClose}>OK</Btn>}</div>
    </Modal>
  );
}

// ---------- persistence ----------
function saveLeague(league) {
  try {
    let json = JSON.stringify(league);
    if (json.length > 4400000) {
      const slim = { ...league, results: league.results.map((r, i) => (i >= league.results.length - 3 ? r : { ...r, games: r.games.map((g) => ({ ...g, summary: { ...g.summary, boxScore: Object.fromEntries(Object.entries(g.summary.boxScore).map(([n, b]) => [n, { fp: b.fp, lp: b.lp }])) } })) })) };
      json = JSON.stringify(slim);
    }
    localStorage.setItem(LEAGUE_KEY, json); return true;
  } catch (e) { return false; }
}
function loadLeague() { try { const s = localStorage.getItem(LEAGUE_KEY); if (!s) return null; const L = JSON.parse(s); return L && L.version === 1 ? L : null; } catch (e) { return null; } }
function downloadLeague(league) {
  try {
    const blob = new Blob([JSON.stringify(league)], { type: "application/json" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = `${(league.settings.leagueName || "fffs-league").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.json`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); return true;
  } catch (e) { return false; }
}
function readLeagueFile(file, cb) {
  const fr = new FileReader();
  fr.onload = () => { try { const L = JSON.parse(String(fr.result)); if (!L || L.version !== 1 || !L.settings || !L.managers) throw new Error("not a league file"); cb(null, L); } catch (e) { cb(e); } };
  fr.onerror = () => cb(new Error("could not read file"));
  fr.readAsText(file);
}

// ============================= SETUP =============================
function SetupScreen({ onCreate, onImport }) {
  const [s, setS] = useState(defaultSettings());
  const [names, setNames] = useState({});
  const [showNames, setShowNames] = useState(false);
  const [err, setErr] = useState("");
  const set = (k, v) => setS((p) => {
    const n = { ...p, [k]: v };
    if (k === "numManagers") { n.rounds = Math.min(n.rounds, maxRounds(v)); n.playoffTeams = Math.min(n.playoffTeams, v); n.starters = Math.min(n.starters, n.rounds); }
    if (k === "rounds") n.starters = Math.min(n.starters, v);
    if (k === "playoffTeams") n.playoffWeeks = Math.max(n.playoffWeeks, roundsFor(v));
    if (k === "regWeeks") { n.tradeDeadlineWeek = Math.min(n.tradeDeadlineWeek, v + n.playoffWeeks); n.byeEnd = Math.min(n.byeEnd, v); n.byeStart = Math.min(n.byeStart, n.byeEnd); }
    if (k === "byeStart") n.byeEnd = Math.max(n.byeEnd, v);
    if (k === "byeEnd") n.byeStart = Math.min(n.byeStart, v);
    return n;
  });
  const { errors, warnings } = validateSettings(s);
  const fileRef = useRef(null);
  return (
    <div className="max-w-[860px] mx-auto">
      <div className="text-center mb-6">
        <div className="display text-4xl" style={{ color: THEME.gold }}>LEAGUE SETTINGS</div>
        <div className="text-sm mt-1" style={{ color: THEME.textMuted }}>Managers draft competitors from the 32 franchises. Franchises play weekly events; competitors' fantasy points score your head-to-head matchup.</div>
      </div>
      <Card title="League">
        <label className="text-xs uppercase tracking-wider" style={{ color: THEME.textMuted }}>League name</label>
        <input value={s.leagueName} onChange={(e) => set("leagueName", e.target.value)} className="w-full mt-1 rounded px-3 py-2 text-base" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}`, color: THEME.text }} />
        <div className="mt-3">
          <Stepper label="How many teams / managers?" hint="Even numbers, 8 to 32" value={s.numManagers} onChange={(v) => set("numManagers", v)} min={8} max={32} step={2} />
          <Stepper label="How many competitors per team? (draft rounds)" hint={`Usually 11 to 15. Pool is ${POOL_SIZE} competitors, so ${s.numManagers} managers can draft at most ${maxRounds(s.numManagers)} each`} value={s.rounds} onChange={(v) => set("rounds", v)} min={1} max={maxRounds(s.numManagers)} />
          <Stepper label="How many starters count each week?" hint="Active lineup size; the rest of the roster is bench" value={s.starters} onChange={(v) => set("starters", v)} min={1} max={s.rounds} />
          <Stepper label="How many regular season weeks?" value={s.regWeeks} onChange={(v) => set("regWeeks", v)} min={1} max={30} />
          <div className="flex items-center justify-between py-2.5" style={{ borderBottom: `1px solid ${THEME.border}` }}>
            <div><div className="text-sm font-semibold">Season 1 event schedule</div><div className="text-xs" style={{ color: THEME.textMuted }}>{s.schedulePreset !== "season1" ? "Off: events are picked at random each week" : usesSeason1(s) ? "The official 20 week schedule with themed weeks" : `Needs ${SEASON1_WEEKS.length} total weeks, such as 17 regular and 3 playoff. Events are random until then`}</div></div>
            <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={s.schedulePreset === "season1"} onChange={(e) => set("schedulePreset", e.target.checked ? "season1" : "random")} />{s.schedulePreset === "season1" ? "On" : "Off"}</label>
          </div>
          <Stepper label="How many playoff teams make the postseason?" value={s.playoffTeams} onChange={(v) => set("playoffTeams", v)} min={2} max={s.numManagers} />
          <Stepper label="How many weeks for playoffs?" hint={`At least ${roundsFor(s.playoffTeams)} (one per round); extra weeks make the later rounds two-week totals`} value={s.playoffWeeks} onChange={(v) => set("playoffWeeks", v)} min={roundsFor(s.playoffTeams)} max={8} />
          <Stepper label="Trade deadline (week number)" hint="Trades close after this week is played" value={s.tradeDeadlineWeek} onChange={(v) => set("tradeDeadlineWeek", v)} min={1} max={s.regWeeks + s.playoffWeeks} />
          <div className="flex items-center justify-between py-2.5" style={{ borderBottom: `1px solid ${THEME.border}` }}>
            <div><div className="text-sm font-semibold">Franchise bye weeks</div><div className="text-xs" style={{ color: THEME.textMuted }}>Each of the 32 franchises rests one week mid-season; its competitors score nothing that week</div></div>
            <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={!!s.byeEnabled} onChange={(e) => set("byeEnabled", e.target.checked)} />{s.byeEnabled ? "On" : "Off"}</label>
          </div>
          {s.byeEnabled && <>
            <Stepper label="First bye week" value={s.byeStart} onChange={(v) => set("byeStart", v)} min={1} max={s.regWeeks} />
            <Stepper label="Last bye week" hint={(() => { const n = s.byeEnd - s.byeStart + 1; return [2, 4, 8, 16].includes(n) ? `${n} weeks, ${32 / n} franchises on bye each week` : `${n} week${n === 1 ? "" : "s"}: use 2, 4, 8 or 16 weeks`; })()} value={s.byeEnd} onChange={(v) => set("byeEnd", v)} min={s.byeStart} max={s.regWeeks} />
          </>}
          <div className="flex items-center justify-between py-2.5">
            <div><div className="text-sm font-semibold">Simulation length for weekly events</div><div className="text-xs" style={{ color: THEME.textMuted }}>Same short / medium / long setting as the Event Simulator</div></div>
            <Select value={s.duration} onChange={(v) => set("duration", v)}>{DURATIONS.map((d) => <option key={d.key} value={d.key}>{d.label}</option>)}</Select>
          </div>
        </div>
      </Card>
      <Card title="Manager names" right={<Btn small onClick={() => setShowNames(!showNames)}>{showNames ? "Hide" : "Edit names"}</Btn>}>
        {showNames ? (
          <div className="grid grid-cols-2 gap-2">
            {Array.from({ length: s.numManagers }, (_, i) => (
              <div key={i} className="flex items-center gap-2"><Dot color={mgrColor(i)} /><input placeholder={`Manager ${i + 1}`} value={names[i] || ""} onChange={(e) => setNames({ ...names, [i]: e.target.value })} className="flex-1 rounded px-2 py-1.5 text-sm" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}`, color: THEME.text }} /></div>
            ))}
          </div>
        ) : <div className="text-sm" style={{ color: THEME.textMuted }}>Defaults to Manager 1 through Manager {s.numManagers}. You can rename anyone later from the League tab.</div>}
      </Card>
      {errors.map((e, i) => <div key={i} className="text-sm mb-2 px-3 py-2 rounded" style={{ background: THEME.red + "22", color: THEME.red }}>{e}</div>)}
      {warnings.map((e, i) => <div key={i} className="text-sm mb-2 px-3 py-2 rounded" style={{ background: THEME.gold + "18", color: THEME.gold }}>{e}</div>)}
      {err && <div className="text-sm mb-2" style={{ color: THEME.red }}>{err}</div>}
      <div className="flex items-center justify-between mt-4">
        <div>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files && e.target.files[0]; if (f) readLeagueFile(f, (er, L) => (er ? setErr("That file is not a league save: " + er.message) : onImport(L))); e.target.value = ""; }} />
          <Btn onClick={() => fileRef.current && fileRef.current.click()}><Upload size={14} /> Load league file</Btn>
        </div>
        <Btn kind="gold" disabled={errors.length > 0} onClick={() => onCreate(s, names)}>Create league and open draft <ChevronRight size={14} /></Btn>
      </div>
    </div>
  );
}

// ============================= DRAFT =============================
const STAT_KEYS = [["st", "STR"], ["co", "CON"], ["dx", "DEX"], ["wi", "WIS"], ["it", "INT"], ["ch", "CHA"], ["lk", "LCK"]];
function DraftRoom({ league, setLeague, onStartSeason }) {
  const [search, setSearch] = useState("");
  const [fran, setFran] = useState("all");
  const [sortKey, setSortKey] = useState("proj");
  const [viewMgr, setViewMgr] = useState(null);
  const total = draftTotal(league), made = league.draft.picks.length, done = made >= total;
  const clock = done ? null : pickOwner(league, made);
  const taken = useMemo(() => draftedSet(league), [league.draft.picks.length]);
  const auto = league.draft.auto || {}, timer = league.draft.timer || 0;
  const ref = useRef(league); ref.current = league;
  const [left, setLeft] = useState(timer);
  const cap = FRANCHISE_CAP(league.settings.rounds);
  const patchDraft = (o) => setLeague({ ...league, draft: { ...league.draft, ...o } });
  const pickNow = () => { const L = ref.current; if (L.draft.picks.length < draftTotal(L)) setLeague(autoPickNext(L)); };
  // autopilot managers pick for themselves shortly after they come on the clock
  useEffect(() => {
    if (done || !auto[clock]) return undefined;
    const t = setTimeout(pickNow, 350);
    return () => clearTimeout(t);
  }, [made, clock, auto[clock], done]);
  // pick clock
  useEffect(() => { setLeft(timer); }, [made, timer]);
  useEffect(() => {
    if (done || !timer || auto[clock]) return undefined;
    const t = setInterval(() => setLeft((s) => { if (s <= 1) { setTimeout(pickNow, 0); return timer; } return s - 1; }), 1000);
    return () => clearInterval(t);
  }, [made, timer, done, auto[clock]]);
  const projOrd = (p) => { const x = projOf(p.n); return x ? x.mean : 0; };
  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    return POOL.filter((p) => !taken.has(p.n) && (fran === "all" || p.team === fran) && (!q || p.n.toLowerCase().includes(q))).sort((a, b) => (sortKey === "n" ? a.n.localeCompare(b.n) : sortKey === "proj" ? projOrd(b) - projOrd(a) : b[sortKey] - a[sortKey] || b.tt - a.tt)).slice(0, 120);
  }, [search, fran, sortKey, taken]);
  const shownMgr = viewMgr != null ? viewMgr : clock != null ? clock : 0;
  const lastPicks = league.draft.picks.slice(-8).reverse();
  const draft = (n) => setLeague(makePick(league, n));
  const queue = queueOf(league, shownMgr).filter((n) => !taken.has(n));
  const inQ = (n) => queue.includes(n);
  const toggleQ = (n) => setLeague(setQueue(league, shownMgr, inQ(n) ? queue.filter((x) => x !== n) : [...queue, n]));
  const moveQ = (n, d) => { const i = queue.indexOf(n), j = i + d; if (j < 0 || j >= queue.length) return; const q = [...queue]; [q[i], q[j]] = [q[j], q[i]]; setLeague(setQueue(league, shownMgr, q)); };
  const mine = league.rosters[shownMgr] || [];
  const stack = (p) => mine.filter((n) => POOL_BY_NAME[n].team === p.team).length;
  const nextPick = () => { const nm = autoPickFor(league, clock); if (nm) draft(nm); };
  const anyAuto = Object.values(auto).some(Boolean);
  return (
    <div>
      <div className="rounded-lg px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-3" style={{ background: THEME.panel, border: `1px solid ${done ? THEME.teal : league.managers[clock].color}` }}>
        {done ? (
          <div className="display text-2xl" style={{ color: THEME.teal }}>DRAFT COMPLETE</div>
        ) : (
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em]" style={{ color: THEME.textMuted }}>On the clock · Round {Math.floor(made / league.managers.length) + 1} · Pick {made + 1} of {total}{timer && !auto[clock] ? <span className="mono ml-2" style={{ color: left <= 10 ? THEME.red : THEME.gold }}>{left}s</span> : null}{auto[clock] ? <span className="ml-2" style={{ color: THEME.teal }}>AUTOPILOT</span> : null}</div>
            <div className="display text-3xl flex items-center gap-2"><Dot color={league.managers[clock].color} size={14} />{league.managers[clock].name.toUpperCase()}</div>
          </div>
        )}
        <div className="flex flex-wrap gap-2 items-center">
          {!done && <Btn kind="gold" onClick={nextPick}><Zap size={14} /> Auto-pick</Btn>}
          {!done && <Btn onClick={() => askConfirm("Auto-draft every remaining pick for every manager?", () => setLeague(autoDraftRest(league)), "Auto-draft")}><FastForward size={14} /> Auto-draft rest</Btn>}
          <Btn disabled={!made} onClick={() => setLeague(undoPick(league))}><Undo2 size={14} /> Undo</Btn>
          {!done && <Select value={String(timer)} onChange={(v) => patchDraft({ timer: +v })}><option value="0">No pick clock</option><option value="30">30s clock</option><option value="60">60s clock</option><option value="90">90s clock</option><option value="120">120s clock</option></Select>}
          {done && <Btn kind="teal" onClick={onStartSeason}>Start season <ChevronRight size={14} /></Btn>}
        </div>
      </div>
      {!done && (
        <div className="flex flex-wrap items-center gap-1.5 mb-4 text-xs">
          <span className="uppercase tracking-[0.15em] mr-1" style={{ color: THEME.textMuted }}>Autopilot</span>
          {league.managers.map((m) => (
            <button key={m.id} onClick={() => patchDraft({ auto: { ...auto, [m.id]: !auto[m.id] } })} className="rounded px-2 py-1" style={{ border: `1px solid ${auto[m.id] ? m.color : THEME.border}`, background: auto[m.id] ? m.color + "33" : "transparent", color: auto[m.id] ? THEME.text : THEME.textMuted }}>{m.name}{auto[m.id] ? " ✓" : ""}</button>
          ))}
          <button onClick={() => patchDraft({ auto: Object.fromEntries(league.managers.map((m) => [m.id, m.id !== shownMgr])) })} className="rounded px-2 py-1" style={{ border: `1px solid ${THEME.border}`, color: THEME.textMuted }}>All except {league.managers[shownMgr].name}</button>
          {anyAuto && <button onClick={() => patchDraft({ auto: {} })} className="rounded px-2 py-1" style={{ border: `1px solid ${THEME.border}`, color: THEME.textMuted }}>Clear</button>}
        </div>
      )}
      <div className="grid gap-4" style={{ gridTemplateColumns: "minmax(0,1.7fr) minmax(0,1fr)" }}>
        <Card title={`Available competitors (${POOL_SIZE - taken.size})`} pad={false}>
          <div className="flex flex-wrap gap-2 p-3" style={{ borderBottom: `1px solid ${THEME.border}` }}>
            <div className="relative flex-1" style={{ minWidth: 160 }}>
              <Search size={14} className="absolute left-2.5 top-2.5" color={THEME.textFaint} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search competitors" className="w-full rounded pl-8 pr-2 py-1.5 text-sm" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}`, color: THEME.text }} />
            </div>
            <Select value={fran} onChange={setFran}><option value="all">All franchises</option>{TEAMS.map((t) => <option key={t.name} value={t.name}>{t.name}</option>)}</Select>
            <Select value={sortKey} onChange={setSortKey}><option value="proj">Sort: Projection</option><option value="tt">Sort: Total</option>{STAT_KEYS.map(([k, l]) => <option key={k} value={k}>Sort: {l}</option>)}<option value="n">Sort: Name</option></Select>
          </div>
          <div className="px-3 py-1.5 text-[11px]" style={{ color: THEME.textMuted, borderBottom: `1px solid ${THEME.border}` }}>Proj = projected league points per week (simulated over {Object.keys(PROJ_DATA).length ? "2,000 weeks" : "—"}); range is a typical bad-to-good week. Stacking more than {cap} from one franchise is blocked for autopilot, and 3+ is penalised.</div>
          <div style={{ maxHeight: 520, overflowY: "auto" }}>
            <table className="w-full text-sm">
              <thead style={{ position: "sticky", top: 0, background: THEME.panel2 }}><tr><Th /><Th>Competitor</Th><Th>Franchise</Th><Th right>Proj</Th><Th right>Range</Th><Th>Best at</Th><Th right>Total</Th><Th /></tr></thead>
              <tbody>
                {list.map((p) => { const pr = projOf(p.n), sp = specialties(p, 2), st = stack(p); return (
                  <tr key={p.n} style={{ borderTop: `1px solid ${THEME.border}` }}>
                    <td className="pl-2 py-1.5"><button title={inQ(p.n) ? "Remove from queue" : "Add to queue"} onClick={() => toggleQ(p.n)} style={{ color: inQ(p.n) ? THEME.gold : THEME.textFaint }}><Star size={14} fill={inQ(p.n) ? THEME.gold : "none"} /></button></td>
                    <td className="px-2 py-1.5 font-semibold">{p.n}{p.star && <span style={{ color: THEME.gold }}> ★</span>}</td>
                    <td className="px-2 py-1.5 text-xs" style={{ color: THEME.textMuted }}>{p.team}{st >= 2 ? <span style={{ color: st >= cap ? THEME.red : THEME.gold }}> · {st} owned</span> : null}</td>
                    <td className="px-2 py-1.5 text-right mono font-bold" style={{ color: THEME.gold }}>{pr ? pr.mean.toFixed(1) : "—"}</td>
                    <td className="px-2 py-1.5 text-right mono text-xs" style={{ color: THEME.textMuted }}>{pr ? `${pr.lo.toFixed(0)}–${pr.hi.toFixed(0)}` : ""}</td>
                    <td className="px-2 py-1.5 text-xs" style={{ color: THEME.textMuted }}>{sp.map((x) => x.name).join(", ")}</td>
                    <td className="px-2 py-1.5 text-right mono text-xs" style={{ color: THEME.textMuted }}>{p.tt}</td>
                    <td className="px-2 py-1.5 text-right"><Btn small kind="gold" disabled={done} onClick={() => draft(p.n)}>Draft</Btn></td>
                  </tr>); })}
                {!list.length && <tr><td colSpan={8} className="p-6 text-center" style={{ color: THEME.textMuted }}>No competitors match.</td></tr>}
              </tbody>
            </table>
          </div>
        </Card>
        <div>
          <Card title="Latest picks">
            {lastPicks.length ? lastPicks.map((p) => (
              <div key={p.pick} className="flex items-center justify-between py-1 text-sm"><span><span className="mono text-xs mr-2" style={{ color: THEME.textFaint }}>{p.round}.{String(((p.pick) % league.managers.length) + 1).padStart(2, "0")}</span><b>{p.player}</b></span><MgrTag league={league} id={p.mgr} /></div>
            )) : <div className="text-sm" style={{ color: THEME.textMuted }}>No picks yet.</div>}
          </Card>
          <Card title="Queue" right={<MgrSelect league={league} value={shownMgr} onChange={setViewMgr} />}>
            {queue.map((n, i) => (
              <div key={n} className="flex justify-between items-center text-sm py-1"><span><span className="mono text-xs mr-2" style={{ color: THEME.textFaint }}>{i + 1}</span>{n} <span className="text-xs" style={{ color: THEME.textMuted }}>{projOf(n) ? projOf(n).mean.toFixed(1) : ""}</span></span>
                <span className="flex gap-1"><Btn small onClick={() => moveQ(n, -1)}>↑</Btn><Btn small onClick={() => moveQ(n, 1)}>↓</Btn><Btn small onClick={() => toggleQ(n)}><X size={12} /></Btn></span></div>
            ))}
            {!queue.length && <div className="text-sm" style={{ color: THEME.textMuted }}>Star competitors to queue them. Autopilot and the pick clock take the first queued player still available, then fall back to best projection.</div>}
          </Card>
          <Card title="Roster">
            {mine.map((n, i) => <div key={n} className="flex justify-between text-sm py-1"><span><span className="mono text-xs mr-2" style={{ color: THEME.textFaint }}>{i + 1}</span>{n}</span><span className="text-xs" style={{ color: THEME.textMuted }}>{POOL_BY_NAME[n].team} · {projOf(n) ? projOf(n).mean.toFixed(1) : POOL_BY_NAME[n].tt}</span></div>)}
            {!mine.length && <div className="text-sm" style={{ color: THEME.textMuted }}>Empty.</div>}
          </Card>
        </div>
      </div>
      {done && <DraftGradesView league={league} />}
      <Card title="Draft board (snake)" pad={false}>
        <div style={{ overflowX: "auto" }}>
          <table className="text-[11px]" style={{ borderCollapse: "collapse" }}>
            <thead><tr><th className="px-2 py-1.5" style={{ color: THEME.textFaint }}>Rd</th>{league.draft.order.map((id) => <th key={id} className="px-2 py-1.5 text-left" style={{ minWidth: 110, color: league.managers[id].color, whiteSpace: "nowrap" }}>{league.managers[id].name}</th>)}</tr></thead>
            <tbody>
              {Array.from({ length: league.settings.rounds }, (_, r) => (
                <tr key={r}>
                  <td className="px-2 mono" style={{ color: THEME.textFaint }}>{r + 1}</td>
                  {league.draft.order.map((id, col) => {
                    const idx = r * league.managers.length + (r % 2 === 0 ? col : league.managers.length - 1 - col);
                    const pk = league.draft.picks[idx];
                    return <td key={id} className="px-2 py-1" style={{ border: `1px solid ${THEME.border}`, background: pk ? league.managers[id].color + "22" : idx === made ? THEME.gold + "33" : "transparent", whiteSpace: "nowrap" }}>{pk ? pk.player : idx === made ? "on the clock" : ""}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================= MODALS =============================
function MatchupModal({ league, m, w, onClose }) {
  const res = league.results[w];
  const side = (id, pts) => {
    const L = (res ? res.lineups[id] : effectiveLineup(league, id, w)) || [];
    return (
      <div>
        <div className="flex items-center justify-between mb-2"><div className="display text-lg"><MgrTag league={league} id={id} bold /></div><div className="display text-3xl" style={{ color: THEME.gold }}>{res ? fp1(pts) : "—"}</div></div>
        <table className="w-full text-sm">
          <tbody>
            {L.map((n) => {
              const ev = res ? res.games.filter((g) => g.summary.boxScore[n]).map((g) => g.ev) : playsInWeek(league, w, n);
              const bye = isBye(league, w, n);
              const v = res ? res.mgrPlayer[id][n] : null;
              return (
                <tr key={n} style={{ borderTop: `1px solid ${THEME.border}` }}>
                  <td className="py-1.5 font-semibold"><PName n={n} /><div className="text-[11px]" style={{ color: THEME.textFaint }}>{POOL_BY_NAME[n].team} · {ev.length ? ev.join(", ") : bye ? "on bye" : "not in an event"}</div></td>
                  <td className="py-1.5 text-right mono font-bold" style={{ color: v < 0 ? THEME.red : THEME.text }}>{v == null ? "" : fp1(v)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };
  return (
    <Modal title={`Week ${w + 1} matchup${m.kind === "playoff" ? " · Playoffs" : ""}`} onClose={onClose} wide>
      <div className="grid gap-6" style={{ gridTemplateColumns: "1fr 1fr" }}>{side(m.a, m.aPts)}{side(m.b, m.bPts)}</div>
    </Modal>
  );
}
function GameModal({ league, game, logs, onClose }) {
  const [narr, setNarr] = useState(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState("");
  const tA = FRANCHISE_BY_NAME[game.a], tB = FRANCHISE_BY_NAME[game.b];
  const owned = ownedMap(league);
  const lpOf = (b) => (b.lp != null ? b.lp : b.fp);
  const impact = Object.entries(game.summary.boxScore).filter(([n]) => owned[n] != null).sort((a, b) => lpOf(b[1]) - lpOf(a[1]));
  const gen = async () => {
    if (!logs) return; setBusy(true);
    try {
      const r = await generateNarrative({ eventLabel: game.ev, eventDesc: logs.eventDesc, teamAName: game.a, teamBName: game.b, duration: league.settings.duration, summary: logs.summary, orderedLog: logs.orderedLog, onUpdate: setNarr });
      setNarr(r);
    } catch (e) { setNarr(offlineNarrative({ orderedLog: logs.orderedLog, summary: logs.summary }, e)); }
    setBusy(false);
  };
  const copy = () => {
    const txt = scriptText({ label: game.ev }, tA, tB, narr);
    try { navigator.clipboard.writeText(txt).then(() => setCopied("Copied"), () => setCopied("Copy failed")); } catch (e) { setCopied("Copy failed"); }
  };
  return (
    <Modal title={`${game.ev}: ${game.a} vs ${game.b}`} onClose={onClose} wide>
      <Card title="Fantasy impact (league points)" pad>
        {game.scale && <div className="text-xs mb-3" style={{ color: THEME.textMuted }}>League scoring standardizes every event so a typical competitor averages {SCALE_TARGET} league points. The box score below shows the raw event points; the numbers here are what your lineup earns.</div>}
        {impact.length ? (
          <div className="grid gap-x-6" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {impact.map(([n, b]) => <div key={n} className="flex items-center justify-between text-sm py-1" style={{ borderBottom: `1px solid ${THEME.border}` }}><span><b>{n}</b> <span className="text-xs" style={{ color: THEME.textMuted }}>({league.managers[owned[n]].name})</span></span><span className="mono font-bold" style={{ color: lpOf(b) < 0 ? THEME.red : THEME.text }}>{fp1(lpOf(b))}{b.lp != null && <span className="text-[10px] ml-1" style={{ color: THEME.textFaint }}>raw {fp1(b.fp)}</span>}</span></div>)}
          </div>
        ) : <div className="text-sm" style={{ color: THEME.textMuted }}>No rostered competitors in this event.</div>}
      </Card>
      <BoxScorePanel eventKey={game.ev} summary={game.summary} teamA={tA} teamB={tB} />
      <Card title="Commentary" right={logs ? <div className="flex gap-2">{narr && !busy && <Btn small onClick={copy}>{copied || "Copy script"}</Btn>}<Btn small kind="gold" disabled={busy} onClick={gen}><Mic size={13} /> {busy ? "On air..." : narr ? "Regenerate" : "Generate commentary"}</Btn></div> : null}>
        {!logs && <div className="text-sm" style={{ color: THEME.textMuted }}>The play-by-play log is only kept for the most recent weeks of the current session, so commentary is not available for this game.</div>}
        {logs && !narr && <div className="text-sm" style={{ color: THEME.textMuted }}>Generate the live play-by-play and color commentary for this game. Numbers quoted match the box score above.</div>}
        {narr && (
          <div>
            {narr.status && narr.status.errors && narr.status.errors.length > 0 && <div className="text-xs mb-3 px-3 py-2 rounded" style={{ background: THEME.gold + "18", color: THEME.gold }}>Some of the commentary was filled in from the game log ({narr.status.errors.length} part{narr.status.errors.length > 1 ? "s" : ""} could not be written). {Array.from(new Set(narr.status.errors.map((e) => String(e).replace(/^[^:]*: /, "")))).slice(0, 2).join(" | ")} Press Regenerate to try again.</div>}
            <FactNote narrative={narr} />
            <ReadAloudBar disabled={busy} groups={[{ group: "pbp", lines: narr.playByPlay }, { group: "seg", lines: narr.extendedSegment || [] }]} />
            <ScriptLines lines={narr.playByPlay} group="pbp" />
            {narr.extendedSegment && narr.extendedSegment.length > 0 && <div className="mt-5"><div className="display text-sm mb-2" style={{ color: THEME.gold }}>POST-EVENT DESK</div><ScriptLines lines={narr.extendedSegment} group="seg" /></div>}
          </div>
        )}
      </Card>
    </Modal>
  );
}

// ============================= SCOREBOARD =============================
function Scoreboard({ league, logs, myMgr }) {
  const played = league.results.length, total = seasonWeeks(league);
  const [week, setWeek] = useState(Math.max(0, played - 1));
  useEffect(() => { setWeek(Math.max(0, played - 1)); }, [played]);
  const [mModal, setMModal] = useState(null);
  const [gModal, setGModal] = useState(null);
  const [onlyMine, setOnlyMine] = useState(false);
  const wk = league.schedule.weeks[week];
  const res = league.results[week];
  const isPlayoff = week >= league.settings.regWeeks;
  const matchups = res ? res.matchups : mgrMatchupsForWeek(league, week).map((m) => ({ ...m, aPts: null, bPts: null }));
  const owned = ownedMap(league);
  const games = res ? res.games : [];
  const shown = onlyMine ? games.filter((g) => Object.keys(g.summary.boxScore).some((n) => owned[n] === myMgr)) : games;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Btn small disabled={week <= 0} onClick={() => setWeek(week - 1)}><ChevronLeft size={14} /></Btn>
        <div className="display text-2xl px-2">WEEK {week + 1}{isPlayoff ? (week + 1 === total ? " · CHAMPIONSHIP" : " · PLAYOFFS") : ""}{weekTheme(league, week) ? " · " + weekTheme(league, week).toUpperCase() : ""}</div>
        <Btn small disabled={week >= total - 1} onClick={() => setWeek(week + 1)}><ChevronRight size={14} /></Btn>
        <div className="flex flex-wrap gap-1.5 ml-2">{wk.events.map((e) => <span key={e} className="px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wide" style={{ background: THEME.gold + "22", color: THEME.gold, border: `1px solid ${THEME.gold}55` }}>{e}</span>)}</div>
        {!res && <span className="text-xs ml-2" style={{ color: THEME.textMuted }}>not played yet</span>}
      </div>
      {(wk.byes || []).length > 0 && <div className="mb-4 text-sm rounded px-3 py-2" style={{ background: THEME.purple + "18", border: `1px solid ${THEME.purple}55` }}><b style={{ color: THEME.purple }}>ON BYE:</b> {wk.byes.join(", ")} <span style={{ color: THEME.textMuted }}>(resting, no points)</span></div>}
      <Card title={isPlayoff ? "Playoff matchups" : "Head-to-head matchups"} pad={false}>
        {matchups.length ? (
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))" }}>
            {matchups.map((m, i) => {
              const aw = m.aPts != null && m.aPts > m.bPts, bw = m.aPts != null && m.bPts > m.aPts;
              const row = (id, pts, win) => (
                <div className="flex items-center justify-between py-1.5">
                  <span className={win ? "font-bold" : ""} style={{ opacity: m.aPts != null && !win ? 0.7 : 1 }}><MgrTag league={league} id={id} /></span>
                  <span className="mono text-xl font-bold" style={{ color: win ? THEME.gold : THEME.text }}>{pts == null ? "—" : fp1(pts)}</span>
                </div>
              );
              return (
                <div key={i} onClick={() => setMModal({ m, w: week })} className="px-4 py-2 cursor-pointer" style={{ borderBottom: `1px solid ${THEME.border}`, borderRight: `1px solid ${THEME.border}`, background: myMgr === m.a || myMgr === m.b ? THEME.gold + "0D" : "transparent" }}>
                  {row(m.a, m.aPts, aw)}{row(m.b, m.bPts, bw)}
                </div>
              );
            })}
          </div>
        ) : <div className="p-4 text-sm" style={{ color: THEME.textMuted }}>{isPlayoff ? "Playoff matchups are set once the previous round finishes." : "No matchups."}</div>}
      </Card>
      {!res && league.phase === "season" && <MatchupPreviews league={league} week={week} myMgr={myMgr} />}
      <Card title={`Franchise events (${res ? games.length : wk.pairs.length * wk.events.length} games)`} right={res ? <label className="text-xs flex items-center gap-1.5 cursor-pointer" style={{ color: THEME.textMuted }}><input type="checkbox" checked={onlyMine} onChange={(e) => setOnlyMine(e.target.checked)} /> Only games with {league.managers[myMgr].name}'s competitors</label> : null} pad={false}>
        {res ? (
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))" }}>
            {shown.map((g) => (
              <div key={g.id} onClick={() => setGModal(g)} className="px-4 py-2 cursor-pointer" style={{ borderBottom: `1px solid ${THEME.border}`, borderRight: `1px solid ${THEME.border}` }}>
                <div className="text-[11px] uppercase tracking-wider mb-0.5" style={{ color: THEME.gold }}>{g.ev}</div>
                {[[g.a, g.sa], [g.b, g.sb]].map(([n, s]) => <div key={n} className="flex justify-between text-sm"><span className={g.winner === n ? "font-bold" : ""} style={{ opacity: g.winner === n ? 1 : 0.7 }}>{n}</span><span className="mono font-bold">{g.summary.gameScore ? g.summary.gameScore[n === g.a ? "A" : "B"] : fp1(s)}</span></div>)}
              </div>
            ))}
          </div>
        ) : (
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
            {wk.pairs.map(([a, b], i) => <div key={i} className="px-4 py-2 text-sm" style={{ borderBottom: `1px solid ${THEME.border}` }}>{a} <span style={{ color: THEME.textFaint }}>vs</span> {b}</div>)}
          </div>
        )}
      </Card>
      {mModal && <MatchupModal league={league} m={mModal.m} w={mModal.w} onClose={() => setMModal(null)} />}
      {gModal && <GameModal league={league} game={gModal} logs={logs[gModal.id]} onClose={() => setGModal(null)} />}
    </div>
  );
}

// ============================= MY TEAM =============================
function MyTeam({ league, setLeague, myMgr, setMyMgr, goPlayers }) {
  const nextW = league.results.length, total = seasonWeeks(league);
  const upcoming = nextW < total ? nextW : null;
  const [sel, setSel] = useState(null);
  const stats = useMemo(() => seasonStats(league), [league.results.length]);
  const roster = league.rosters[myMgr] || [];
  const lineup = upcoming != null ? effectiveLineup(league, myMgr, upcoming) : [];
  const starters = new Set(lineup);
  const order = [...roster].sort((a, b) => (starters.has(b) ? 1 : 0) - (starters.has(a) ? 1 : 0) || POOL_BY_NAME[b].tt - POOL_BY_NAME[a].tt);
  const click = (n) => {
    if (upcoming == null) return;
    if (!sel) { setSel(n); return; }
    if (sel === n) { setSel(null); return; }
    if (starters.has(sel) === starters.has(n)) { setSel(n); return; }
    const out = starters.has(sel) ? sel : n, inn = starters.has(sel) ? n : sel;
    const next = lineup.map((x) => (x === out ? inn : x));
    setLeague({ ...league, lineups: { ...league.lineups, [`${myMgr}|${upcoming}`]: next } }); setSel(null);
  };
  const auto = () => { const l = { ...league.lineups }; delete l[`${myMgr}|${upcoming}`]; setLeague({ ...league, lineups: l }); setSel(null); };
  const std = computeStandings(league).find((r) => r.id === myMgr);
  const opp = upcoming != null ? mgrMatchupsForWeek(league, upcoming).find((m) => m.a === myMgr || m.b === myMgr) : null;
  const oppId = opp ? (opp.a === myMgr ? opp.b : opp.a) : null;
  const drop = (n) => {
    askConfirm(`Drop ${n}? They become a free agent.`, () => setLeague({ ...league, rosters: { ...league.rosters, [myMgr]: roster.filter((x) => x !== n) }, lineups: Object.fromEntries(Object.entries(league.lineups).filter(([k]) => +k.split("|")[0] !== myMgr)), transactions: [...league.transactions, { week: nextW + 1, type: "drop", mgr: myMgr, drop: n, t: Date.now() }] }), "Drop");
  };
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <MgrSelect league={league} value={myMgr} onChange={(v) => { setMyMgr(v); setSel(null); }} style={{ fontSize: 16 }} />
        {std && <div className="text-sm" style={{ color: THEME.textMuted }}>Record <b style={{ color: THEME.text }}>{std.w}-{std.l}{std.t ? "-" + std.t : ""}</b> · #{std.rank} · PF <b style={{ color: THEME.text }}>{fp1(std.pf)}</b></div>}
        {oppId != null && <div className="text-sm" style={{ color: THEME.textMuted }}>Week {upcoming + 1}: vs <MgrTag league={league} id={oppId} bold /></div>}
      </div>
      <Card title={upcoming != null ? `Week ${upcoming + 1} lineup · ${lineup.length}/${league.settings.starters} starters` : "Roster"} right={upcoming != null && <Btn small onClick={auto}><RefreshCw size={12} /> Auto-set</Btn>} pad={false}>
        {upcoming != null && <div className="px-4 py-2 text-xs" style={{ color: THEME.textMuted, borderBottom: `1px solid ${THEME.border}` }}>Click a starter, then a bench player to swap. Competitors only score if their franchise puts them in this week's event(s). Anyone you leave unset is auto-filled.</div>}
        <table className="w-full text-sm">
          <thead><tr style={{ background: THEME.panel2 }}><Th>Slot</Th><Th>Competitor</Th><Th>Franchise</Th><Th>This week</Th><Th right>Last</Th><Th right>Avg</Th><Th right>Season</Th><Th /></tr></thead>
          <tbody>
            {order.map((n) => {
              const st = starters.has(n), plays = upcoming != null ? playsInWeek(league, upcoming, n) : [];
              const gp = stats.gp[n] || 0;
              return (
                <tr key={n} onClick={() => click(n)} style={{ borderTop: `1px solid ${THEME.border}`, cursor: upcoming != null ? "pointer" : "default", background: sel === n ? THEME.gold + "30" : st ? THEME.teal + "10" : "transparent" }}>
                  <td className="px-2 py-2"><span className="px-2 py-0.5 rounded text-[11px] font-bold" style={{ background: st ? THEME.teal : THEME.border, color: st ? "#06201C" : THEME.textMuted }}>{st ? "START" : "BENCH"}</span></td>
                  <td className="px-2 py-2 font-semibold"><PName n={n} /></td>
                  <td className="px-2 py-2 text-xs" style={{ color: THEME.textMuted }}>{POOL_BY_NAME[n].team}</td>
                  <td className="px-2 py-2 text-xs" style={{ color: plays.length ? THEME.gold : upcoming != null && isBye(league, upcoming, n) ? THEME.purple : THEME.textFaint }}>{upcoming == null ? "" : plays.length ? plays.join(", ") : isBye(league, upcoming, n) ? "BYE WEEK" : "not playing"}</td>
                  <td className="px-2 py-2 text-right mono">{gp ? fp1(stats.last[n]) : "—"}</td>
                  <td className="px-2 py-2 text-right mono">{gp ? fp1(stats.tot[n] / gp) : "—"}</td>
                  <td className="px-2 py-2 text-right mono font-bold">{fp1(stats.tot[n] || 0)}</td>
                  <td className="px-2 py-2 text-right"><Btn small kind="red" onClick={(e) => { e.stopPropagation(); drop(n); }}>Drop</Btn></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
      {roster.length < league.settings.rounds && <div className="text-sm mb-4" style={{ color: THEME.gold }}>Open roster spot{league.settings.rounds - roster.length > 1 ? "s" : ""}: {league.settings.rounds - roster.length}. <button className="underline" onClick={goPlayers}>Find a free agent</button></div>}
      <Card title="Weekly scores" pad>
        {league.results.length ? <div className="flex flex-wrap gap-2">{league.results.map((r, i) => { const mt = r.matchups.find((m) => m.a === myMgr || m.b === myMgr); const won = mt && (mt.a === myMgr ? mt.aPts > mt.bPts : mt.bPts > mt.aPts); return <div key={i} className="px-3 py-2 rounded text-center" style={{ background: THEME.panel2, border: `1px solid ${mt ? (won ? THEME.teal : THEME.red) + "66" : THEME.border}`, minWidth: 64 }}><div className="text-[10px] uppercase" style={{ color: THEME.textFaint }}>Wk {i + 1}</div><div className="mono font-bold">{fp1(r.mgrScores[myMgr])}</div></div>; })}</div> : <div className="text-sm" style={{ color: THEME.textMuted }}>No weeks played yet.</div>}
      </Card>
    </div>
  );
}

// ============================= STANDINGS =============================
function franchiseRecords(league) {
  const m = {};
  TEAMS.forEach((t) => (m[t.name] = { name: t.name, conf: t.conference, div: t.division, w: 0, l: 0, t: 0, pf: 0, pa: 0, seq: [] }));
  const reg = league.settings.regWeeks;
  let weeks = 0;
  league.results.forEach((r) => {
    if (r.week >= reg) return;
    weeks++;
    r.games.forEach((g) => {
      const A = m[g.a], B = m[g.b]; if (!A || !B) return;
      A.pf += g.sa; A.pa += g.sb; B.pf += g.sb; B.pa += g.sa;
      if (g.winner === g.a) { A.w++; B.l++; A.seq.push("W"); B.seq.push("L"); }
      else if (g.winner === g.b) { B.w++; A.l++; B.seq.push("W"); A.seq.push("L"); }
      else { A.t++; B.t++; A.seq.push("T"); B.seq.push("T"); }
    });
  });
  const rows = Object.values(m).map((x) => { const gp = x.w + x.l + x.t; return { ...x, gp, pct: gp ? (x.w + x.t / 2) / gp : 0, diff: x.pf - x.pa }; });
  const cmp = (a, b) => b.pct - a.pct || b.w - a.w || b.diff - a.diff || b.pf - a.pf || a.name.localeCompare(b.name);
  rows.sort(cmp);
  rows.forEach((r, i) => (r.rank = i + 1));
  const divLead = {};
  rows.forEach((r) => { if (!divLead[r.div]) divLead[r.div] = r.name; });
  return { rows, weeks, reg, done: weeks >= reg && reg > 0, divLead, cmp };
}
function FranchiseStandings({ league }) {
  const [view, setView] = useState("div");
  const data = useMemo(() => franchiseRecords(league), [league.results.length, league.settings.regWeeks]);
  const { rows, weeks, reg, done, divLead } = data;
  const champ = done ? rows[0] : null, leader = rows[0];
  const streak = (seq) => { if (!seq.length) return "—"; const c = seq[seq.length - 1]; let n = 0; for (let i = seq.length - 1; i >= 0 && seq[i] === c; i--) n++; return c + n; };
  const Table = ({ list, title }) => (
    <Card title={title} pad={false}>
      <div style={{ overflowX: "auto" }}>
        <table className="w-full text-sm">
          <thead><tr style={{ background: THEME.panel2 }}><Th>#</Th><Th>Franchise</Th><Th right>W</Th><Th right>L</Th><Th right>T</Th><Th right>Pct</Th><Th right>PF</Th><Th right>PA</Th><Th right>Diff</Th><Th>Strk</Th><Th>Last 5</Th></tr></thead>
          <tbody>
            {list.map((r, i) => (
              <tr key={r.name} style={{ borderTop: `1px solid ${THEME.border}` }}>
                <td className="px-2 py-1.5 mono" style={{ color: i === 0 ? THEME.gold : THEME.textFaint }}>{i + 1}</td>
                <td className="px-2 py-1.5 font-semibold whitespace-nowrap">{champ && champ.name === r.name && <Crown size={13} color={THEME.gold} style={{ display: "inline", marginRight: 4 }} />}{r.name}{divLead[r.div] === r.name && r.gp > 0 && <span className="text-[10px] ml-1.5 px-1 rounded" style={{ background: THEME.teal + "30", color: THEME.teal }} title="Leads its division">DIV</span>}</td>
                <td className="px-2 py-1.5 text-right mono">{r.w}</td><td className="px-2 py-1.5 text-right mono">{r.l}</td><td className="px-2 py-1.5 text-right mono">{r.t}</td>
                <td className="px-2 py-1.5 text-right mono">{r.gp ? r.pct.toFixed(3).replace(/^0/, "") : "—"}</td>
                <td className="px-2 py-1.5 text-right mono">{fp1(r.pf)}</td><td className="px-2 py-1.5 text-right mono">{fp1(r.pa)}</td>
                <td className="px-2 py-1.5 text-right mono" style={{ color: r.diff > 0 ? THEME.teal : r.diff < 0 ? THEME.red : THEME.textMuted }}>{r.diff > 0 ? "+" : ""}{fp1(r.diff)}</td>
                <td className="px-2 py-1.5 mono text-xs">{streak(r.seq)}</td>
                <td className="px-2 py-1.5 mono text-xs">{r.seq.slice(-5).map((x, k) => <span key={k} style={{ color: x === "W" ? THEME.teal : x === "L" ? THEME.red : THEME.textMuted }}>{x}</span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
  const groups = view === "div" ? [...new Set(TEAMS.map((t) => t.division))].map((d) => [d, rows.filter((r) => r.div === d)]) : view === "conf" ? [...new Set(TEAMS.map((t) => t.conference))].map((c) => [c, rows.filter((r) => r.conf === c)]) : [["All 32 franchises", rows]];
  return (
    <div className="mb-2">
      <div className="rounded-lg px-5 py-4 mb-3 flex items-center gap-3" style={{ background: THEME.gold + (done ? "28" : "14"), border: `1px solid ${done ? THEME.gold : THEME.border}` }}>
        <Crown size={28} color={THEME.gold} />
        <div>
          <div className="text-xs uppercase tracking-widest" style={{ color: THEME.gold }}>{done ? "Franchise champion" : weeks ? `Franchise race, week ${weeks} of ${reg}` : "Franchise race"}</div>
          {weeks ? <div className="display text-2xl">{leader.name} <span className="mono text-base" style={{ color: THEME.textMuted }}>{leader.w}-{leader.l}{leader.t ? `-${leader.t}` : ""}</span></div> : <div className="text-sm" style={{ color: THEME.textMuted }}>Standings fill in as soon as the first week is played.</div>}
          {!done && weeks > 0 && <div className="text-xs" style={{ color: THEME.textMuted }}>Currently leading. The best record after week {reg} is crowned franchise champion. Ties break on point differential, then points scored.</div>}
          {done && <div className="text-xs" style={{ color: THEME.textMuted }}>Best record of the regular season. Ties broken by point differential, then points scored.</div>}
        </div>
      </div>
      <div className="flex gap-2 mb-3">
        {[["div", "By division"], ["conf", "By conference"], ["all", "Overall"]].map(([k, t]) => <button key={k} onClick={() => setView(k)} className="text-xs px-3 py-1.5 rounded" style={{ background: view === k ? THEME.gold : THEME.panel2, color: view === k ? "#1a1204" : THEME.textMuted, border: `1px solid ${THEME.border}` }}>{t}</button>)}
      </div>
      {groups.map(([t, list]) => <Table key={t} title={t} list={list} />)}
    </div>
  );
}

function Standings({ league }) {
  const st = computeStandings(league), P = league.settings.playoffTeams;
  const fr = useMemo(() => {
    const m = {}; TEAMS.forEach((t) => (m[t.name] = { name: t.name, conf: t.conference, div: t.division, w: 0, l: 0, pf: 0, pa: 0 }));
    league.results.forEach((r) => r.games.forEach((g) => { m[g.a].pf += g.sa; m[g.a].pa += g.sb; m[g.b].pf += g.sb; m[g.b].pa += g.sa; if (g.winner === g.a) { m[g.a].w++; m[g.b].l++; } else { m[g.b].w++; m[g.a].l++; } }));
    return Object.values(m).sort((a, b) => b.w - a.w || (b.pf - b.pa) - (a.pf - a.pa));
  }, [league.results.length]);
  return (
    <div>
      {league.champion != null && <div className="rounded-lg px-5 py-4 mb-4 flex items-center gap-3" style={{ background: THEME.gold + "20", border: `1px solid ${THEME.gold}` }}><Crown size={28} color={THEME.gold} /><div><div className="text-xs uppercase tracking-widest" style={{ color: THEME.gold }}>League champion</div><div className="display text-3xl"><MgrTag league={league} id={league.champion} bold /></div></div></div>}
      <Card title="League standings" pad={false}>
        <table className="w-full text-sm">
          <thead><tr style={{ background: THEME.panel2 }}><Th>#</Th><Th>Manager</Th><Th right>W</Th><Th right>L</Th><Th right>T</Th><Th right>Pct</Th><Th right>PF</Th><Th right>PA</Th><Th>Last 5</Th></tr></thead>
          <tbody>
            {st.map((r) => (
              <React.Fragment key={r.id}>
                <tr style={{ borderTop: r.rank === P + 1 ? `2px dashed ${THEME.gold}` : `1px solid ${THEME.border}`, opacity: r.rank > P ? 0.85 : 1 }}>
                  <td className="px-2 py-2 mono" style={{ color: r.rank <= P ? THEME.gold : THEME.textFaint }}>{r.rank}</td>
                  <td className="px-2 py-2 font-semibold"><MgrTag league={league} id={r.id} /></td>
                  <td className="px-2 py-2 text-right mono">{r.w}</td><td className="px-2 py-2 text-right mono">{r.l}</td><td className="px-2 py-2 text-right mono">{r.t}</td>
                  <td className="px-2 py-2 text-right mono">{r.gp ? r.pct.toFixed(3).replace(/^0/, "") : "—"}</td>
                  <td className="px-2 py-2 text-right mono font-bold">{fp1(r.pf)}</td><td className="px-2 py-2 text-right mono">{fp1(r.pa)}</td>
                  <td className="px-2 py-2 mono text-xs">{r.streak.slice(-5).map((x, i) => <span key={i} style={{ color: x === "W" ? THEME.teal : x === "L" ? THEME.red : THEME.textMuted }}>{x}</span>)}</td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
        <div className="px-4 py-2 text-xs" style={{ color: THEME.textMuted }}>Top {P} advance. Ties break on total points scored. Dashed line is the playoff cut.</div>
      </Card>
      <FranchiseStandings league={league} />
    </div>
  );
}

// ============================= SCHEDULE =============================
const EVENTS_SORTED = [...EVENTS_DB].sort((a, b) => a.competitors - b.competitors || a.name.localeCompare(b.name));
function ScheduleEditor({ league, w, onSave, onClose }) {
  const cur = league.schedule.weeks[w].events;
  const [e1, setE1] = useState(cur[0] || "");
  const [e2, setE2] = useState(cur[1] || "");
  const [err, setErr] = useState("");
  const n1 = e1 ? EVENT_BY_NAME[e1].competitors : 0;
  const need = n1 && n1 < 11 ? 11 - n1 : 0;
  const second = need ? EVENTS_SORTED.filter((e) => e.competitors === need && e.name !== e1) : [];
  const names = [e1, need ? e2 : ""].filter(Boolean);
  const total = names.reduce((t, n) => t + EVENT_BY_NAME[n].competitors, 0);
  const valid = names.length > 0 && total === 11;
  const usedElsewhere = (n) => league.schedule.weeks.map((wk, i) => (i !== w && wk.events.includes(n) ? i + 1 : null)).filter(Boolean);
  const pickFirst = (v) => { setE1(v); setErr(""); const c = v ? EVENT_BY_NAME[v].competitors : 0; if (!c || c >= 11 || EVENT_BY_NAME[e2] == null || EVENT_BY_NAME[e2].competitors !== 11 - c) setE2(""); };
  const groups = [4, 5, 6, 7, 11];
  const info = (n) => { const ev = EVENT_BY_NAME[n]; const u = usedElsewhere(n); return <div className="text-xs mt-1" style={{ color: THEME.textMuted }}>{ev.description}{u.length ? <span style={{ color: THEME.gold }}> · Also scheduled in week {u.join(", ")}</span> : null}</div>; };
  return (
    <Modal title={`Week ${w + 1} events`} onClose={onClose}>
      <div className="text-sm mb-4" style={{ color: THEME.textMuted }}>Each franchise fields exactly 11 competitors per week: one 11-player event, or two events that add up to 11 (4 + 7 or 5 + 6).</div>
      <div className="text-xs uppercase tracking-wider mb-1" style={{ color: THEME.textMuted }}>Event 1</div>
      <Select value={e1} onChange={pickFirst} style={{ width: "100%" }}>
        <option value="">Choose an event</option>
        {groups.map((g) => <optgroup key={g} label={`${g} competitors`}>{EVENTS_SORTED.filter((e) => e.competitors === g).map((e) => <option key={e.name} value={e.name}>{e.name}</option>)}</optgroup>)}
      </Select>
      {e1 && info(e1)}
      <div className="text-xs uppercase tracking-wider mb-1 mt-4" style={{ color: THEME.textMuted }}>Event 2 {need ? `(needs exactly ${need} competitors)` : ""}</div>
      <Select value={need ? e2 : ""} onChange={(v) => { setE2(v); setErr(""); }} style={{ width: "100%", opacity: need ? 1 : 0.5 }}>
        <option value="">{need ? "Choose an event" : n1 === 11 ? "Not needed, this event uses all 11" : "Pick event 1 first"}</option>
        {second.map((e) => <option key={e.name} value={e.name}>{e.name}</option>)}
      </Select>
      {need && e2 ? info(e2) : null}
      <div className="mt-4 text-sm" style={{ color: valid ? THEME.teal : THEME.textMuted }}>{valid ? `Total ${total} competitors. Ready.` : names.length ? `Total ${total} of 11 competitors.` : ""}</div>
      {err && <div className="text-sm mt-2" style={{ color: THEME.red }}>{err}</div>}
      <div className="mt-4 flex justify-end gap-2"><Btn onClick={onClose}>Cancel</Btn><Btn kind="gold" disabled={!valid} onClick={() => { const r = onSave(names); if (r) setErr(r); }}>Save week {w + 1}</Btn></div>
    </Modal>
  );
}
function Schedule({ league, setLeague, myMgr, setMyMgr }) {
  const played = league.results.length, s = league.settings;
  const [edit, setEdit] = useState(null);
  const save = (w, names) => { const r = setWeekEvents(league, w, names); if (r.error) return r.error; setLeague(r.league); setEdit(null); return null; };
  return (
    <div>
      <Card title="Event schedule builder" right={<Btn small disabled={played >= league.schedule.weeks.length} onClick={() => askConfirm("Replace the events for every week that has not been played yet with a new random schedule?", () => setLeague(randomizeUnplayed(league)), "Randomize")}><Shuffle size={12} /> Randomize unplayed weeks</Btn>}>
        <div className="text-sm" style={{ color: THEME.textMuted }}>Choose which events are played each week with <b style={{ color: THEME.text }}>Edit</b>, for example week 1 Football, week 2 Battle Bots + Fencing Tournament. Weeks that are already played are locked. {s.byeEnabled ? `Each franchise rests one week in weeks ${s.byeStart} to ${s.byeEnd} (purple).` : ""}</div>
      </Card>
      <div className="flex items-center gap-3 mb-4"><MgrSelect league={league} value={myMgr} onChange={setMyMgr} /><span className="text-sm" style={{ color: THEME.textMuted }}>Showing this manager's matchups and results.</span></div>
      <Card pad={false}>
        <table className="w-full text-sm">
          <thead><tr style={{ background: THEME.panel2 }}><Th>Week</Th><Th>Events</Th><Th>Matchup</Th><Th right>Result</Th><Th /></tr></thead>
          <tbody>
            {league.schedule.weeks.map((wk, w) => {
              const isPo = w >= s.regWeeks, res = league.results[w];
              const mt = res ? res.matchups.find((m) => m.a === myMgr || m.b === myMgr) : mgrMatchupsForWeek(league, w).find((m) => m.a === myMgr || m.b === myMgr);
              const opp = mt ? (mt.a === myMgr ? mt.b : mt.a) : null;
              const mine = mt && res ? (mt.a === myMgr ? [mt.aPts, mt.bPts] : [mt.bPts, mt.aPts]) : null;
              const byes = wk.byes || [];
              return (
                <tr key={w} style={{ borderTop: `1px solid ${THEME.border}`, background: w === played ? THEME.gold + "10" : "transparent" }}>
                  <td className="px-2 py-2 mono">{w + 1}{isPo ? <span className="ml-1 text-[10px]" style={{ color: THEME.gold }}>PO</span> : null}{w + 1 === s.tradeDeadlineWeek ? <span className="ml-1 text-[10px]" style={{ color: THEME.red }}>TRADE DL</span> : null}</td>
                  <td className="px-2 py-2">
                    {wk.theme && <div className="text-[11px] mb-1 font-bold uppercase" style={{ color: THEME.teal }}>{wk.theme}</div>}
                    <div className="flex flex-wrap gap-1">{wk.events.map((e) => <span key={e} className="px-2 py-0.5 rounded text-[11px]" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}` }}>{e}</span>)}</div>
                    {byes.length > 0 && <div className="text-[11px] mt-1" style={{ color: THEME.purple }}>BYE: {byes.join(", ")}</div>}
                  </td>
                  <td className="px-2 py-2">{opp != null ? <MgrTag league={league} id={opp} /> : <span style={{ color: THEME.textFaint }}>{isPo && !league.playoff ? "TBD" : isPo ? "No game" : "Bye"}</span>}</td>
                  <td className="px-2 py-2 text-right mono">{mine ? <span style={{ color: mine[0] > mine[1] ? THEME.teal : mine[0] < mine[1] ? THEME.red : THEME.text }}>{mine[0] > mine[1] ? "W" : mine[0] < mine[1] ? "L" : "T"} {fp1(mine[0])}–{fp1(mine[1])}</span> : ""}</td>
                  <td className="px-2 py-2 text-right whitespace-nowrap">{w >= played ? <span className="inline-flex gap-1.5"><Btn small kind="teal" onClick={() => setEdit(w)}>Edit</Btn><Btn small onClick={() => setLeague(rerollWeek(league, w))} title="Pick random events for this week"><Shuffle size={12} /> Random</Btn></span> : <span className="text-[11px]" style={{ color: THEME.textFaint }}>played</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
      {edit != null && <ScheduleEditor league={league} w={edit} onSave={(names) => save(edit, names)} onClose={() => setEdit(null)} />}
    </div>
  );
}

// ============================= PLAYERS / FREE AGENTS =============================
function Players({ league, setLeague, myMgr }) {
  const [search, setSearch] = useState(""), [fran, setFran] = useState("all"), [avail, setAvail] = useState("all"), [sortKey, setSortKey] = useState("season");
  const [addFor, setAddFor] = useState(null), [dropPick, setDropPick] = useState(""), [msg, setMsg] = useState("");
  const owned = ownedMap(league), stats = useMemo(() => seasonStats(league), [league.results.length]);
  const upcoming = league.results.length < seasonWeeks(league) ? league.results.length : null;
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return POOL.filter((p) => (fran === "all" || p.team === fran) && (!q || p.n.toLowerCase().includes(q)) && (avail === "all" || (avail === "fa" ? owned[p.n] == null : owned[p.n] != null)))
      .map((p) => ({ p, season: stats.tot[p.n] || 0, gp: stats.gp[p.n] || 0, last: stats.last[p.n] }))
      .sort((a, b) => sortKey === "tt" ? b.p.tt - a.p.tt : sortKey === "avg" ? (b.gp ? b.season / b.gp : -1) - (a.gp ? a.season / a.gp : -1) : sortKey === "n" ? a.p.n.localeCompare(b.p.n) : b.season - a.season || b.p.tt - a.p.tt).slice(0, 150);
  }, [search, fran, avail, sortKey, league.rosters, league.results.length]);
  const full = league.rosters[myMgr].length >= league.settings.rounds;
  const confirmAdd = () => {
    const r = league.waivers ? submitClaim(league, myMgr, addFor, dropPick || null) : addDrop(league, myMgr, addFor, full ? dropPick : null);
    if (r.error) { setMsg(r.error); return; }
    setLeague(r.league); setAddFor(null); setDropPick(""); setMsg("");
  };
  return (
    <div>
      <Card title="Competitors" right={<span className="text-xs" style={{ color: THEME.textMuted }}>Adding for <b style={{ color: THEME.text }}>{league.managers[myMgr].name}</b> (change on My Team)</span>} pad={false}>
        <div className="flex flex-wrap gap-2 p-3" style={{ borderBottom: `1px solid ${THEME.border}` }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" className="rounded px-3 py-1.5 text-sm" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}`, color: THEME.text }} />
          <Select value={fran} onChange={setFran}><option value="all">All franchises</option>{TEAMS.map((t) => <option key={t.name} value={t.name}>{t.name}</option>)}</Select>
          <Select value={avail} onChange={setAvail}><option value="all">All</option><option value="fa">Free agents</option><option value="owned">Rostered</option></Select>
          <Select value={sortKey} onChange={setSortKey}><option value="season">Sort: Season FP</option><option value="avg">Sort: Avg FP</option><option value="tt">Sort: Rating</option><option value="n">Sort: Name</option></Select>
        </div>
        <div style={{ maxHeight: 560, overflowY: "auto" }}>
          <table className="w-full text-sm">
            <thead style={{ position: "sticky", top: 0, background: THEME.panel2 }}><tr><Th>Competitor</Th><Th>Franchise</Th><Th>Owner</Th><Th>This week</Th><Th right>Rtg</Th><Th right>Last</Th><Th right>Season</Th><Th /></tr></thead>
            <tbody>
              {rows.map(({ p, season, gp, last }) => (
                <tr key={p.n} style={{ borderTop: `1px solid ${THEME.border}` }}>
                  <td className="px-2 py-1.5 font-semibold"><PName n={p.n} /></td>
                  <td className="px-2 py-1.5 text-xs" style={{ color: THEME.textMuted }}>{p.team}</td>
                  <td className="px-2 py-1.5 text-xs">{owned[p.n] != null ? <MgrTag league={league} id={owned[p.n]} /> : <span style={{ color: THEME.teal }}>Free agent</span>}</td>
                  <td className="px-2 py-1.5 text-xs" style={{ color: THEME.gold }}>{upcoming != null ? (playsInWeek(league, upcoming, p.n).join(", ") || (isBye(league, upcoming, p.n) ? "BYE" : "")) : ""}</td>
                  <td className="px-2 py-1.5 text-right mono">{p.tt}</td>
                  <td className="px-2 py-1.5 text-right mono">{gp ? fp1(last) : "—"}</td>
                  <td className="px-2 py-1.5 text-right mono font-bold">{fp1(season)}</td>
                  <td className="px-2 py-1.5 text-right">{owned[p.n] == null && <Btn small kind="teal" onClick={() => { setAddFor(p.n); setMsg(""); }}><UserPlus size={12} /> {league.waivers ? "Claim" : "Add"}</Btn>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {addFor && (
        <Modal title={`Add ${addFor}`} onClose={() => setAddFor(null)}>
          <div className="text-sm mb-3">Adding to <b>{league.managers[myMgr].name}</b>.{full ? " Roster is full, so choose someone to drop." : ""}</div>
          {(full || league.waivers) && <Select value={dropPick} onChange={setDropPick} style={{ width: "100%" }}><option value="">{full ? "Choose a competitor to drop" : "No drop (roster has room)"}</option>{league.rosters[myMgr].map((n) => <option key={n} value={n}>{n}</option>)}</Select>}
          {msg && <div className="text-sm mt-2" style={{ color: THEME.red }}>{msg}</div>}
          <div className="mt-4 flex justify-end gap-2"><Btn onClick={() => setAddFor(null)}>Cancel</Btn><Btn kind="gold" disabled={full && !dropPick} onClick={confirmAdd}>Confirm</Btn></div>
        </Modal>
      )}
    </div>
  );
}

// ============================= TRADES =============================
function Trades({ league, setLeague }) {
  const [a, setA] = useState(0), [b, setB] = useState(1), [ga, setGa] = useState([]), [gb, setGb] = useState([]), [msg, setMsg] = useState("");
  const wkNow = league.results.length + 1, dl = league.settings.tradeDeadlineWeek;
  const toggle = (arr, set, n) => set(arr.includes(n) ? arr.filter((x) => x !== n) : [...arr, n]);
  const submit = () => { const r = doTrade(league, a, b, ga, gb); if (r.error) { setMsg(r.error); return; } setLeague(r.league); setGa([]); setGb([]); setMsg("Trade completed."); };
  const list = (id, sel, set) => (
    <div style={{ maxHeight: 300, overflowY: "auto" }}>
      {league.rosters[id].map((n) => <label key={n} className="flex items-center gap-2 py-1 text-sm cursor-pointer"><input type="checkbox" checked={sel.includes(n)} onChange={() => toggle(sel, set, n)} />{n}<span className="text-xs" style={{ color: THEME.textFaint }}>{POOL_BY_NAME[n].team} · {POOL_BY_NAME[n].tt}</span></label>)}
    </div>
  );
  const nm = (id) => league.managers[id] ? league.managers[id].name : "?";
  return (
    <div>
      <div className="rounded px-4 py-2 mb-4 text-sm" style={{ background: wkNow > dl ? THEME.red + "18" : THEME.teal + "15", color: wkNow > dl ? THEME.red : THEME.teal }}>{wkNow > dl ? `The trade deadline (week ${dl}) has passed.` : `Trades are open through week ${dl}. Currently week ${wkNow}.`}</div>
      <Card title="Propose and complete a trade">
        <div className="grid gap-6" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div><MgrSelect league={league} value={a} onChange={(v) => { setA(v); setGa([]); }} style={{ width: "100%", marginBottom: 8 }} />{list(a, ga, setGa)}</div>
          <div><MgrSelect league={league} value={b} onChange={(v) => { setB(v); setGb([]); }} style={{ width: "100%", marginBottom: 8 }} />{list(b, gb, setGb)}</div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="text-sm" style={{ color: msg === "Trade completed." ? THEME.teal : THEME.red }}>{msg}</div>
          <Btn kind="gold" onClick={submit}><ArrowLeftRight size={14} /> Execute trade ({ga.length} for {gb.length})</Btn>
        </div>
      </Card>
      <Card title="Transactions">
        {league.transactions.length ? [...league.transactions].reverse().map((t, i) => (
          <div key={i} className="text-sm py-1.5" style={{ borderBottom: `1px solid ${THEME.border}` }}>
            <span className="mono text-xs mr-2" style={{ color: THEME.textFaint }}>Wk {t.week}</span>
            {t.type === "trade" ? <span><b>{nm(t.a)}</b> trades {t.giveA.join(", ")} to <b>{nm(t.b)}</b> for {t.giveB.join(", ")}</span>
              : t.type === "addDrop" ? <span><b>{nm(t.mgr)}</b> adds {t.add}{t.drop ? `, drops ${t.drop}` : ""}</span>
              : <span><b>{nm(t.mgr)}</b> drops {t.drop}</span>}
          </div>
        )) : <div className="text-sm" style={{ color: THEME.textMuted }}>No transactions yet.</div>}
      </Card>
    </div>
  );
}

// ============================= PLAYOFFS =============================
function Playoffs({ league }) {
  const po = league.playoff, s = league.settings, st = computeStandings(league);
  if (!po) {
    return (
      <Card title="Projected playoff field">
        <div className="text-sm mb-3" style={{ color: THEME.textMuted }}>Bracket is set after regular season week {s.regWeeks}. Current top {s.playoffTeams}:</div>
        {st.slice(0, s.playoffTeams).map((r) => <div key={r.id} className="flex items-center justify-between py-1 text-sm" style={{ borderBottom: `1px solid ${THEME.border}` }}><span><span className="mono text-xs mr-2" style={{ color: THEME.gold }}>{r.rank}</span><MgrTag league={league} id={r.id} /></span><span className="mono">{r.w}-{r.l}-{r.t} · {fp1(r.pf)}</span></div>)}
      </Card>
    );
  }
  const seedOf = (id) => po.seeds.indexOf(id) + 1;
  const cell = (id, pts, win) => (
    <div className="flex items-center justify-between gap-3 px-3 py-1.5" style={{ opacity: id == null ? 0.4 : 1 }}>
      <span className={win ? "font-bold" : ""}>{id == null ? "TBD" : <><span className="mono text-xs mr-1.5" style={{ color: THEME.textFaint }}>{seedOf(id)}</span><MgrTag league={league} id={id} /></>}</span>
      <span className="mono font-bold" style={{ color: win ? THEME.gold : THEME.text }}>{pts == null ? "" : fp1(pts)}</span>
    </div>
  );
  const names = (R, i) => (i === R - 1 ? "Championship" : i === R - 2 ? "Semifinals" : i === R - 3 ? "Quarterfinals" : `Round ${i + 1}`);
  return (
    <div>
      {league.champion != null && <div className="rounded-lg px-5 py-4 mb-4 flex items-center gap-3" style={{ background: THEME.gold + "20", border: `1px solid ${THEME.gold}` }}><Crown size={28} color={THEME.gold} /><div className="display text-3xl"><MgrTag league={league} id={league.champion} bold /> <span style={{ color: THEME.gold }}>· CHAMPION</span></div></div>}
      <div className="flex gap-5" style={{ overflowX: "auto", paddingBottom: 8 }}>
        {po.rounds.map((rd, ri) => (
          <div key={ri} style={{ minWidth: 250 }}>
            <div className="display text-base mb-1">{names(po.rounds.length, ri).toUpperCase()}</div>
            <div className="text-[11px] mb-2" style={{ color: THEME.textMuted }}>Week{rd.weeks.length > 1 ? "s" : ""} {rd.weeks.map((w) => w + 1).join(" + ")}{rd.weeks.length > 1 ? " (combined)" : ""}</div>
            {rd.matches.map((m, mi) => {
              const bye = (m.a == null) !== (m.b == null) && ri === 0;
              return (
                <div key={mi} className="rounded mb-3" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
                  {cell(m.a, m.aPts, m.winner != null && m.winner === m.a)}
                  <div style={{ borderTop: `1px solid ${THEME.border}` }} />
                  {cell(m.b, m.bPts, m.winner != null && m.winner === m.b)}
                  {bye && <div className="px-3 pb-1 text-[10px] uppercase tracking-wider" style={{ color: THEME.textFaint }}>First-round bye</div>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================= SCORING BALANCE (scaling + calibration report) =============================
function downloadText(name, text, mime) {
  try {
    const blob = new Blob([text], { type: mime || "text/plain" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); return true;
  } catch (e) { return false; }
}
function CalibrationModal({ rep, duration, runs, onClose, onApply, canApply }) {
  const [sortKey, setSortKey] = useState("mean");
  const [dir, setDir] = useState(-1);
  const pick = { name: (r) => r.name, size: (r) => r.comp, mean: (r) => r.raw.mean, sd: (r) => r.raw.sd, p95: (r) => r.raw.p95, max: (r) => r.raw.max, neg: (r) => r.raw.neg, lmean: (r) => r.lg.mean, lsd: (r) => r.lg.sd, lp95: (r) => r.lg.p95, lmax: (r) => r.lg.max, flags: (r) => r.flags.length };
  const rows = [...rep.rows].sort((a, b) => { const x = pick[sortKey](a), y = pick[sortKey](b); return (typeof x === "string" ? x.localeCompare(y) : x - y) * dir; });
  const rawMeans = rep.rows.map((r) => r.raw.mean), lgMeans = rep.rows.map((r) => r.lg.mean);
  const spread = (a) => Math.max(...a) / Math.max(0.1, Math.min(...a));
  const hdr = (k, label, right = true) => <Th right={right} active={sortKey === k} onClick={() => { if (sortKey === k) setDir(-dir); else { setSortKey(k); setDir(k === "name" ? 1 : -1); } }}>{label}{sortKey === k ? (dir < 0 ? " ▼" : " ▲") : ""}</Th>;
  const flagColor = (f) => (f === "runs hot" || f === "heavy tail" || f === "errors" ? THEME.red : f === "runs cold" ? THEME.teal : THEME.gold);
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  return (
    <Modal title="Calibration report" onClose={onClose} wide>
      <div className="grid gap-3 mb-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
        {[["Events measured", rep.rows.length, `${runs} runs each, ${duration} length`], ["Raw averages", `${f1(Math.min(...rawMeans))} to ${f1(Math.max(...rawMeans))}`, `${spread(rawMeans).toFixed(1)}x gap between hottest and coldest event`], ["League averages", `${f1(Math.min(...lgMeans))} to ${f1(Math.max(...lgMeans))}`, `${spread(lgMeans).toFixed(2)}x gap after scaling`], ["Needs attention", rep.rows.filter((r) => r.flags.some((f) => f !== "runs hot" && f !== "runs cold")).length, "swingy, flat or heavy-tailed even after scaling"]].map(([k, v, h]) => (
          <div key={k} className="rounded p-3" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
            <div className="text-[11px] uppercase tracking-wider" style={{ color: THEME.textMuted }}>{k}</div>
            <div className="display text-2xl" style={{ color: THEME.gold }}>{v}</div>
            <div className="text-[11px]" style={{ color: THEME.textFaint }}>{h}</div>
          </div>
        ))}
      </div>
      <div className="text-xs mb-3" style={{ color: THEME.textMuted, lineHeight: 1.5 }}>
        Raw columns are the points a single competitor earns in the box score. League columns are what a manager's lineup actually receives after standardizing: each event is centered on {rep.target} points per competitor and its spread is nudged toward {rep.spread}. Flags: <b>runs hot / cold</b> = raw average far above / below the typical event, <b>swingy</b> = results vary wildly from game to game, <b>flat</b> = almost everyone scores the same, <b>heavy tail</b> = rare freak scores.
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {canApply && <Btn kind="gold" onClick={onApply}><Check size={14} /> Use these measured scales for unplayed weeks</Btn>}
        <Btn onClick={() => downloadText(`fffs-calibration-${duration}.csv`, calibrationCsv(rep, duration), "text/csv")}><Download size={14} /> Download CSV</Btn>
      </div>
      <div className="overflow-x-auto rounded" style={{ border: `1px solid ${THEME.border}` }}>
        <table className="w-full text-sm mono" style={{ minWidth: 980 }}>
          <thead style={{ background: THEME.panel }}>
            <tr>{hdr("name", "Event", false)}{hdr("size", "Size")}{hdr("mean", "Raw avg")}{hdr("sd", "Raw SD")}{hdr("p95", "Raw p95")}{hdr("max", "Raw max")}{hdr("neg", "Cat %")}{hdr("lmean", "League avg")}{hdr("lsd", "League SD")}{hdr("lp95", "League p95")}{hdr("lmax", "League max")}{hdr("flags", "Flags", false)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} style={{ borderTop: `1px solid ${THEME.border}` }}>
                <td className="px-2 py-1.5 font-sans font-semibold" style={{ fontFamily: "'Oswald', sans-serif" }}>{r.name}</td>
                <td className="px-2 py-1.5 text-right">{r.comp}</td>
                <td className="px-2 py-1.5 text-right">{f1(r.raw.mean)}</td>
                <td className="px-2 py-1.5 text-right">{f1(r.raw.sd)}</td>
                <td className="px-2 py-1.5 text-right">{f1(r.raw.p95)}</td>
                <td className="px-2 py-1.5 text-right">{f1(r.raw.max)}</td>
                <td className="px-2 py-1.5 text-right">{f1(r.raw.neg * 100)}</td>
                <td className="px-2 py-1.5 text-right font-bold" style={{ color: THEME.gold }}>{f1(r.lg.mean)}</td>
                <td className="px-2 py-1.5 text-right">{f1(r.lg.sd)}</td>
                <td className="px-2 py-1.5 text-right">{f1(r.lg.p95)}</td>
                <td className="px-2 py-1.5 text-right">{f1(r.lg.max)}</td>
                <td className="px-2 py-1.5" style={{ fontFamily: "'Oswald', sans-serif" }}>{r.flags.map((f) => <span key={f} className="inline-block mr-1 px-1.5 rounded text-[10px] uppercase tracking-wide" style={{ background: flagColor(f) + "22", color: flagColor(f), border: `1px solid ${flagColor(f)}55` }}>{f}</span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Modal>
  );
}
function ScalingCard({ league, setLeague }) {
  const sc = league.scale, dur = league.settings.duration;
  const [runs, setRuns] = useState(50);
  const [busy, setBusy] = useState(false), [prog, setProg] = useState(0);
  const [rep, setRep] = useState(null), [open, setOpen] = useState(false);
  const played = league.results.length;
  const go = async () => {
    setBusy(true); setProg(0);
    try { const r = await runCalibrationAsync(runs, dur, setProg); setRep(r); setOpen(true); } catch (e) { askConfirm("Calibration failed: " + (e && e.message)); }
    setBusy(false);
  };
  const setScale = (v) => setLeague({ ...league, scale: v });
  return (
    <Card title="Scoring balance">
      <div className="text-sm mb-3" style={{ lineHeight: 1.5 }}>
        Different events hand out very different raw points (an Arm Wrestling bracket pays several times what Dance Off does). <b>Event point scaling</b> standardizes every event so a typical competitor earns {SCALE_TARGET} league points whatever the event, which keeps the weekly schedule from deciding matchups. Raw box scores never change.
      </div>
      {!sc ? (
        <div className="text-sm mb-3" style={{ color: THEME.textMuted }}>This league started before scaling existed, so its {played} played week{played === 1 ? "" : "s"} use raw points. You can switch scaling on for the weeks that are still to be played.<div className="mt-2"><Btn kind="gold" onClick={() => setScale(defaultScaleSetting())}>Turn on scaling for unplayed weeks</Btn></div></div>
      ) : (
        <div className="mb-3">
          <label className="flex items-center gap-2 text-sm cursor-pointer mb-1"><input type="checkbox" checked={!!sc.on} onChange={(e) => setScale({ ...sc, on: e.target.checked })} /> <b>Event point scaling</b> <span style={{ color: THEME.textMuted }}>(applies to weeks not yet played{played ? `; weeks 1 to ${played} keep the points they already earned` : ""})</span></label>
          <div className="text-xs" style={{ color: THEME.textMuted }}>Scale table: {sc.table ? `custom, ${sc.src}` : "built-in (measured over 300 runs per event for each event length)"}. {sc.table && <button className="underline" onClick={() => setScale({ ...sc, table: null, src: "built-in" })}>Reset to built-in</button>}</div>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs" style={{ color: THEME.textMuted }}>Runs per event</span>
        <Select value={runs} onChange={(v) => setRuns(+v)}>{[25, 50, 100, 200].map((n) => <option key={n} value={n}>{n}</option>)}</Select>
        <Btn kind="gold" disabled={busy} onClick={go}><Zap size={14} /> {busy ? `Simulating ${Math.round(prog * 100)}%` : "Run calibration report"}</Btn>
        {rep && !busy && <Btn onClick={() => setOpen(true)}>Reopen last report</Btn>}
      </div>
      {busy && <div className="mt-3 h-1.5 rounded" style={{ background: THEME.panel2 }}><div className="h-1.5 rounded" style={{ width: `${Math.round(prog * 100)}%`, background: THEME.gold }} /></div>}
      {rep && open && !busy && <CalibrationModal rep={rep} duration={dur} runs={runs} canApply={!!sc} onClose={() => setOpen(false)} onApply={() => { setScale({ ...(sc || defaultScaleSetting()), on: true, table: scaleTableFromReport(rep), src: `measured ${runs} runs per event, ${new Date().toLocaleDateString()}` }); setOpen(false); }} />}
    </Card>
  );
}


// ============================= DRAFT GRADES / WAIVERS / PREVIEWS / RECAP / STUDIO =============================
const gradeColor = (g) => (g[0] === "A" ? THEME.teal : g[0] === "B" ? THEME.gold : g[0] === "C" ? "#e8a24a" : THEME.red);
function GradeBadge({ g, big }) {
  return <span className="display inline-block text-center rounded" style={{ minWidth: big ? 56 : 38, padding: big ? "4px 10px" : "1px 6px", fontSize: big ? 30 : 16, color: gradeColor(g), border: `1px solid ${gradeColor(g)}`, background: gradeColor(g) + "18" }}>{g}</span>;
}
function DraftGradesView({ league }) {
  const [open, setOpen] = useState(null);
  const rows = useMemo(() => draftGrades(league), [league.draft.picks.length]);
  const st = league.results.length ? computeStandings(league) : null;
  const act = {}; if (st) st.forEach((r) => (act[r.id] = r));
  return (
    <Card title="Draft grades" pad={false} right={<span className="text-xs" style={{ color: THEME.textMuted }}>Grades weigh projected starter points, bench depth, value versus draft slot and franchise stacking.</span>}>
      <table className="w-full text-sm">
        <thead><tr style={{ background: THEME.panel2 }}><Th>#</Th><Th>Manager</Th><Th>Grade</Th><Th right>Starters / wk</Th><Th right>Depth / wk</Th><Th right>Pick value</Th><Th right>Most from one franchise</Th>{st && <Th right>Actual rank</Th>}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <React.Fragment key={r.id}>
              <tr onClick={() => setOpen(open === r.id ? null : r.id)} className="cursor-pointer" style={{ borderTop: `1px solid ${THEME.border}` }}>
                <td className="px-3 py-2 mono text-xs" style={{ color: THEME.textFaint }}>{r.rank}</td>
                <td className="px-3 py-2"><MgrTag league={league} id={r.id} /></td>
                <td className="px-3 py-2"><GradeBadge g={r.grade} /></td>
                <td className="px-3 py-2 text-right mono">{fp1(r.strength)}</td>
                <td className="px-3 py-2 text-right mono">{fp1(r.depth)}</td>
                <td className="px-3 py-2 text-right mono" style={{ color: r.value >= 0 ? THEME.teal : THEME.red }}>{r.value >= 0 ? "+" : ""}{fp1(r.value)}</td>
                <td className="px-3 py-2 text-right text-xs" style={{ color: r.stack >= 3 ? THEME.gold : THEME.textMuted }}>{r.stack} ({r.stackTeam})</td>
                {st && <td className="px-3 py-2 text-right mono">{act[r.id] ? `#${act[r.id].rank}` : ""}</td>}
              </tr>
              {open === r.id && (
                <tr><td colSpan={st ? 8 : 7} className="px-4 py-3" style={{ background: THEME.panel2 }}>
                  <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
                    <div className="text-sm">
                      <div className="mb-1" style={{ color: THEME.teal }}>Best pick: <b>{r.best.player}</b> at #{r.best.pick + 1} ({r.best.proj.toFixed(1)} projected, {r.best.val >= 0 ? "+" : ""}{r.best.val.toFixed(1)} vs slot)</div>
                      <div style={{ color: THEME.red }}>Biggest reach: <b>{r.worst.player}</b> at #{r.worst.pick + 1} ({r.worst.proj.toFixed(1)} projected, {r.worst.val.toFixed(1)} vs slot)</div>
                      {r.stack >= 3 && <div className="mt-1 text-xs" style={{ color: THEME.gold }}>{r.stack} players from {r.stackTeam} share a bye week and a schedule.</div>}
                    </div>
                    <div className="text-xs grid gap-x-4" style={{ gridTemplateColumns: "1fr 1fr" }}>{r.picks.map((p) => <div key={p.pick} className="flex justify-between py-0.5"><span><span className="mono mr-1" style={{ color: THEME.textFaint }}>{p.round}</span>{p.player}</span><span className="mono" style={{ color: THEME.textMuted }}>{p.proj.toFixed(1)}</span></div>)}</div>
                  </div>
                </td></tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
function GradesTab({ league }) { return <DraftGradesView league={league} />; }

function WinBar({ pa, a, b }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1"><span style={{ color: a }}>{Math.round(pa * 100)}%</span><span style={{ color: b }}>{Math.round((1 - pa) * 100)}%</span></div>
      <div className="flex rounded overflow-hidden" style={{ height: 8, background: THEME.border }}><div style={{ width: `${pa * 100}%`, background: a }} /><div style={{ width: `${(1 - pa) * 100}%`, background: b }} /></div>
    </div>
  );
}
function MatchupPreviews({ league, week, myMgr }) {
  const [open, setOpen] = useState(null);
  const ms = mgrMatchupsForWeek(league, week);
  const rows = useMemo(() => ms.map((m) => ({ m, pv: matchupPreview(league, m, week) })), [week, league.results.length, league.rosters, league.lineups]);
  if (!rows.length) return null;
  return (
    <Card title="Matchup previews" right={<span className="text-xs" style={{ color: THEME.textMuted }}>Projected league points from simulated averages, adjusted for each competitor's events this week and byes.</span>} pad={false}>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))" }}>
        {rows.map(({ m, pv }, i) => {
          const ca = league.managers[m.a].color, cb = league.managers[m.b].color, mine = m.a === myMgr || m.b === myMgr;
          return (
            <div key={i} className="px-4 py-3" style={{ borderBottom: `1px solid ${THEME.border}`, borderRight: `1px solid ${THEME.border}`, background: mine ? THEME.gold + "0d" : "transparent" }}>
              <div className="flex justify-between items-center mb-1"><span className="font-semibold"><MgrTag league={league} id={m.a} /></span><span className="mono text-lg" style={{ color: THEME.gold }}>{fp1(pv.A.total)}</span></div>
              <div className="flex justify-between items-center mb-2"><span className="font-semibold"><MgrTag league={league} id={m.b} /></span><span className="mono text-lg" style={{ color: THEME.gold }}>{fp1(pv.B.total)}</span></div>
              <WinBar pa={pv.pa} a={ca} b={cb} />
              <div className="text-xs mt-2" style={{ color: THEME.textMuted }}>{pv.edges.slice(0, 3).map((e, k) => <div key={k}>{e}</div>)}</div>
              <button className="text-xs mt-1" style={{ color: THEME.teal }} onClick={() => setOpen(open === i ? null : i)}>{open === i ? "Hide lineups" : "Show lineups"}</button>
              {open === i && (
                <div className="grid gap-3 mt-2" style={{ gridTemplateColumns: "1fr 1fr" }}>
                  {[pv.A, pv.B].map((X, k) => <div key={k} className="text-xs">{X.rows.map((r) => <div key={r.n} className="flex justify-between py-0.5"><span title={r.ev}><PName n={r.n} />{r.bye ? <b style={{ color: THEME.red }}> BYE</b> : null}</span><span className="mono" style={{ color: THEME.textMuted }}>{r.exp.toFixed(1)}</span></div>)}</div>)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function WaiversTab({ league, setLeague, myMgr }) {
  const [claimFor, setClaimFor] = useState(null), [dropPick, setDropPick] = useState(""), [msg, setMsg] = useState(""), [search, setSearch] = useState(""), [sort, setSort] = useState("proj");
  const W = league.waivers; const owned = ownedMap(league), stats = useMemo(() => seasonStats(league), [league.results.length]);
  if (!W) return (
    <Card title="Waiver wire"><div className="text-sm mb-3" style={{ color: THEME.textMuted }}>This league uses instant free-agent adds. Turn on waivers to use priority claims that are processed before each week is simulated.</div><Btn kind="gold" onClick={() => setLeague({ ...league, waivers: defaultWaivers(league) })}>Enable waivers</Btn></Card>
  );
  const mine = W.claims.filter((c) => c.mgr === myMgr), ros = league.rosters[myMgr], full = ros.length >= league.settings.rounds;
  const rows = POOL.filter((p) => owned[p.n] == null && (!search.trim() || p.n.toLowerCase().includes(search.trim().toLowerCase()))).map((p) => {
    const rec = league.results.slice(-3).map((r) => r.playerFp[p.n]).filter((v) => v != null);
    return { p, proj: pMean(p.n), hot: rec.length ? rec.reduce((a, b) => a + b, 0) / rec.length : null, season: stats.tot[p.n] || 0 };
  }).sort((a, b) => (sort === "hot" ? (b.hot == null ? -1 : b.hot) - (a.hot == null ? -1 : a.hot) : b.proj - a.proj)).slice(0, 60);
  const submit = () => { const r = submitClaim(league, myMgr, claimFor, dropPick || null); if (r.error) { setMsg(r.error); return; } setLeague(r.league); setClaimFor(null); setDropPick(""); setMsg(""); };
  const nextWeek = league.results.length + 1;
  return (
    <div>
      <div className="grid gap-4" style={{ gridTemplateColumns: "minmax(0,1.6fr) minmax(0,1fr)" }}>
        <Card title="Free agents" pad={false} right={<span className="text-xs" style={{ color: THEME.textMuted }}>Claiming for <b style={{ color: THEME.text }}>{league.managers[myMgr].name}</b></span>}>
          <div className="flex gap-2 p-3" style={{ borderBottom: `1px solid ${THEME.border}` }}>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" className="rounded px-3 py-1.5 text-sm flex-1" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}`, color: THEME.text }} />
            <Select value={sort} onChange={setSort}><option value="proj">Sort: Projection</option><option value="hot">Sort: Last 3 weeks</option></Select>
          </div>
          <div style={{ maxHeight: 520, overflowY: "auto" }}>
            <table className="w-full text-sm"><thead style={{ position: "sticky", top: 0, background: THEME.panel2 }}><tr><Th>Competitor</Th><Th>Franchise</Th><Th right>Proj</Th><Th right>L3 avg</Th><Th right>Season</Th><Th /></tr></thead>
              <tbody>{rows.map(({ p, proj, hot, season }) => (
                <tr key={p.n} style={{ borderTop: `1px solid ${THEME.border}` }}>
                  <td className="px-2 py-1.5 font-semibold"><PName n={p.n} /></td><td className="px-2 py-1.5 text-xs" style={{ color: THEME.textMuted }}>{p.team}</td>
                  <td className="px-2 py-1.5 text-right mono" style={{ color: THEME.gold }}>{proj.toFixed(1)}</td>
                  <td className="px-2 py-1.5 text-right mono">{hot == null ? "—" : fp1(hot)}</td>
                  <td className="px-2 py-1.5 text-right mono">{fp1(season)}</td>
                  <td className="px-2 py-1.5 text-right"><Btn small kind="teal" disabled={mine.some((c) => c.add === p.n)} onClick={() => { setClaimFor(p.n); setMsg(""); setDropPick(""); }}><UserPlus size={12} /> Claim</Btn></td>
                </tr>))}
                {!rows.length && <tr><td colSpan={6} className="p-6 text-center" style={{ color: THEME.textMuted }}>No free agents match.</td></tr>}
              </tbody></table>
          </div>
        </Card>
        <div>
          <Card title={`Your claims (processed before week ${nextWeek})`}>
            {mine.map((c, i) => (
              <div key={c.id} className="flex justify-between items-center text-sm py-1"><span><span className="mono text-xs mr-2" style={{ color: THEME.textFaint }}>{i + 1}</span>Add <b>{c.add}</b>{c.drop ? <span style={{ color: THEME.textMuted }}>, drop {c.drop}</span> : null}</span>
                <span className="flex gap-1"><Btn small onClick={() => setLeague(moveClaim(league, c.id, -1))}>↑</Btn><Btn small onClick={() => setLeague(moveClaim(league, c.id, 1))}>↓</Btn><Btn small onClick={() => setLeague(cancelClaim(league, c.id))}><X size={12} /></Btn></span></div>
            ))}
            {!mine.length && <div className="text-sm" style={{ color: THEME.textMuted }}>No pending claims. If two managers want the same player, the one higher in priority gets him. Up to {WAIVER_CAP} claims can succeed per week.</div>}
          </Card>
          <Card title="Waiver priority">
            <div className="text-xs mb-2" style={{ color: THEME.textMuted }}>First in line wins ties. A successful claim sends the manager to the back.</div>
            {W.priority.map((id, i) => <div key={id} className="flex items-center text-sm py-0.5"><span className="mono text-xs w-6" style={{ color: THEME.textFaint }}>{i + 1}</span><MgrTag league={league} id={id} />{W.claims.some((c) => c.mgr === id) && <span className="ml-2 text-[10px]" style={{ color: THEME.gold }}>{W.claims.filter((c) => c.mgr === id).length} pending</span>}</div>)}
          </Card>
          <Card title="Recent results">
            {[...W.log].reverse().slice(0, 14).map((x, i) => <div key={i} className="text-xs py-1" style={{ color: x.ok ? THEME.text : THEME.textMuted }}>Wk {x.week} · {league.managers[x.mgr].name}: {x.ok ? <b style={{ color: THEME.teal }}>claimed {x.add}</b> : <span>{x.add} failed ({x.why})</span>}{x.ok && x.drop ? `, dropped ${x.drop}` : ""}</div>)}
            {!W.log.length && <div className="text-sm" style={{ color: THEME.textMuted }}>Nothing processed yet.</div>}
          </Card>
        </div>
      </div>
      {claimFor && (
        <Modal title={`Claim ${claimFor}`} onClose={() => setClaimFor(null)}>
          <div className="text-sm mb-3">Claim for <b>{league.managers[myMgr].name}</b>, projected {pMean(claimFor).toFixed(1)} per week.{full ? " Your roster is full, so a drop is required." : ""}</div>
          <Select value={dropPick} onChange={setDropPick} style={{ width: "100%" }}><option value="">{full ? "Choose a competitor to drop" : "No drop (roster has room)"}</option>{ros.map((n) => <option key={n} value={n}>{n} ({pMean(n).toFixed(1)})</option>)}</Select>
          {msg && <div className="text-sm mt-2" style={{ color: THEME.red }}>{msg}</div>}
          <div className="mt-4 flex justify-end gap-2"><Btn onClick={() => setClaimFor(null)}>Cancel</Btn><Btn kind="gold" disabled={full && !dropPick} onClick={submit}>Submit claim</Btn></div>
        </Modal>
      )}
    </div>
  );
}

function RecapView({ league, week }) {
  const rc = useMemo(() => weekRecap(league, week), [week, league.results.length]);
  const [copied, setCopied] = useState("");
  if (!rc) return <div className="text-sm" style={{ color: THEME.textMuted }}>This week has not been played yet.</div>;
  const copy = () => { try { navigator.clipboard.writeText(rc.text).then(() => setCopied("Copied"), () => setCopied("Copy failed")); } catch (e) { setCopied("Copy failed"); } };
  return (
    <Card title={`Week ${rc.week} recap`} right={<Btn small onClick={copy}>{copied || "Copy as text"}</Btn>}>
      <div className="display text-2xl mb-4" style={{ color: THEME.gold }}>{rc.headline.toUpperCase()}</div>
      {rc.sections.filter((s) => s.items.length).map((s) => (
        <div key={s.h} className="mb-4"><div className="text-[11px] uppercase tracking-[0.2em] mb-1" style={{ color: THEME.textMuted }}>{s.h}</div>{s.items.map((it, i) => <div key={i} className="text-sm py-0.5">{it}</div>)}</div>
      ))}
    </Card>
  );
}
function RecapTab({ league }) {
  const played = league.results.length;
  const [week, setWeek] = useState(Math.max(0, played - 1));
  useEffect(() => { setWeek(Math.max(0, played - 1)); }, [played]);
  if (!played) return <Card title="Weekly recap"><div className="text-sm" style={{ color: THEME.textMuted }}>Sim a week to see its recap.</div></Card>;
  return (
    <div>
      <div className="flex items-center gap-2 mb-4"><Btn small disabled={week <= 0} onClick={() => setWeek(week - 1)}><ChevronLeft size={14} /></Btn><div className="display text-2xl px-2">WEEK {week + 1}</div><Btn small disabled={week >= played - 1} onClick={() => setWeek(week + 1)}><ChevronRight size={14} /></Btn></div>
      <RecapView league={league} week={week} />
    </div>
  );
}

function CountUp({ to, ms = 900 }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf, t0 = null; const step = (t) => { if (t0 == null) t0 = t; const k = Math.min(1, (t - t0) / ms); setV(to * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{fp1(v)}</>;
}
function StudioScreen({ league, onClose, onSim, busy }) {
  const played = league.results.length, total = seasonWeeks(league);
  const week = Math.max(0, played - 1), res = league.results[week];
  const panels = ["scores", "standings", "performers", "preview", "recap"].filter((p) => (p === "preview" ? played < total && mgrMatchupsForWeek(league, played).length > 0 : p === "recap" || p === "performers" ? !!res : true));
  const [idx, setIdx] = useState(0), [paused, setPaused] = useState(false), [tick, setTick] = useState(0);
  const cur = panels[idx % panels.length];
  useEffect(() => { setIdx(0); }, [played]);
  useEffect(() => { if (paused) return undefined; const t = setInterval(() => setIdx((i) => (i + 1) % panels.length), 14000); return () => clearInterval(t); }, [paused, panels.length]);
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") onClose(); else if (e.key === "ArrowRight") setIdx((i) => (i + 1) % panels.length); else if (e.key === "ArrowLeft") setIdx((i) => (i + panels.length - 1) % panels.length); else if (e.key === " ") { e.preventDefault(); setPaused((p) => !p); } };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [panels.length]);
  const owned = ownedMap(league), nm = (id) => league.managers[id];
  const st = computeStandings(league);
  const fs = () => { try { const el = document.documentElement; if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen(); } catch (e) { /* ignore */ } };
  const title = { scores: res ? `WEEK ${week + 1} FINAL` : "SEASON PREVIEW", standings: "STANDINGS", performers: "TOP PERFORMERS", preview: `WEEK ${played + 1} PREVIEW`, recap: `WEEK ${week + 1} RECAP` }[cur];
  let content = null;
  if (cur === "scores") {
    const ms = res ? res.matchups : mgrMatchupsForWeek(league, played).map((m) => ({ ...m, aPts: null, bPts: null }));
    content = (
      <div className="grid gap-5" style={{ height: "100%", gridAutoRows: "1fr", gridTemplateColumns: `repeat(${ms.length > 4 ? 3 : 2}, minmax(0,1fr))` }}>
        {ms.map((m, i) => { const aw = m.aPts != null && m.aPts > m.bPts, bw = m.aPts != null && m.bPts > m.aPts; return (
          <div key={i} className="rounded-xl px-6 py-4 flex flex-col justify-center" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
            {[[m.a, m.aPts, aw], [m.b, m.bPts, bw]].map(([id, pts, w]) => (
              <div key={id} className="flex items-center justify-between py-2"><span className="display" style={{ fontSize: 30, color: w ? THEME.text : THEME.textMuted }}><Dot color={nm(id).color} size={16} /> {nm(id).name.toUpperCase()}</span><span className="display" style={{ fontSize: 44, color: w ? THEME.gold : THEME.textMuted }}>{pts == null ? "—" : <CountUp to={pts} />}</span></div>
            ))}
          </div>); })}
      </div>
    );
  } else if (cur === "standings") {
    const top = st.slice(0, 12), max = Math.max(...top.map((r) => r.pf), 1);
    content = (
      <div className="grid gap-x-10" style={{ gridTemplateColumns: "1fr 1fr" }}>
        {top.map((r) => (
          <div key={r.id} className="flex items-center py-2" style={{ borderBottom: `1px solid ${THEME.border}`, opacity: r.rank > league.settings.playoffTeams ? 0.65 : 1 }}>
            <span className="display w-12" style={{ fontSize: 30, color: THEME.gold }}>{r.rank}</span>
            <span className="display flex-1" style={{ fontSize: 28 }}><Dot color={nm(r.id).color} size={14} /> {nm(r.id).name.toUpperCase()}</span>
            <span className="mono text-2xl mr-6">{r.w}-{r.l}{r.t ? `-${r.t}` : ""}</span><span className="mono text-xl w-28 text-right" style={{ color: THEME.textMuted }}>{fp1(r.pf)}</span>
          </div>))}
      </div>
    );
  } else if (cur === "performers") {
    const all = Object.entries(res.playerFp).map(([n, v]) => ({ n, v })).sort((a, b) => b.v - a.v).slice(0, 10);
    const evOf = {}; res.games.forEach((g) => Object.keys(g.summary.boxScore).forEach((n) => (evOf[n] = g.ev)));
    content = (
      <div>{all.map((x, i) => (
        <div key={x.n} className="flex items-center py-2" style={{ borderBottom: `1px solid ${THEME.border}` }}>
          <span className="display w-14" style={{ fontSize: 32, color: i === 0 ? THEME.gold : THEME.textMuted }}>{i + 1}</span>
          <span className="display flex-1" style={{ fontSize: 30 }}>{x.n.toUpperCase()}<span className="text-base ml-3" style={{ color: THEME.textMuted, fontFamily: "Oswald" }}>{evOf[x.n]}</span></span>
          <span className="text-xl mr-8" style={{ color: THEME.textMuted }}>{owned[x.n] != null ? nm(owned[x.n]).name : "Free agent"}</span>
          <span className="display" style={{ fontSize: 36, color: THEME.gold }}>{fp1(x.v)}</span>
        </div>))}</div>
    );
  } else if (cur === "preview") {
    const ms = mgrMatchupsForWeek(league, played);
    content = (
      <div className="grid gap-5" style={{ height: "100%", gridAutoRows: "1fr", gridTemplateColumns: `repeat(${ms.length > 4 ? 3 : 2}, minmax(0,1fr))` }}>
        {ms.map((m, i) => { const pv = matchupPreview(league, m, played); return (
          <div key={i} className="rounded-xl px-6 py-4 flex flex-col justify-center" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
            <div className="flex justify-between display" style={{ fontSize: 26 }}><span>{nm(m.a).name.toUpperCase()}</span><span style={{ color: THEME.gold }}>{fp1(pv.A.total)}</span></div>
            <div className="flex justify-between display mb-3" style={{ fontSize: 26 }}><span>{nm(m.b).name.toUpperCase()}</span><span style={{ color: THEME.gold }}>{fp1(pv.B.total)}</span></div>
            <WinBar pa={pv.pa} a={nm(m.a).color} b={nm(m.b).color} />
          </div>); })}
      </div>
    );
  } else if (cur === "recap") {
    const rc = weekRecap(league, week);
    content = rc ? (
      <div><div className="display mb-5" style={{ fontSize: 38, color: THEME.gold }}>{rc.headline.toUpperCase()}</div>
        {rc.sections.filter((s) => ["Matchups", "Players", "Standings"].includes(s.h)).flatMap((s) => s.items).slice(0, 7).map((it, i) => <div key={i} className="py-2" style={{ fontSize: 26, borderBottom: `1px solid ${THEME.border}` }}>{it}</div>)}</div>
    ) : null;
  }
  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ background: THEME.bg, color: THEME.text, fontFamily: "'Oswald', sans-serif" }}>
      <div className="flex items-center justify-between px-10 py-5" style={{ borderBottom: `3px solid ${THEME.gold}` }}>
        <div><div className="text-sm tracking-[0.3em]" style={{ color: THEME.textMuted }}>{league.settings.leagueName.toUpperCase()}</div><div className="display" style={{ fontSize: 54, lineHeight: 1 }}>{title}</div></div>
        <div className="display" style={{ fontSize: 28, color: THEME.gold }}>{played >= total ? "SEASON COMPLETE" : `WEEK ${Math.min(played + 1, total)} OF ${total}`}</div>
      </div>
      <div className="flex-1 overflow-hidden px-10 py-6" key={cur + played}>{content}</div>
      <div className="flex items-center justify-between px-10 py-3 text-sm" style={{ borderTop: `1px solid ${THEME.border}`, background: THEME.panel }}>
        <div className="flex gap-2 items-center">{panels.map((p, i) => <span key={p} className="rounded-full" style={{ width: 12, height: 12, background: i === idx % panels.length ? THEME.gold : THEME.border }} />)}<span className="ml-2" style={{ color: THEME.textMuted }}>{paused ? "Paused" : "Rotating every 14 seconds"} · arrows to change panel · space to pause · Esc to exit</span></div>
        <div className="flex gap-2">
          <Btn small onClick={() => setIdx((i) => (i + panels.length - 1) % panels.length)}><ChevronLeft size={14} /></Btn>
          <Btn small onClick={() => setPaused(!paused)}>{paused ? "Resume" : "Pause"}</Btn>
          <Btn small onClick={() => setIdx((i) => (i + 1) % panels.length)}><ChevronRight size={14} /></Btn>
          {league.phase === "season" && <Btn small kind="gold" disabled={busy} onClick={onSim}><Play size={13} /> {busy ? "Simulating..." : `Sim week ${played + 1}`}</Btn>}
          <Btn small onClick={fs}>Full screen</Btn>
          <Btn small kind="red" onClick={onClose}>Exit</Btn>
        </div>
      </div>
    </div>
  );
}


// ============================= EVENT GUIDE + PLAYER CARD =============================
const EVENT_INFO = {"Alliance Island":[57.7,40.7,5,141,14.5,7,5.4,28.8],"Battle Bots":[61.1,29.3,16,110,14.5,7,3.7,26.2],"Charades":[13.7,5.4,5.9,23.2,14.5,7,4.4,26.9],"Chess Boxing":[23.9,12.3,5.7,46.8,14.5,7,4.2,27.5],"Escape Room Gauntlet":[18.1,10.5,5.8,40.9,14.5,7,6.4,29.6],"Fashion Runway Showdown":[13.9,9.1,3.9,34.7,14.5,7,7,30.4],"Giant Jenga":[14.4,15.7,-10,39.4,12,11.2,-10,25.7],"Go-Kart Racing":[19.1,10.2,11,43.6,14.5,7,9,31.2],"Hot Dog Eating Contest":[13.7,5.2,8.5,25.8,14.5,7,7.2,31.2],"Ice Road Truckers":[53.1,6.2,46.9,59.6,14.5,7,2.6,25.5],"Iron Chef":[13.8,4.9,2.8,21.4,14.5,7,2.4,26.1],"Karaoke Showdown":[12.7,6.6,4,24.8,14.5,7,5.3,27.4],"Lego Masters Challenge":[12.4,8.7,3.6,33.2,14.5,7,7.6,31.2],"Master Builder Challenge":[14.9,9,4.5,36.4,14.5,7,6.5,31.1],"Mecha Arena":[29.4,24.6,2.9,74.1,14.5,7,7,27.2],"Mock Trial":[17.2,8.9,6.5,38.5,14.5,7,6.1,31.3],"Monopoly":[17.6,9.8,4.7,37.3,14.5,7,5.3,28.6],"Mousetrap":[17.9,9.6,5.9,37.1,14.5,7,5.8,28.5],"Naked & Afraid":[52.6,20.6,15.5,85.5,14.5,7,2.5,26.1],"Operation":[42.9,30,2.2,89.9,14.5,7,5.1,25.4],"Race to the Moon":[24.5,8,21.8,47.4,14.5,7,12.1,34.6],"Relay Race":[46.3,11,32,62,14.5,7,5,24.8],"Shark Tank":[20.1,7.3,6,29.5,14.5,7,2.5,23.9],"Talent Show Takedown":[13.8,9.1,3.9,34.9,14.5,7,7,30.6],"The Amazing Race":[28.1,20.2,7.1,72.2,14.5,7,7.2,29.8],"Train Heist":[17.7,8.4,6.9,37,14.5,7,5.5,30.7],"Wizard's Duel":[36,29,2.1,81.5,14.5,7,6.4,25.5],"Basketball":[50.6,21.6,18.1,88.2,14.5,7,3.8,26.8],"Battle of the Bands":[30.2,7.8,17.8,43,14.5,7,3,26.2],"Dance Off":[20.2,4.2,13.2,26.8,14.5,7,2.5,26],"Demolition Derby":[15.6,10.4,3.9,39,14.5,7,6.6,30.2],"Family Feud":[13.2,9.5,2.3,32.3,14.5,7,6.5,28.6],"Fear Factor":[12.1,17.3,-10,42,10.3,12.8,-10,26.6],"Global Guts":[19.1,6.2,11.6,32,14.5,7,6.1,28.9],"Haunted House Gauntlet":[22.6,10.2,3,42,14.5,7,2.5,28.2],"Heist Night":[22.9,10.9,7.2,42.6,14.5,7,4.4,27.2],"Ninja Warrior":[57.3,6.5,56.8,67.3,14.5,7,11.7,36.5],"Roast Battle":[9.7,7.4,-3,21,14.5,7,-3,24.1],"Saw":[23.6,12,7.3,50.7,14.5,7,5,30.3],"American Gladiators":[20.2,13,5.5,52.3,14.5,7,6.6,31.7],"Archery Tournament":[33.5,24.3,2.2,68.9,14.5,7,5.6,24.6],"Beach Volleyball":[19.4,7.4,8.1,32.2,14.5,7,3.6,26.6],"Beer Pong":[31.2,21.9,2.1,64,14.5,7,5.2,25],"Boxing/MMA Rumble":[70.5,47.4,31.3,164.8,14.5,7,8.7,28.5],"Carnival Games":[16.9,12,4.2,41.1,14.5,7,7.2,28.5],"Corn Hole":[94.1,29.9,47,144,14.5,7,3.2,26.3],"Dodgeball Blitz":[42.9,19.6,14,78,14.5,7,4.1,27.1],"Log Rolling Tournament":[24.9,20,2.1,68.1,14.5,7,6.7,29.5],"Olympic Figure Skating":[10.7,5.4,3.9,21.4,14.5,7,5.7,28.5],"Paintball Tournament":[28.7,15.8,5.4,55.4,14.5,7,4.2,26.3],"Space Battle":[30.5,20.2,4.3,66.5,14.5,7,5.4,27],"Spelling Bee":[14,6,5.2,25.3,14.5,7,4.1,27.7],"Sumo Tournament":[43.6,33.5,2,101.8,14.5,7,5.9,26.6],"The Floor Is Lava":[32.9,4.7,27.9,37.5,14.5,7,2.8,24.1],"Towering Inferno":[21.6,5.1,12,29,14.5,7,2.5,25.6],"Treasure Hunt":[19.5,10.1,5.6,41.3,14.5,7,4.9,29.7],"Trivia Titans":[7.6,4.9,2,17.4,14.5,7,6.4,28.6],"Underwater Search & Rescue":[16.8,8.3,5.1,31.6,14.5,7,4.7,26.9],"Wipeout":[35.1,5.2,31,45.2,14.5,7,6.6,32.5],"Arm Wrestling Tournament":[15.6,15.9,3,43,14.5,7,9,26.5],"Hollywood Squares":[5.8,6.6,1.8,22.8,14.5,7,10.3,32.4],"Kaiju Defense":[14.8,9.7,4.4,40.3,14.5,7,7.1,32.7],"Laser Tag":[12.6,7.8,2.1,27,14.5,7,5.1,27.4],"The Great Migration":[58.9,6,53.2,65,14.5,7,2.5,25.8],"Baseball":[5.4,6.1,2,20,14.5,7,10.6,31.2],"Fencing Tournament":[31,22.5,2.1,67,14.5,7,5.6,25.6],"Hide & Seek":[14.5,7,4.9,25.6,14.5,7,4.9,25.7],"Royal Rumble":[8.8,12,0,34,14.5,7,10.2,28.2],"Street Fighter Tournament":[29.9,24,1.9,62.3,14.5,7,6.5,23.9],"Track & Field Events":[10.9,7.5,2,20,14.5,7,6.3,22.9],"Weakest Link":[14.3,7.6,5.1,34.1,14.5,7,6.1,32.7],"Battle Royale":[19.4,13.3,2.4,44.4,14.5,7,6.1,27.3],"Capture the Flag":[27.2,29,2,87.7,14.5,7,8.4,29.2],"Cricket":[9.3,6.3,2,21.3,14.5,7,6.4,27.7],"Football":[21,11.7,6.8,43.3,14.5,7,6,27.8],"Gladiator Arena":[23.2,20.4,2.7,60.8,14.5,7,7.6,27.3],"Grand Prix Showdown":[53.4,19.2,29,88.3,14.5,7,5.6,27.2],"High Stakes Poker Night":[30.1,15,9.8,55.4,14.5,7,5,26.3],"Legends of the Hidden Temple":[6.4,7.9,1,29,14.5,7,9.8,34.3],"Prison Break":[33.2,12.2,15,51,14.5,7,3.7,24.9],"Siege Defense":[11.4,5.7,3.9,21.4,14.5,7,5.3,26.7],"Soccer":[10.4,6.6,2.1,22.8,14.5,7,5.7,27.6],"Squid Games":[32.7,24.9,2.2,77.1,14.5,7,5.9,27],"The Apprentice":[9.5,6,2.5,20.9,14.5,7,6.5,27.7],"Tug of War":[32.5,27,1.8,62.7,14.5,7,6.6,22.3],"Zombie Outbreak Containment":[10.5,8.3,1.9,25.7,14.5,7,7.4,27.2]};
const CHAR_BIOS = {"Scorpion King":["~35","A warrior king of the desert who bargained with dark powers and commands armies and the scorpion's sting."],"Osiris":["Ageless","Egyptian god of the dead and rebirth, judge of souls and ruler of the underworld."],"Anubis":["Ageless","Jackal-headed guardian of tombs who weighs hearts against the feather of truth."],"Imhotep":["~50","Architect, physician and high priest of ancient Egypt, remembered as a genius and later as a feared undead sorcerer."],"The Sphinx":["Ageless","Riddling guardian with a lion's body and a human face who destroys anyone who answers wrong."],"Cleopatra":["~39","Last active queen of Egypt, a brilliant ruler, linguist and master of persuasion."],"King Tut":["~19","The boy pharaoh whose golden tomb became the most famous in the world."],"Pharaoh Ramses II":["~90","Ramses the Great, the long-reigning warrior pharaoh who built monuments across the Nile."],"Ra":["Ageless","Sun god and king of the Egyptian gods, who sails the heavens each day and fights the serpent of night."],"Horus":["Ageless","Falcon-headed god of the sky and kingship, avenger of his father Osiris."],"Set":["Ageless","God of storms, deserts and chaos, the rival who murdered his own brother."],"Hercules":["~30","Demigod son of Zeus famed for twelve impossible labors and unmatched strength."],"Zeus":["Ageless","King of the Greek gods who rules the sky and hurls thunderbolts."],"Hades":["Ageless","Grim lord of the underworld who rules the dead with cold patience."],"Achilles":["~32","Greatest warrior of the Trojan War, nearly invincible except for one heel."],"Odysseus":["~45","The cunning king of Ithaca who survived a ten year voyage home from Troy."],"Perseus":["~25","Hero who beheaded Medusa and rescued Andromeda from a sea monster."],"Atlas":["Ageless","Titan condemned to hold up the sky on his shoulders forever."],"Apollo":["Ageless","God of the sun, music, prophecy and archery, the picture of Olympian perfection."],"Athena":["Ageless","Goddess of wisdom and strategic warfare, born fully armored from the head of Zeus."],"Ares":["Ageless","God of war who loves the chaos and bloodshed of battle."],"Poseidon":["Ageless","God of the sea, earthquakes and horses, who carries the mighty trident."],"Medusa":["Ageless","A gorgon with snakes for hair whose gaze turns onlookers to stone."],"Golem":["~500","A giant of clay brought to life by sacred words to protect its makers without question."],"Kraken":["Unknown","A colossal sea beast of Nordic legend that drags whole ships beneath the waves."],"Oni":["Unknown","A club-wielding horned ogre of Japanese folklore, huge, savage and fond of mischief."],"Centaur":["~40","A proud half-human, half-horse archer who runs with the speed of the plains."],"Minotaur":["Unknown","Bull-headed beast imprisoned in the Labyrinth of Crete, ferocious and relentless."],"Cyclopes":["Unknown","A one-eyed giant, a forge-working brute with tremendous strength."],"Yeti":["Unknown","The shaggy snowbeast of the Himalayas, strong, elusive and at home in the cold."],"Sasquatch":["Unknown","The shy giant of the Pacific Northwest forests, seen far more often than caught."],"Loch Ness Monster":["Unknown","A long-necked lake creature of the Scottish Highlands that hides in the deep."],"Mothman":["Unknown","A red-eyed winged cryptid said to appear before disasters, made famous in West Virginia."],"Paul Bunyan":["Ageless","A lumberjack giant of American tall tales who clears forests with his blue ox Babe."],"Pecos Bill":["~35","The legendary cowboy who rode a tornado and used a rattlesnake for a lasso."],"John Henry":["~35","The steel driving man who beat a steam drill in a race and died with his hammer in hand."],"Johnny Appleseed":["~70","Barefoot wanderer who planted apple orchards across the frontier."],"Annie Oakley":["~35","Sharpshooter of the Wild West shows, famous for never missing a shot."],"Davy Crockett":["~50","Frontiersman, congressman and legend who fell defending the Alamo."],"Calamity Jane":["~40","Rough-riding frontierswoman and scout, a tough survivor of the Old West."],"Wyatt Earp":["~40","Lawman of Tombstone, who stood in the gunfight at the O.K. Corral."],"Buffalo Bill Cody":["~55","Scout, bison hunter and showman who turned the Wild West into a traveling spectacle."],"Uncle Sam":["~60","The stern personification of the United States, always pointing straight at you."],"Rip Van Winkle":["~40","A Catskills villager who slept twenty years and woke to a changed world."],"Gandalf the White":["Ageless","A wizard returned from death with greater power, a guide and a fighter against Sauron."],"Aragorn":["~87","Ranger of the North and rightful heir to the throne of Gondor."],"Gimli":["~140","Axe-wielding dwarf of the Lonely Mountain, proud, stubborn and fearless."],"Legolas":["~2,900","Elven prince of Mirkwood and a deadly archer with unnatural grace."],"Sauron":["Ageless","The Dark Lord of Mordor who forged the One Ring to rule all others."],"Durin's Bane":["Ageless","A towering fire demon of the ancient world, the Balrog that sleeps beneath Moria."],"Smaug":["~200","The greatest dragon of his age, who hoards the gold of the Lonely Mountain."],"Tom Bombadil":["Ageless","An ancient, merry master of the Old Forest who the Ring itself cannot touch."],"Treebeard (Ent)":["~14,000","Eldest of the Ents, a slow and patient tree shepherd who stirs to wrath."],"Boromir":["~41","Steward's son of Gondor, a bold fighter torn by the pull of the Ring."],"Elrond":["~6,500","Half-elven lord of Rivendell, healer, scholar and veteran of ages of war."],"King Arthur":["~40","The once and future king who drew Excalibur and founded the Round Table."],"Merlin":["Unknown","The wizard and royal advisor to Camelot, who sees the future and bends magic to his will."],"Mr Hyde":["~40","The savage, ruthless alter ego unleashed by Dr. Jekyll's experiments."],"Gilgamesh":["~120","The mighty two-thirds divine king of Uruk who searched the world for immortality."],"Dorian Gray":["~20 in appearance","A handsome Londoner whose portrait ages while he stays young and corrupt."],"Robin Hood":["~30","Outlaw archer of Sherwood Forest who robs the rich to help the poor."],"Don Quixote":["~50","A gentleman knight-errant who tilts at windmills and fights imaginary giants."],"Sherlock Holmes":["~40","The world's greatest consulting detective, powered by observation and logic."],"James Bond":["~40","British secret agent with a license to kill and an unbroken streak of narrow escapes."],"Beowulf":["~50","Geatish hero who slew Grendel, Grendel's mother and a dragon."],"Van Helsing":["~45","Obsessive vampire hunter and scholar who has devoted his life to destroying Dracula."],"Harry Potter":["~17","The Boy Who Lived, a wizard who survived Voldemort and fought him to the end."],"Hermione Granger":["~17","The brightest witch of her age, a ruthless planner and a loyal friend."],"Rubeus Hagrid":["~60","Half-giant gamekeeper of Hogwarts with a soft spot for dangerous creatures."],"Albus Dumbledore":["~115","Headmaster of Hogwarts and the greatest wizard of his time."],"Sirius Black":["~36","Harry's godfather, a wrongly jailed wizard and a fierce, loyal duelist."],"Ron Weasley":["~17","Harry's best friend, a brave strategist who plays wizard chess like a general."],"Severus Snape":["~38","A brooding potions master and double agent whose loyalties stay hidden to the end."],"Dobby":["Unknown","A free house elf with powerful magic and an enormous heart."],"Mad-Eye Moody":["~60","A scarred, paranoid Auror with a magical eye who trusts nobody."],"Newt Scamander":["~35","A gentle magizoologist who travels with a case full of fantastic beasts."],"Lord Voldemort":["~71","The Dark Lord, a murderous wizard who split his soul to avoid death."],"Big Bad Wolf":["Unknown","The notorious huffer and puffer of fairy tales, hungry and deceptive."],"Shrek":["~30","A grumpy ogre who just wants his swamp back and ends up a hero."],"Pied Piper":["~35","A mysterious piper who leads away rats, and children, with enchanted music."],"Puss in Boots":["~9 lives","A dashing swordfighting cat with a silver tongue and endless swagger."],"Rumpelstiltskin":["Unknown","A scheming little imp who spins straw into gold in exchange for the unexpected."],"Jack Frost":["Ageless","A mischievous winter spirit who paints windows with ice and nips at noses."],"Mother Goose":["Ageless","The storyteller of nursery rhymes, wise and unflappable with her gander."],"Pinocchio":["Unknown","A wooden puppet who dreams of becoming a real boy, as long as his nose stays short."],"Thumbelina":["~16","A tiny girl born from a flower, quick and brave in a world of giants."],"The Ugly Duckling":["~2","An outcast duckling who grows into a graceful swan."],"The Gingerbread Man":["Unknown","A fast-running cookie who taunts everyone with 'catch me if you can'."],"Batman":["~35","Gotham's Dark Knight, a master detective and martial artist with no superpowers but endless preparation."],"Superman":["~35","The Man of Steel from Krypton, who flies, hits like a freight train and never gives up."],"Wonder woman":["Ageless","Amazon princess Diana, warrior ambassador armed with the Lasso of Truth."],"Green Lantern":["~30","A ring bearer of the Green Lantern Corps who builds anything he can imagine."],"Aquaman":["~35","King of Atlantis who commands the seas and everything that lives in them."],"Martian Manhunter":["Unknown","The last Martian, a shapeshifting, telepathic powerhouse who is vulnerable only to fire."],"Apache Chief":["~30","A Super Friends hero who grows to enormous size at will."],"Plastic Man":["~35","A stretchy, shapeshifting former crook turned crimefighting jokester."],"Cyborg":["~25","A hero rebuilt with cutting-edge technology who can interface with any machine."],"The Flash":["~30","The fastest man alive, who taps the Speed Force to run past light."],"Shazaam":["Unknown","A young hero who shouts a magic word to become a lightning-powered champion."],"Joker":["Unknown","Gotham's Clown Prince of Crime, an unpredictable agent of chaos."],"Bane":["~35","A hulking mercenary who broke the Bat with venom-fueled strength and strategy."],"Penguin":["~45","Umbrella-toting crime boss of Gotham's underworld."],"Catwoman":["~30","A cunning cat burglar who lives between heroism and thievery."],"Riddler":["~35","A genius obsessed with proving he is smarter than everyone and leaving clues."],"Poison Ivy":["~30","An eco-terrorist botanist with plant control and toxic kisses."],"Mr. Freeze":["Unknown","A cryogenics scientist in a sub-zero suit, driven by love for his lost wife."],"Scarecrow":["~40","A fear-toxin chemist who turns people's terrors against them."],"Two-Face":["~40","A former district attorney whose life is decided by the flip of a coin."],"Harley Quinn":["~30","A former psychiatrist turned unhinged, acrobatic sidekick with a mallet."],"Clayface":["Unknown","A shapeshifting mud monster who can take any form."],"Lex Luthor":["~40","A billionaire scientist who hates Superman and schemes to rule Metropolis."],"Brainiac":["Ageless","A cold alien intelligence that collects planets and the knowledge they hold."],"Darkseid":["Ageless","Tyrant of Apokolips, who seeks the Anti-Life Equation to rule all minds."],"Deathstroke":["~45","A genius mercenary with enhanced strength and reflexes, the best assassin alive."],"Sinestro":["Unknown","A former Green Lantern who wields yellow fear-powered rings."],"Killer Croc":["Unknown","A reptilian brute with a taste for flesh and nearly impenetrable hide."],"Doomsday":["Unknown","A bone-spiked engine of destruction who killed Superman once."],"Lobo":["Unknown","The hard-drinking, hard-fighting interstellar bounty hunter called the Main Man."],"Gorilla Grodd":["Unknown","A hyper-intelligent telepathic ape bent on conquering mankind."],"Professor Zoom":["Unknown","The Reverse-Flash, a time-traveling speedster obsessed with destroying the Flash."],"General Zod":["~50","A Kryptonian military commander with Superman's powers and no mercy."],"Green Arrow":["~35","Billionaire archer Oliver Queen, a trick-arrow marksman who fights for the little guy."],"The Atom":["~35","A scientist who shrinks to subatomic size while keeping his full strength."],"Constantine":["~40","A chain-smoking occult detective who survives on wits, lies and dark magic."],"Deadshot":["~40","A hired gun who never misses a target."],"Doctor Fate":["Ageless","A sorcerer wearing the helmet of the Lord of Order, a master of mystic forces."],"Black Adam":["Ageless","An ancient Egyptian champion with the powers of the gods and a short temper."],"Hawkman":["Ageless","A reincarnated warrior with wings and a mace made of Nth metal."],"Swamp Thing":["Unknown","A plant elemental guardian of the Green who protects the earth."],"Nightwing":["~28","Dick Grayson, the first Robin grown up into a nimble acrobat and fighter."],"Supergirl":["~18","Superman's cousin Kara, the last daughter of Krypton with equal power."],"King Shark":["Unknown","A hulking man-eating hybrid with a shark's jaws and savage strength."],"Captain America":["~105 (looks 30)","Steve Rogers, a World War II super soldier and shield-slinging leader of the Avengers."],"Ironman":["~48","Billionaire inventor Tony Stark in a flying powered armor of his own design."],"Thor":["~1,500","Asgardian god of thunder who wields the mighty hammer Mjolnir."],"Black Widow":["~35","Natasha Romanoff, a master spy and hand-to-hand assassin turned Avenger."],"Hawkeye":["~40","Clint Barton, an Avenger whose trick arrows almost never miss."],"The Incredible Hulk":["~45","Dr. Bruce Banner's gamma-fueled alter ego, who grows stronger the angrier he gets."],"Spiderman":["~20","Peter Parker, a wall-crawling teen hero with spider sense and quick wit."],"Dr. Strange":["~45","Former surgeon turned Sorcerer Supreme who guards Earth against magical threats."],"Black Panther":["~35","T'Challa, king of Wakanda, a vibranium-suited warrior and brilliant strategist."],"Ant-man":["~40","Scott Lang, a thief turned hero who shrinks to insect size or grows giant."],"Vision":["~3","A synthetic android with an Infinity Stone in his forehead and a calm, philosophical mind."],"Professor Xavier":["~70","The world's most powerful telepath and founder of the X-Men."],"Wolverine":["~200","Logan, a mutant with healing, retractable claws and a nearly unbreakable adamantium skeleton."],"Beast (Hank McCoy)":["~40","A brilliant blue-furred scientist with ape-like agility and strength."],"Cyclops":["~35","Scott Summers, the field leader of the X-Men, who fires destructive optic blasts."],"Jean Grey":["~35","A telepathic and telekinetic mutant tied to the cosmic Phoenix Force."],"Storm":["~35","Ororo Munroe, a mutant who commands weather and lightning."],"Colossus":["~30","Russian mutant who turns his skin into organic steel."],"Rogue":["~28","A mutant who absorbs powers and memories on skin contact."],"Nightcrawler":["~30","A blue, fuzzy, teleporting swashbuckler and devout gentle soul."],"Gambit":["~35","A Cajun thief who charges objects with kinetic energy and throws them."],"Deadpool":["~35","The Merc with a Mouth, a regenerating mercenary who knows he's in a story."],"Ghost Rider":["~30","A stunt rider bound to a spirit of vengeance, with a flaming skull and hellfire chain."],"Daredevil":["~35","Blind lawyer Matt Murdock, whose heightened senses make him a deadly street fighter."],"Silver Surfer":["Ageless","A herald of Galactus who rides the cosmos on a board with the Power Cosmic."],"Punisher":["~45","Frank Castle, a vigilante marine hunting criminals with an arsenal."],"Star-Lord":["~35","Peter Quill, a half-celestial outlaw who leads the Guardians of the Galaxy."],"Groot":["Unknown","A towering tree creature who only says three words but fights with fierce loyalty."],"Rocket Raccoon":["Unknown","A genetically engineered raccoon, a weapons expert and sharp-tongued pilot."],"Mr. Fantastic":["~45","Reed Richards, a genius whose body stretches like rubber."],"Human Torch":["~25","Johnny Storm, a hot-headed hero who bursts into flame and flies."],"Thing (Ben Grimm)":["~45","A rock-skinned brawler with enormous strength and a big heart."],"Invisible Woman":["~35","Sue Storm, who turns invisible and projects force fields."],"Dr. Doom":["~45","The armored monarch of Latveria, a genius sorcerer-scientist and Reed Richards' nemesis."],"Thanos":["~1,000","The Mad Titan who sought the Infinity Stones to wipe out half of all life."],"Ultron":["~3","A rogue artificial intelligence that decided humanity must go."],"Magneto":["~85","Master of magnetism who fights for mutant supremacy."],"Venom":["~35","A symbiote bonded with a host, a vicious web-slinging brute."],"Loki":["~1,000","Asgardian god of mischief, a trickster with illusion and cunning."],"Apocalypse":["~5,000","The first mutant, who believes only the strong deserve to survive."],"Juggernaut":["~45","An unstoppable mystic-powered man who bulldozes anything in his path."],"Dr. Octopus":["~50","A brilliant scientist fused with four mechanical tentacles."],"Winter Soldier":["~106 (looks 35)","Bucky Barnes, a brainwashed super assassin with a metal arm."],"Scarlet Witch":["~30","Wanda Maximoff, a reality-warping sorceress with chaos magic."],"Mickey Mouse":["~95","The cheerful face of Disney, a brave, optimistic mouse in red shorts."],"The Genie":["~10,000","A blue, shapeshifting wish-granter with cosmic powers and an itty-bitty living space."],"Elsa":["~21","Queen of Arendelle, who commands ice and snow."],"Maui":["~1,000","A shape-shifting demigod with a magic fishhook and heaps of ego."],"Simba":["~8","A lion who returned to reclaim Pride Rock as king."],"Stitch":["Unknown","Experiment 626, a tiny blue alien with chaos in his heart and ohana on his mind."],"Mulan":["~16","A young woman who took her father's place in the army and saved China."],"Wreck-it Ralph":["~35","An arcade game villain who wants to be a hero, with giant fists to match."],"Peter Pan":["Never grows up","The boy who won't grow up, a flying leader of the Lost Boys in Neverland."],"Beast":["~25","A prince cursed into a ferocious beast until he learns to love."],"Tarzan":["~25","A man raised by apes who swings through the jungle and fights with savage agility."],"Goku":["~40","A Saiyan raised on Earth, the world's greatest martial artist, who loves a good fight."],"Vegeta":["~45","Prince of the Saiyans, proud, rival and sometimes ally of Goku."],"Gohan":["~20","Goku's scholarly son, whose hidden power rises when his loved ones are threatened."],"Piccolo":["~40","A Namekian warrior, once a villain, now Gohan's mentor and protector of Earth."],"Frieza":["~70","A cruel galactic tyrant who destroyed the Saiyans' homeworld."],"Trunks":["~20","A sword-swinging half-Saiyan from the future who trains to beat the androids."],"Krillin":["~40","The bravest and strongest human on Earth, Goku's lifelong friend."],"Majin Buu":["~5,000,000","A pink, rubbery, candy-loving monster with a childlike mind and terrifying power."],"Cell":["~1","A bio-android assembled from the best fighters' cells, who absorbs people to become perfect."],"Android 18":["~30","A cyborg with infinite energy and steady nerves, later Krillin's wife."],"Tien Shinhan":["~40","A three-eyed martial artist who gave up villainy for honor."],"Bugs Bunny":["~85","A carrot-chewing, wise-cracking rabbit who always outsmarts his opponents."],"Daffy Duck":["~85","A greedy, zany black duck whose schemes usually backfire."],"Porky Pig":["~90","A stuttering, kindhearted pig who closes every show."],"Foghorn Leghorn":["~75","A loud Southern rooster who loves to tease the barnyard dog."],"Wile E. Coyote":["~75","A super genius who orders Acme gadgets that always blow up on him."],"Roadrunner":["~75","A lightning-fast desert bird that says beep beep and never gets caught."],"Yosemite Sam":["~75","A pint-sized, hot-tempered outlaw with two six-shooters."],"Marvin the Martian":["~70","A Martian invader with a space helmet and an Illudium Q-36 explosive space modulator."],"Tasmanian Devil":["~70","A spinning, snarling whirlwind with an insatiable appetite."],"Elmer Fudd":["~85","A hapless hunter in pursuit of wabbits."],"Speedy Gonzales":["~70","The fastest mouse in all Mexico."],"Kung Fu Panda (Po)":["~25","A noodle-loving panda who became the Dragon Warrior through sheer heart."],"Popeye":["~50","A sailor who gets super strength from spinach."],"He-Man":["~25","Prince Adam, who raises his sword and becomes the most powerful man in the universe."],"Inspector Gadget":["~45","A bumbling cyborg detective with a gadget for every situation."],"Mighty Mouse":["~80","A caped rodent superhero who arrives to save the day."],"Kim Possible":["~16","A teen secret agent who handles global crises between cheerleading practice."],"Leonardo":["~16","The disciplined, katana-wielding leader of the Teenage Mutant Ninja Turtles."],"Michelangelo":["~16","The fun-loving, nunchuck-twirling turtle who loves pizza."],"Donatello":["~16","The brainy turtle who builds gadgets and fights with a bo staff."],"Raphael":["~16","The tough, hot-headed turtle who fights with twin sai."],"Captain Planet":["Ageless","An eco-hero summoned by the Planeteers to fight pollution."],"Count Dracula":["~500","The immortal vampire lord of Transylvania with a hypnotic gaze."],"Frankenstein's Monster":["Unknown","A stitched together creature of enormous strength and tragic loneliness."],"The Headless Horseman":["Unknown","A spectral Hessian rider who hurls a flaming pumpkin and haunts Sleepy Hollow."],"Stay Puft Marshmallow Man":["Unknown","A skyscraper-sized, sailor-hatted marshmallow mascot who goes on a rampage."],"Pennywise":["Unknown","A shape-shifting clown who feeds on fear in the town of Derry."],"Freddy Krueger":["Unknown","A razor-gloved dream stalker who murders teens in their sleep."],"Jason Voorhees":["Unknown","A relentless hockey-masked killer who stalks Crystal Lake."],"Godzilla":["~70,000","The atomic breathing king of the monsters, a city-sized beast."],"King Kong":["Unknown","A giant ape from Skull Island, strong enough to fight dinosaurs."],"Wolf-man":["~35","A man cursed to become a ferocious werewolf under the full moon."],"Beetlejuice":["Unknown","A fast-talking bio-exorcist ghost who loves to cause chaos."],"The Undertaker":["~57","The Deadman, a towering, dark-gimmick WWE legend with an unbeaten WrestleMania streak."],"John Cena":["~49","The 'Never Give Up' superstar, a multi-time world champion and top-flight showman."],"Hulk Hogan":["~73","Hulkamania's face, a legendary hero in a red and yellow bandana."],"Andre the Giant":["~46","The Eighth Wonder of the World, a 7-foot-4 giant who was nearly unbeatable."],"The Ultimate Warrior":["~54","A face-painted, rope-shaking powerhouse who ran full speed to the ring."],"Ric Flair":["~77","The Nature Boy, a flashy, 16-time world champion who woos and cheats."],"Stone Cold Steve Austin":["~61","A foul-mouthed, beer-drinking rebel who stunned his way to the top."],"The Rock":["~54","The Great One, a charismatic People's Champion with the People's Elbow."],"Macho Man Randy Savage":["~58","A raspy-voiced, sunglasses-wearing high flyer known for the flying elbow drop."],"Triple H":["~57","The Game, a calculating, cerebral leader of D-Generation X."],"Kane":["~59","The Big Red Machine, a masked monster brother of the Undertaker."],"Indiana Jones":["~45","An archaeology professor who dodges traps and Nazis with a whip and fedora."],"Neo":["~30","The One, a hacker who can bend the rules of the Matrix."],"Leonidas":["~45","The Spartan king who held the pass at Thermopylae with just 300 men."],"Falcor":["Unknown","A giant, furry, friendly luck dragon who flies through the Nothing."],"Rocky Balboa":["~35","A Philadelphia underdog boxer who took on the champ and went the distance."],"Rambo":["~40","John Rambo, a haunted Green Beret and one-man army."],"Zorro":["~35","A masked swordsman who carves a Z and defends the poor of California."],"Forrest Gump":["~40","A kind, simple-minded man who sprints through history by accident and heart."],"Beatrix Kiddo":["~35","The Bride, a lethal assassin on a katana-fueled revenge mission."],"John Wick":["~45","A legendary hitman who comes out of retirement with deadly efficiency."],"William Wallace":["~35","A Scottish rebel who led a charge for freedom against the English."],"Ronald McDonald":["~60","A red-wigged clown with a ravenous cheeseburger obsession."],"Burger King":["~60","A silent, plastic-masked monarch of the flame-broiled burger."],"Energizer Bunny":["~35","A sunglasses-wearing drummer bunny who keeps going and going."],"Jolly Green Giant":["~90","A towering vegetable farmer who says 'ho ho ho'."],"Kool-Aid Man":["~50","A giant pitcher of juice who bursts through walls shouting 'Oh yeah!'."],"Lucky the Leprechaun":["Unknown","A cereal-hunting leprechaun who guards a bowl of marshmallow charms."],"Tony the Tiger":["~70","A frosted flakes mascot who proclaims that cereal is grrreat."],"Mr. Clean":["~65","A bald, muscular, earring-wearing cleaner who scours any mess."],"GEICO Gecko":["~25","A small, British-accented lizard who saves you money."],"Mr. Peanut":["~110","A monocle and top-hat-wearing gentleman legume."],"Chester Cheetah":["~35","A cool, sunglasses-wearing cheetah who loves cheese puffs."],"Xenomorph":["Unknown","A perfect organism with acid blood and an inner jaw."],"Predator":["Unknown","A cloaked alien hunter who collects trophies from worthy prey."],"E.T.":["Unknown","A gentle alien botanist who just wants to phone home."],"Dalek":["Unknown","A mutant inside a tank-like armor who screams 'Exterminate!'."],"Alf":["~230","A wise-cracking, cat-hungry alien from Melmac who lives in the Tanner house."],"Na'vi":["Unknown","A tall blue warrior of Pandora connected to nature and an animal bond."],"Zoidberg":["Unknown","A clawed, lobster-like doctor from Futurama who is always hungry."],"Invader Zim":["Unknown","An overconfident, incompetent alien invader who plots against Earth."],"Ben 10":["~10","A kid with an Omnitrix who turns into powerful aliens."],"Cthulhu":["Ageless","A tentacled cosmic horror sleeping in sunken R'lyeh."],"Blue Meanie":["Unknown","A music-hating invader from Pepperland who rains blue destruction."],"Darth Vader":["~45","A fallen Jedi turned cybernetic Sith Lord who serves the Emperor."],"Yoda":["~900","A tiny, wise Jedi master who fights with surprising agility."],"Luke Skywalker":["~25","A farm boy who became a Jedi knight and fought for the Rebellion."],"Han Solo":["~32","A cocky smuggler and pilot of the Millennium Falcon."],"Chewbacca":["~200","A loyal, towering Wookiee who pulls arms from sockets when angry."],"Obi-Wan Kenobi":["~57","A patient Jedi master who mentors a young Skywalker."],"Mace Windu":["~53","A stern member of the Jedi council who wields a purple lightsaber."],"Boba Fett":["~35","A Mandalorian armored bounty hunter with a jetpack."],"Jar Jar Binks":["~35","A clumsy, long-eared Gungan who accidentally becomes a hero."],"General Grievous":["Unknown","A cybernetic general with four lightsabers who hunts Jedi."],"Kylo Ren":["~30","A conflicted Force user with a crossguard saber, drawn to the dark side."],"Captain Jean-Luc Picard":["~65","Commanding officer of the Enterprise-D, a diplomat and scholar."],"Spock":["~35","A half-Vulcan science officer who relies on logic over emotion."],"Benjamin Sisko":["~45","Commander of Deep Space Nine and the Emissary of the Prophets."],"Captain James T. Kirk":["~35","A bold starship captain who breaks the rules and wins."],"Worf":["~35","A Klingon officer in Starfleet, a fierce warrior with a strong sense of honor."],"Data":["~30","An android officer who longs to be human."],"Odo":["Unknown","A shapeshifting security chief of Deep Space Nine."],"Seven of Nine":["~35","A former Borg drone who regained her humanity."],"Leonard \"Bones\" McCoy":["~40","A gruff, compassionate doctor aboard the Enterprise."],"Montgomery \"Scotty\" Scott":["~45","A miracle-working chief engineer who can fix any ship."],"Kang":["~60","A scheming Klingon warlord who fights with duty and pride."],"T-800":["Unknown","A relentless cyborg assassin with a living tissue exterior."],"Iron Giant":["Unknown","A gentle giant robot who chooses to be a hero."],"T-1000":["Unknown","A liquid-metal terminator that mimics anything it touches."],"Robo-Cop":["Unknown","A cybernetic Detroit police officer who serves the public trust."],"Megazord":["Unknown","A giant fighting machine assembled by teen rangers."],"Megatron":["Unknown","The ruthless leader of the Decepticons, who turns into a cannon."],"Optimus Prime":["Unknown","The noble leader of the Autobots, who turns into a truck."],"Bender Bending Rodriguez":["Unknown","A beer-fueled, cigar-smoking, robot whose favorite hobby is bending."],"Voltron":["Unknown","A giant combined robot formed from five lion mechs."],"Baymax":["Unknown","A soft, inflatable healthcare robot who defends his friends."],"Mega Man":["Unknown","A blue combat robot who copies the abilities of defeated enemies."],"Link":["~17","A hero in green, wielder of the Master Sword."],"Princess Zelda":["~17","The princess of Hyrule, holder of the Triforce of Wisdom."],"Donkey Kong":["Unknown","A barrel-throwing, tie-wearing gorilla with huge fists."],"Diddy Kong":["Unknown","A fast, peanut-popping monkey sidekick with a jetpack."],"Star Fox":["~25","Fox McCloud, a pilot who leads a team of mercenary starfighters."],"Little Mac":["~17","A small but fierce boxer who climbs the ranks of the circuit."],"Laura Croft":["~30","An adventurer and tomb raider with a pair of pistols."],"Earthworm Jim":["Unknown","A worm in a super suit who battles evil with a plasma blaster."],"Master Chief":["~40","A super soldier Spartan fighting an alien Covenant."],"Kratos":["Unknown","The Ghost of Sparta, a god-slaying warrior."],"Crash Bandicoot":["Unknown","A spinning, wumpa-fruit-loving marsupial."],"Mario Mario":["~35","A mustachioed plumber and hero of the Mushroom Kingdom."],"Luigi Mario":["~35","Mario's taller, cowardly, but brave-when-needed brother."],"Captain Toad":["Unknown","A mushroom explorer with a headlamp and a backpack."],"Princess Peach":["~25","The ruler of the Mushroom Kingdom who frequently needs rescuing and sometimes fights."],"Daisy":["~25","Princess of Sarasaland, a spunky, athletic friend."],"Yoshi":["Unknown","A friendly dinosaur who eats enemies and lays eggs."],"Bowser":["Unknown","King of the Koopas, a fire-breathing, spiky turtle tyrant."],"Bowser Jr.":["~8","The Koopa prince with a paintbrush and a clown car."],"Wario":["~35","A greedy, garlic-loving rival of Mario."],"Waluigi":["~35","A lanky, scheming rival of Luigi."],"Rosalina":["Unknown","A guardian of the cosmos who travels with her Lumas."],"Pikachu":["Unknown","An electric mouse and partner who shocks opponents."],"Charizard":["Unknown","A fire-breathing, winged dragon Pokemon."],"Mewtwo":["Unknown","A genetically engineered psychic Pokemon of overwhelming power."],"Greninja":["Unknown","A ninja frog Pokemon with water shuriken."],"Squirtle":["Unknown","A small turtle Pokemon with a water cannon."],"Mr. Mime":["Unknown","A mime Pokemon who creates invisible barriers."],"Jigglypuff":["Unknown","A singing Pokemon whose lullaby puts everyone to sleep."],"Lucario":["Unknown","An aura-sensing, fighting-type Pokemon."],"Hawlucha":["Unknown","A masked wrestling Pokemon who flies from the top rope."],"Eevee":["Unknown","An adaptable fox Pokemon who can evolve into many forms."],"Machamp":["Unknown","A four-armed fighting Pokemon of immense strength."],"Kirby":["Unknown","A round pink hero who inhales enemies and copies their abilities."],"Banjo & Kazooie":["Unknown","A bear and bird duo who work together on adventures."],"Cloud Strife":["~21","A former SOLDIER with a giant Buster Sword."],"Samus":["~28","A bounty hunter in a power suit who fights space pirates."],"Minecraft Steve":["Unknown","A blocky miner and crafter who builds anything."],"Ness":["~13","A boy with psychic powers and a baseball bat."],"Pac-Man":["Unknown","A round yellow arcade icon who eats pellets and ghosts."],"Sora":["~15","A keyblade wielder who fights darkness across worlds."],"Solid Snake":["~40","A legendary infiltrator who uses stealth and a cardboard box."],"Captain Falcon":["~35","A F-Zero racer and bounty hunter with a flaming punch."],"Sephiroth":["~30","A legendary soldier turned villain with a very long sword."]};
let OPEN_CARD = null;
const ATTR_LABELS = [["st", "Strength"], ["co", "Constitution"], ["dx", "Dexterity"], ["wi", "Wisdom"], ["it", "Intelligence"], ["ch", "Charisma"], ["at", "Attack"], ["rg", "Range"], ["rn", "Run"], ["lk", "Luck"]];
const WEIGHT_LABELS = { str: "Strength", con: "Constitution", dex: "Dexterity", wis: "Wisdom", int: "Intelligence", cha: "Charisma", lck: "Luck" };
const ARCH_TEXT = {
  round: "Played in rounds. Every round each competitor attempts the event's actions, and points are scored for what they accomplish.",
  duel: "Head-to-head duels. Competitors from the two franchises are paired off and face each other, with bonus points for winning.",
  race: "A race or run. Competitors progress through stages, scoring for obstacles cleared and finishing position.",
  battlefield: "A battlefield. Everyone is in the arena at once and scores for hits, eliminations and surviving to the end.",
  boxscore: "A box score game. Competitors accumulate stat lines over the whole event, like a real sports game."
};
function fmtHeight(p) { const i = p.hi; return i >= 240 ? `${(i / 12).toFixed(0)} ft` : `${Math.floor(i / 12)}'${i % 12}"`; }
function fmtWeight(p) { return p.w >= 4000 ? `${(p.w / 2000).toFixed(1)} tons` : `${p.w.toLocaleString()} lb`; }
function PName({ n, style, className }) {
  return <button type="button" className={className} title="View player card" onClick={(e) => { e.stopPropagation(); OPEN_CARD && OPEN_CARD(n); }} style={{ background: "none", border: "none", padding: 0, color: "inherit", font: "inherit", fontWeight: "inherit", cursor: "pointer", textAlign: "left", textDecoration: "underline dotted", textUnderlineOffset: 3, ...style }}>{n}</button>;
}
function playerLog(league, n) {
  const out = [];
  league.results.forEach((r) => r.games.forEach((g) => { const b = g.summary.boxScore[n]; if (b) out.push({ week: r.week + 1, ev: g.ev, lp: b.lp != null ? b.lp : b.fp, fp: b.fp }); }));
  return out;
}
function PlayerCard({ league, name, onClose }) {
  const p = POOL_BY_NAME[name]; if (!p) return null;
  const bio = CHAR_BIOS[name] || ["Unknown", "A competitor in the league."];
  const owner = ownedMap(league)[name];
  const log = playerLog(league, name);
  const tot = log.reduce((t, x) => t + x.lp, 0), gp = log.length;
  const w = league.schedule && league.results.length < seasonWeeks(league) ? league.results.length : null;
  const ex = w != null ? playerExpect(league, name, w) : null;
  const pr = projOf(name);
  const best = log.length ? [...log].sort((a, b) => b.lp - a.lp)[0] : null, worst = log.length ? [...log].sort((a, b) => a.lp - b.lp)[0] : null;
  const Stat = ({ label, value, sub, color }) => <div className="rounded p-3 text-center" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}` }}><div className="text-[11px] uppercase tracking-wide" style={{ color: THEME.textMuted }}>{label}</div><div className="display text-2xl" style={{ color: color || THEME.text }}>{value}</div>{sub && <div className="text-[11px]" style={{ color: THEME.textFaint }}>{sub}</div>}</div>;
  const proj = ex ? (ex.bye ? "BYE" : ex.ev ? fp1(ex.exp) : "—") : pr ? fp1(pr.mean) : "—";
  const projSub = ex ? (ex.bye ? "on a bye this week" : ex.ev ? `Week ${w + 1}: ${ex.ev}` : "no event this week") : "season projection per week";
  return (
    <Modal title={name} onClose={onClose}>
      <div className="p-4 space-y-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm" style={{ color: THEME.textMuted }}>
          <span>{p.team}</span><span>{p.div} · {p.conf}</span>
          <span>{owner != null ? <>Owner: <MgrTag league={league} id={owner} bold /></> : <b style={{ color: THEME.teal }}>Free agent</b>}</span>
          <span>Rating {p.tt}</span>
        </div>
        <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))" }}>
          <Stat label="Projected" value={proj} sub={projSub} color={THEME.gold} />
          <Stat label="Weekly avg" value={gp ? fp1(tot / gp) : "—"} sub={gp ? `${gp} game${gp > 1 ? "s" : ""}` : "no games yet"} />
          <Stat label="Season total" value={gp ? fp1(tot) : "0.0"} sub="league points" />
        </div>
        <div className="rounded p-3" style={{ background: THEME.panel, border: `1px solid ${THEME.border}` }}>
          <div className="grid gap-2 mb-2 text-sm" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div><div className="text-[11px] uppercase" style={{ color: THEME.textMuted }}>Height</div><b>{fmtHeight(p)}</b></div>
            <div><div className="text-[11px] uppercase" style={{ color: THEME.textMuted }}>Weight</div><b>{fmtWeight(p)}</b></div>
            <div><div className="text-[11px] uppercase" style={{ color: THEME.textMuted }}>Age</div><b>{bio[0]}</b></div>
          </div>
          <div className="text-sm">{bio[1]}</div>
          <div className="text-[11px] mt-1" style={{ color: THEME.textFaint }}>Ages are approximate and based on canon.</div>
        </div>
        {(best || worst) && <div className="text-sm" style={{ color: THEME.textMuted }}>Best game <b style={{ color: THEME.text }}>{fp1(best.lp)}</b> ({best.ev}, week {best.week}) · Worst <b style={{ color: THEME.text }}>{fp1(worst.lp)}</b> ({worst.ev}, week {worst.week}) · Last <b style={{ color: THEME.text }}>{fp1(log[log.length - 1].lp)}</b></div>}
        <div>
          <div className="display text-sm mb-1">Attributes</div>
          <div className="grid gap-x-4 gap-y-1" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {ATTR_LABELS.map(([k, l]) => <div key={k} className="flex items-center gap-2 text-xs"><span style={{ width: 82, color: THEME.textMuted }}>{l}</span><div className="flex-1 rounded" style={{ background: THEME.border, height: 6 }}><div className="rounded" style={{ width: `${Math.min(100, (p[k] / 20) * 100)}%`, background: THEME.teal, height: 6 }} /></div><span className="mono" style={{ width: 20, textAlign: "right" }}>{p[k]}</span></div>)}
          </div>
        </div>
        <div className="text-sm"><b>Best events:</b> {specialties(p, 3).map((s) => s.name).join(", ")}<br /><b>Weakest events:</b> {weaknesses(p, 3).map((s) => s.name).join(", ")}</div>
        {log.length > 0 && <div>
          <div className="display text-sm mb-1">Game log</div>
          <table className="w-full text-xs"><thead><tr style={{ background: THEME.panel2 }}><Th>Wk</Th><Th>Event</Th><Th right>League pts</Th><Th right>Raw</Th></tr></thead>
            <tbody>{log.map((x, i) => <tr key={i} style={{ borderTop: `1px solid ${THEME.border}` }}><td className="px-2 py-1">{x.week}</td><td className="px-2 py-1">{x.ev}</td><td className="px-2 py-1 text-right mono font-bold" style={{ color: x.lp < 0 ? THEME.red : THEME.text }}>{fp1(x.lp)}</td><td className="px-2 py-1 text-right mono" style={{ color: THEME.textMuted }}>{fp1(x.fp)}</td></tr>)}</tbody></table>
        </div>}
      </div>
    </Modal>
  );
}
function eventLiveStats(league, evName) {
  const per = {}; let games = 0;
  league.results.forEach((r) => r.games.forEach((g) => { if (g.ev !== evName) return; games++; Object.entries(g.summary.boxScore).forEach(([n, b]) => { const v = b.lp != null ? b.lp : b.fp; (per[n] = per[n] || []).push(v); }); }));
  const all = Object.values(per).flat();
  const top = Object.entries(per).map(([n, a]) => ({ n, avg: a.reduce((t, x) => t + x, 0) / a.length, c: a.length })).sort((a, b) => b.avg - a.avg).slice(0, 5);
  return { games, apps: all.length, avg: all.length ? all.reduce((t, x) => t + x, 0) / all.length : null, top };
}
function EventGuide({ league }) {
  const [q, setQ] = useState(""), [cat, setCat] = useState("All"), [sel, setSel] = useState("");
  const cats = ["All", ...Array.from(new Set(EVENTS_DB.map((e) => e.category))).sort()];
  const list = EVENTS_DB.filter((e) => (cat === "All" || e.category === cat) && e.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.name.localeCompare(b.name));
  const ev = EVENT_BY_NAME[sel] || list[0];
  const info = ev && EVENT_INFO[ev.name];
  const live = ev ? eventLiveStats(league, ev.name) : null;
  const fx = ev && (ev.fixed || {});
  const arch = ev && (ARCH_TEXT[ev.archetype] || "A custom format with its own rules, described above.");
  const wts = ev ? Object.entries(ev.weights).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]) : [];
  const ss = ev ? specStats().find((s) => s.name === ev.name) : null;
  const spec = ev ? POOL.map((p) => ({ n: p.n, z: (computeBER(p, ev.weights) - ss.m) / ss.sd })).sort((a, b) => b.z - a.z).slice(0, 6) : [];
  const Sec = ({ t, children }) => <div className="mb-4"><div className="display text-sm mb-1" style={{ color: THEME.gold }}>{t}</div>{children}</div>;
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: "minmax(220px, 280px) 1fr" }}>
      <Card title="Events" pad={false}>
        <div className="p-2 space-y-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search events" className="w-full rounded px-2 py-1.5 text-sm" style={{ background: THEME.panel2, color: THEME.text, border: `1px solid ${THEME.border}`, fontSize: 16 }} />
          <Select value={cat} onChange={setCat} style={{ width: "100%" }}>{cats.map((c) => <option key={c}>{c}</option>)}</Select>
        </div>
        <div style={{ maxHeight: 560, overflowY: "auto" }}>{list.map((e) => <button key={e.name} onClick={() => setSel(e.name)} className="w-full text-left px-3 py-1.5 text-sm" style={{ borderTop: `1px solid ${THEME.border}`, background: ev && ev.name === e.name ? THEME.gold + "30" : "transparent", color: THEME.text }}>{e.name}<span className="text-[11px] ml-2" style={{ color: THEME.textFaint }}>{e.category}</span></button>)}</div>
      </Card>
      {ev && <Card title={ev.name} right={<span className="text-xs" style={{ color: THEME.textMuted }}>{ev.rank ? `Rank ${ev.rank} · ` : ""}{ev.category}</span>}>
        <Sec t="Rules"><div className="text-sm">{ev.description}</div></Sec>
        <Sec t="Head-to-head matchup">
          <div className="text-sm">Two franchises face off. {ev.competitors} competitor{ev.competitors > 1 ? "s" : ""} from each franchise {ev.competitors === 11 ? "play this event, which uses a franchise's full weekly 11." : `play this event, and the same franchises meet in a second event with ${11 - ev.competitors} each, so all 11 compete each week.`} {arch} Each competitor's raw box score is converted to league points, and fantasy managers add up the league points of their starters.</div>
        </Sec>
        <Sec t="Scoring system">
          <table className="w-full text-sm"><tbody>{ev.actions.map((a) => <tr key={a.l} style={{ borderTop: `1px solid ${THEME.border}` }}><td className="py-1">{a.l.charAt(0).toUpperCase() + a.l.slice(1)}</td><td className="py-1 text-right mono font-bold" style={{ color: a.p < 0 ? THEME.red : THEME.teal }}>{a.p > 0 ? "+" : ""}{a.p}</td></tr>)}</tbody></table>
          <div className="text-xs mt-1" style={{ color: THEME.textMuted }}>Everyone who shows up earns participation points; only a catastrophe goes negative. Raw points are then scaled so every event averages about {SCALE_TARGET} league points.</div>
        </Sec>
        <Sec t="Average score">
          {info ? <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))" }}>
            {[["Raw avg", info[0]], ["Raw range", `${info[2]} to ${info[3]}`], ["League avg", info[4]], ["League range", `${info[6]} to ${info[7]}`]].map(([l, v]) => <div key={l} className="rounded p-2 text-center" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}` }}><div className="text-[11px] uppercase" style={{ color: THEME.textMuted }}>{l}</div><div className="display text-lg">{v}</div></div>)}
          </div> : <div className="text-sm" style={{ color: THEME.textMuted }}>No calibration data.</div>}
          <div className="text-xs mt-1" style={{ color: THEME.textMuted }}>Per competitor, medium length, from simulated games (range is the 5th to 95th percentile). This season: {live.games ? <>{live.games} game{live.games > 1 ? "s" : ""}, <b style={{ color: THEME.text }}>{fp1(live.avg)}</b> league points per competitor.</> : "no games played yet."}</div>
        </Sec>
        <Sec t="What it rewards">
          <div className="space-y-1">{wts.map(([k, v]) => <div key={k} className="flex items-center gap-2 text-xs"><span style={{ width: 90, color: THEME.textMuted }}>{WEIGHT_LABELS[k] || k}</span><div className="flex-1 rounded" style={{ background: THEME.border, height: 6 }}><div className="rounded" style={{ width: `${Math.min(100, v * 2.5)}%`, background: THEME.gold, height: 6 }} /></div><span className="mono" style={{ width: 28, textAlign: "right" }}>{v}%</span></div>)}</div>
        </Sec>
        <Sec t="Best suited competitors"><div className="text-sm flex flex-wrap gap-x-4 gap-y-1">{spec.map((s) => <PName key={s.n} n={s.n} />)}</div></Sec>
        {live.top.length > 0 && <Sec t="Top performers this season"><div className="text-sm space-y-0.5">{live.top.map((t) => <div key={t.n} className="flex justify-between"><PName n={t.n} /><span className="mono">{fp1(t.avg)} avg · {t.c} game{t.c > 1 ? "s" : ""}</span></div>)}</div></Sec>}
      </Card>}
    </div>
  );
}

// ============================= LEAGUE ADMIN =============================
function LeagueAdmin({ league, setLeague, onReset, onImport, saveOk }) {
  const fileRef = useRef(null);
  const [err, setErr] = useState("");
  const s = league.settings;
  return (
    <div>
      <Card title="League settings">
        <div className="grid text-sm gap-y-1" style={{ gridTemplateColumns: "1fr 1fr" }}>
          {[["League name", s.leagueName], ["Managers", s.numManagers], ["Competitors per team", s.rounds], ["Starters per week", s.starters], ["Regular season weeks", s.regWeeks], ["Playoff teams", s.playoffTeams], ["Playoff weeks", s.playoffWeeks], ["Trade deadline", `Week ${s.tradeDeadlineWeek}`], ["Franchise byes", s.byeEnabled ? `Weeks ${s.byeStart} to ${s.byeEnd}` : "Off"], ["Event length", s.duration]].map(([k, v]) => <React.Fragment key={k}><div style={{ color: THEME.textMuted }}>{k}</div><div className="font-semibold">{v}</div></React.Fragment>)}
        </div>
      </Card>
      <ScalingCard league={league} setLeague={setLeague} />
      <Card title="Manager names">
        <div className="grid grid-cols-2 gap-2">
          {league.managers.map((m) => <div key={m.id} className="flex items-center gap-2"><Dot color={m.color} /><input value={m.name} onChange={(e) => setLeague({ ...league, managers: league.managers.map((x) => (x.id === m.id ? { ...x, name: e.target.value } : x)) })} className="flex-1 rounded px-2 py-1.5 text-sm" style={{ background: THEME.panel2, border: `1px solid ${THEME.border}`, color: THEME.text }} /></div>)}
        </div>
      </Card>
      <Card title="Save and load">
        <div className="text-sm mb-3" style={{ color: saveOk ? THEME.textMuted : THEME.red }}>{saveOk ? "This league auto-saves in this browser. Export a file for a backup or to move it to another device." : "Auto-save is unavailable in this browser. Export a league file to keep your progress."}</div>
        <div className="flex flex-wrap gap-2">
          <Btn kind="gold" onClick={() => downloadLeague(league)}><Download size={14} /> Export league file</Btn>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files && e.target.files[0]; if (f) readLeagueFile(f, (er, L) => (er ? setErr("That file is not a league save: " + er.message) : onImport(L))); e.target.value = ""; }} />
          <Btn onClick={() => fileRef.current && fileRef.current.click()}><Upload size={14} /> Import league file</Btn>
          <Btn kind="red" onClick={() => askConfirm("Delete this league and start over? Export a file first if you want a backup.", onReset, "Delete league")}><RotateCcw size={14} /> Delete league</Btn>
        </div>
        {err && <div className="text-sm mt-2" style={{ color: THEME.red }}>{err}</div>}
      </Card>
    </div>
  );
}

// ============================= MAIN APP =============================
const TABS = [["score", "Scoreboard", Trophy], ["info", "Event Guide", BookOpen], ["recap", "Recap", Mic], ["waivers", "Waivers", UserPlus], ["grades", "Draft Grades", ListOrdered], ["team", "My Team", Users], ["standings", "Standings", ListOrdered], ["franchises", "Franchises", Crown], ["schedule", "Schedule", Calendar], ["players", "Players", Search], ["trades", "Trades", ArrowLeftRight], ["playoffs", "Playoffs", Crown], ["admin", "League", Settings]];
export default function FanFictionFantasyLeague() {
  const [league, setLeagueRaw] = useState(() => loadLeague());
  const [tab, setTab] = useState("score");
  const [myMgr, setMyMgr] = useState(0);
  const [busy, setBusy] = useState(false);
  const [studio, setStudio] = useState(false);
  const [cardName, setCardName] = useState(null);
  OPEN_CARD = setCardName;
  const [saveOk, setSaveOk] = useState(true);
  const logsRef = useRef({});
  const [dlg, setDlg] = useState(null);
  ASK = setDlg;
  const [, force] = useState(0);
  const setLeague = (L) => setLeagueRaw(L);
  useEffect(() => { if (league) setSaveOk(saveLeague(league)); }, [league]);
  const played = league ? league.results.length : 0;
  const total = league && league.schedule ? seasonWeeks(league) : 0;

  const runWeeks = (count) => {
    if (busy) return; setBusy(true);
    setTimeout(() => {
      try {
        let L = league, keep = {};
        for (let i = 0; i < count && L.results.length < total && L.phase !== "complete"; i++) {
          const r = simNextWeek(L); if (r.league === L) break; L = r.league;
          const wnum = L.results.length - 1;
          Object.entries(r.logs).forEach(([k, v]) => { keep[k] = v; });
          Object.keys(keep).forEach((k) => { if (+k.split("-")[0] < wnum - 1) delete keep[k]; });
        }
        logsRef.current = { ...logsRef.current, ...keep };
        Object.keys(logsRef.current).forEach((k) => { if (+k.split("-")[0] < L.results.length - 3) delete logsRef.current[k]; });
        setLeague(L); force((x) => x + 1);
      } catch (e) { askConfirm("Simulation error: " + (e && e.message)); }
      setBusy(false);
    }, 30);
  };

  const resetLeague = () => { try { localStorage.removeItem(LEAGUE_KEY); } catch (e) { /* ignore */ } logsRef.current = {}; setTab("score"); setMyMgr(0); setLeagueRaw(null); };
  const header = (
    <div className="w-full flex flex-wrap items-center justify-between gap-3 px-5 py-3 sticky top-0 z-30" style={{ background: THEME.panel, borderBottom: `1px solid ${THEME.border}` }}>
      <div className="flex items-center gap-3">
        <Radio size={22} color={THEME.gold} />
        <div>
          <div className="display text-lg leading-none">{league ? league.settings.leagueName.toUpperCase() : "FAN FICTION FANTASY LEAGUE"}</div>
          <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: THEME.textFaint }}>{league ? (league.phase === "draft" ? "Draft" : league.phase === "complete" ? "Season complete" : `Week ${Math.min(played + 1, total)} of ${total}`) : "League Manager"}</div>
        </div>
      </div>
      {league && (
        <div className="flex flex-wrap gap-2">
          {league.schedule && <Btn onClick={() => setStudio(true)}><Radio size={14} /> Studio</Btn>}
          {league.phase === "season" && <>
          <Btn kind="gold" disabled={busy} onClick={() => runWeeks(1)}><Play size={14} /> {busy ? "Simulating..." : `Sim week ${played + 1}`}</Btn>
          {played < league.settings.regWeeks && <Btn disabled={busy} onClick={() => runWeeks(league.settings.regWeeks - played)}><FastForward size={14} /> Sim to playoffs</Btn>}
          <Btn disabled={busy} onClick={() => askConfirm("Simulate every remaining week?", () => runWeeks(total - played), "Sim season")}><FastForward size={14} /> Sim season</Btn>
          </>}
          <Btn kind="red" onClick={() => askConfirm("Delete this league and start a new one? Export a league file first if you want a backup.", resetLeague, "Delete league")}><RotateCcw size={14} /> New league</Btn>
        </div>
      )}
    </div>
  );

  let body;
  if (!league) {
    body = <SetupScreen onCreate={(s, names) => { const L = newLeague(s, Object.keys(names).length ? Array.from({ length: s.numManagers }, (_, i) => (names[i] || "").trim() || `Manager ${i + 1}`) : null); setLeague(L); }} onImport={(L) => { setLeague(L); }} />;
  } else if (league.phase === "draft") {
    body = <DraftRoom league={league} setLeague={setLeague} onStartSeason={() => { logsRef.current = {}; setLeague(startSeason(league)); setTab("score"); }} />;
  } else {
    body = (
      <div>
        <div className="flex flex-wrap gap-1 mb-5" style={{ borderBottom: `1px solid ${THEME.border}` }}>
          {TABS.map(([k, l, Icon]) => (
            <button key={k} onClick={() => setTab(k)} className="px-4 py-2.5 text-sm uppercase tracking-wide font-semibold flex items-center gap-1.5" style={{ color: tab === k ? THEME.gold : THEME.textMuted, borderBottom: `2px solid ${tab === k ? THEME.gold : "transparent"}` }}><Icon size={14} />{l}</button>
          ))}
        </div>
        {tab === "score" && <Scoreboard league={league} logs={logsRef.current} myMgr={myMgr} />}
        {tab === "team" && <MyTeam league={league} setLeague={setLeague} myMgr={myMgr} setMyMgr={setMyMgr} goPlayers={() => setTab("players")} />}
        {tab === "standings" && <Standings league={league} />}
        {tab === "franchises" && <div className="max-w-5xl"><div className="display text-2xl mb-3">Franchise standings</div><FranchiseStandings league={league} /></div>}
        {tab === "schedule" && <Schedule league={league} setLeague={setLeague} myMgr={myMgr} setMyMgr={setMyMgr} />}
        {tab === "players" && <Players league={league} setLeague={setLeague} myMgr={myMgr} />}
        {tab === "trades" && <Trades league={league} setLeague={setLeague} />}
        {tab === "recap" && <RecapTab league={league} />}
        {tab === "info" && <EventGuide league={league} />}
        {tab === "waivers" && <WaiversTab league={league} setLeague={setLeague} myMgr={myMgr} />}
        {tab === "grades" && <GradesTab league={league} />}
        {tab === "playoffs" && <Playoffs league={league} />}
        {tab === "admin" && <LeagueAdmin league={league} setLeague={setLeague} saveOk={saveOk} onReset={resetLeague} onImport={(L) => { logsRef.current = {}; setLeague(L); }} />}
      </div>
    );
  }
  return (
    <div className="w-full min-h-screen flex flex-col" style={{ background: THEME.bg, color: THEME.text, fontFamily: "'Oswald', sans-serif" }}>
      <style>{FONTS}{`
        .mono { font-family: 'JetBrains Mono', monospace; }
        .display { font-family: 'Anton', sans-serif; letter-spacing: 0.02em; }
        ::-webkit-scrollbar { width: 10px; height: 10px; }
        ::-webkit-scrollbar-track { background: ${THEME.panel}; }
        ::-webkit-scrollbar-thumb { background: ${THEME.border}; border-radius: 6px; }
      `}</style>
      {header}
      <div className="flex-1 w-full max-w-[1280px] mx-auto px-5 py-6">{body}</div>
      {studio && league && league.schedule && <StudioScreen league={league} busy={busy} onSim={() => runWeeks(1)} onClose={() => setStudio(false)} />}
      {cardName && league && <PlayerCard league={league} name={cardName} onClose={() => setCardName(null)} />}
      <ConfirmDialog dlg={dlg} onClose={() => setDlg(null)} />
    </div>
  );
}
