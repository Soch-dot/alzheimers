// AUTO-GENERATED HARMONIZED FULL NACC+ADNI OFFLINE MODEL (XGB_d4, n=147,492)
// Features expected in exact order: ["MMSE", "MOCA", "NPI_DEL", "NPI_HALL", "NPI_AGIT", "NPI_DEPD", "NPI_ANX", "NPI_ELAT", "NPI_APA", "NPI_DISN", "NPI_IRR", "NPI_MOT", "NPI_NITE", "NPI_APP", "NPI_COUNT"]
function scoreRaw(input) {
    var var0;
    if (input[14] < 2.0) {
        if (input[1] < 20.0) {
            if (input[1] < 17.0) {
                if (input[1] < 13.0) {
                    var0 = 0.09532063;
                } else {
                    var0 = 0.07219048;
                }
            } else {
                if (input[14] < 1.0) {
                    var0 = 0.0041340785;
                } else {
                    var0 = 0.06039604;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[1] < 27.0) {
                    var0 = -0.07746473;
                } else {
                    var0 = -0.09956999;
                }
            } else {
                if (input[1] < 27.0) {
                    var0 = -0.03666477;
                } else {
                    var0 = -0.09819005;
                }
            }
        }
    } else {
        if (input[1] < 27.0) {
            if (input[14] < 4.0) {
                if (input[1] < 21.0) {
                    var0 = 0.09013581;
                } else {
                    var0 = 0.013677473;
                }
            } else {
                if (input[11] < 1.0) {
                    var0 = 0.06540467;
                } else {
                    var0 = 0.09140546;
                }
            }
        } else {
            if (input[14] < 6.0) {
                if (input[9] < 1.0) {
                    var0 = -0.09549816;
                } else {
                    var0 = -0.07705882;
                }
            } else {
                if (input[9] < 1.0) {
                    var0 = -0.07446808;
                } else {
                    var0 = -0.022972973;
                }
            }
        }
    }
    var var1;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[0] < 22.0) {
                var1 = 0.097319834;
            } else {
                if (input[14] < 1.0) {
                    var1 = 0.067173004;
                } else {
                    var1 = 0.09224715;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 25.0) {
                    var1 = 0.031738147;
                } else {
                    var1 = -0.007013486;
                }
            } else {
                if (input[14] < 2.0) {
                    var1 = 0.055789;
                } else {
                    var1 = 0.08508638;
                }
            }
        }
    } else {
        if (input[14] < 3.0) {
            if (input[8] < 1.0) {
                if (input[14] < 1.0) {
                    var1 = -0.08647534;
                } else {
                    var1 = -0.06261206;
                }
            } else {
                if (input[0] < 29.0) {
                    var1 = 0.027726611;
                } else {
                    var1 = -0.06870101;
                }
            }
        } else {
            if (input[0] < 29.0) {
                if (input[14] < 5.0) {
                    var1 = 0.014490785;
                } else {
                    var1 = 0.063375264;
                }
            } else {
                if (input[14] < 7.0) {
                    var1 = -0.067186825;
                } else {
                    var1 = 0.031207342;
                }
            }
        }
    }
    var var2;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[0] < 23.0) {
                if (input[0] < 20.0) {
                    var2 = 0.0935496;
                } else {
                    var2 = 0.088920295;
                }
            } else {
                if (input[14] < 1.0) {
                    var2 = 0.053341;
                } else {
                    var2 = 0.08705091;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 25.0) {
                    var2 = 0.029510487;
                } else {
                    var2 = -0.008398632;
                }
            } else {
                if (input[14] < 2.0) {
                    var2 = 0.054075517;
                } else {
                    var2 = 0.08126312;
                }
            }
        }
    } else {
        if (input[1] < 21.0) {
            if (input[14] < 1.0) {
                if (input[1] < 17.0) {
                    var2 = 0.07672446;
                } else {
                    var2 = -0.006551381;
                }
            } else {
                if (input[1] < 18.0) {
                    var2 = 0.092605904;
                } else {
                    var2 = 0.06944927;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[0] < 28.0) {
                    var2 = -0.03523175;
                } else {
                    var2 = -0.08620204;
                }
            } else {
                if (input[0] < 28.0) {
                    var2 = 0.064104125;
                } else {
                    var2 = -0.019254172;
                }
            }
        }
    }
    var var3;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[0] < 23.0) {
                if (input[0] < 19.0) {
                    var3 = 0.089996874;
                } else {
                    var3 = 0.085364275;
                }
            } else {
                if (input[14] < 1.0) {
                    var3 = 0.051731665;
                } else {
                    var3 = 0.08326286;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 25.0) {
                    var3 = 0.027674794;
                } else {
                    var3 = -0.0068001347;
                }
            } else {
                if (input[14] < 2.0) {
                    var3 = 0.051401425;
                } else {
                    var3 = 0.077406935;
                }
            }
        }
    } else {
        if (input[1] < 21.0) {
            if (input[14] < 1.0) {
                if (input[1] < 17.0) {
                    var3 = 0.071864106;
                } else {
                    var3 = -0.008174489;
                }
            } else {
                if (input[1] < 19.0) {
                    var3 = 0.08737343;
                } else {
                    var3 = 0.062724024;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[0] < 28.0) {
                    var3 = -0.040180184;
                } else {
                    var3 = -0.08366263;
                }
            } else {
                if (input[0] < 28.0) {
                    var3 = 0.051984157;
                } else {
                    var3 = -0.032919675;
                }
            }
        }
    }
    var var4;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 23.0) {
                if (input[0] < 20.0) {
                    var4 = 0.08618967;
                } else {
                    var4 = 0.08133308;
                }
            } else {
                if (input[8] < 1.0) {
                    var4 = 0.057520457;
                } else {
                    var4 = 0.08352154;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[4] < 1.0) {
                    var4 = -0.0055487077;
                } else {
                    var4 = 0.06031672;
                }
            } else {
                var4 = 0.07267554;
            }
        }
    } else {
        if (input[1] < 22.0) {
            if (input[1] < 19.0) {
                if (input[1] < 16.0) {
                    var4 = 0.08446367;
                } else {
                    var4 = 0.06409171;
                }
            } else {
                if (input[8] < 1.0) {
                    var4 = -0.0026862256;
                } else {
                    var4 = 0.07609567;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[9] < 1.0) {
                    var4 = -0.07991601;
                } else {
                    var4 = -0.026542693;
                }
            } else {
                if (input[9] < 1.0) {
                    var4 = -0.029905101;
                } else {
                    var4 = 0.033726525;
                }
            }
        }
    }
    var var5;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 23.0) {
                if (input[0] < 21.0) {
                    var5 = 0.082848884;
                } else {
                    var5 = 0.07740722;
                }
            } else {
                if (input[14] < 1.0) {
                    var5 = 0.03508421;
                } else {
                    var5 = 0.07491367;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 26.0) {
                    var5 = -0.005803308;
                } else {
                    var5 = -0.03718628;
                }
            } else {
                if (input[8] < 1.0) {
                    var5 = 0.038974684;
                } else {
                    var5 = 0.0700365;
                }
            }
        }
    } else {
        if (input[14] < 3.0) {
            if (input[14] < 1.0) {
                if (input[0] < 29.0) {
                    var5 = -0.07073121;
                } else {
                    var5 = -0.081375144;
                }
            } else {
                if (input[0] < 29.0) {
                    var5 = -0.034624506;
                } else {
                    var5 = -0.07761161;
                }
            }
        } else {
            if (input[0] < 29.0) {
                if (input[14] < 5.0) {
                    var5 = 0.010684091;
                } else {
                    var5 = 0.05430586;
                }
            } else {
                if (input[14] < 7.0) {
                    var5 = -0.057272185;
                } else {
                    var5 = 0.02589762;
                }
            }
        }
    }
    var var6;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[0] < 23.0) {
                if (input[0] < 21.0) {
                    var6 = 0.08022424;
                } else {
                    var6 = 0.0750633;
                }
            } else {
                if (input[14] < 1.0) {
                    var6 = 0.042538594;
                } else {
                    var6 = 0.07471832;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 25.0) {
                    var6 = 0.024771737;
                } else {
                    var6 = -0.0036128021;
                }
            } else {
                if (input[14] < 2.0) {
                    var6 = 0.045469087;
                } else {
                    var6 = 0.06978724;
                }
            }
        }
    } else {
        if (input[1] < 22.0) {
            if (input[14] < 1.0) {
                if (input[1] < 18.0) {
                    var6 = 0.06279881;
                } else {
                    var6 = -0.027751207;
                }
            } else {
                if (input[1] < 19.0) {
                    var6 = 0.08064596;
                } else {
                    var6 = 0.05443054;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[0] < 28.0) {
                    var6 = -0.029213553;
                } else {
                    var6 = -0.07521712;
                }
            } else {
                if (input[0] < 28.0) {
                    var6 = 0.054575335;
                } else {
                    var6 = -0.019939164;
                }
            }
        }
    }
    var var7;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 23.0) {
                if (input[0] < 19.0) {
                    var7 = 0.07832607;
                } else {
                    var7 = 0.073822856;
                }
            } else {
                if (input[14] < 1.0) {
                    var7 = 0.032587927;
                } else {
                    var7 = 0.07017867;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 26.0) {
                    var7 = -0.008356433;
                } else {
                    var7 = -0.03463274;
                }
            } else {
                if (input[14] < 2.0) {
                    var7 = 0.025581453;
                } else {
                    var7 = 0.05709975;
                }
            }
        }
    } else {
        if (input[1] < 22.0) {
            if (input[14] < 1.0) {
                if (input[1] < 18.0) {
                    var7 = 0.061231006;
                } else {
                    var7 = -0.026125792;
                }
            } else {
                if (input[1] < 20.0) {
                    var7 = 0.07663431;
                } else {
                    var7 = 0.047464997;
                }
            }
        } else {
            if (input[14] < 4.0) {
                if (input[0] < 28.0) {
                    var7 = -0.03969995;
                } else {
                    var7 = -0.072901316;
                }
            } else {
                if (input[1] < 27.0) {
                    var7 = 0.0023384038;
                } else {
                    var7 = -0.06760092;
                }
            }
        }
    }
    var var8;
    if (input[14] < 2.0) {
        if (input[1] < 20.0) {
            if (input[1] < 16.0) {
                if (input[1] < 13.0) {
                    var8 = 0.08022421;
                } else {
                    var8 = 0.06171738;
                }
            } else {
                if (input[14] < 1.0) {
                    var8 = 0.015464379;
                } else {
                    var8 = 0.050742984;
                }
            }
        } else {
            if (input[1] < 27.0) {
                if (input[14] < 1.0) {
                    var8 = -0.057345074;
                } else {
                    var8 = -0.026035255;
                }
            } else {
                var8 = -0.075621985;
            }
        }
    } else {
        if (input[1] < 27.0) {
            if (input[8] < 1.0) {
                if (input[1] < 21.0) {
                    var8 = 0.07125311;
                } else {
                    var8 = 0.011251481;
                }
            } else {
                if (input[11] < 1.0) {
                    var8 = 0.0518271;
                } else {
                    var8 = 0.07253366;
                }
            }
        } else {
            if (input[14] < 8.0) {
                if (input[9] < 1.0) {
                    var8 = -0.07729711;
                } else {
                    var8 = -0.055039953;
                }
            } else {
                if (input[2] < 1.0) {
                    var8 = -0.012527726;
                } else {
                    var8 = 0.01178787;
                }
            }
        }
    }
    var var9;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 23.0) {
                if (input[0] < 20.0) {
                    var9 = 0.075501375;
                } else {
                    var9 = 0.070813976;
                }
            } else {
                if (input[14] < 1.0) {
                    var9 = 0.03163537;
                } else {
                    var9 = 0.06723109;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 26.0) {
                    var9 = -0.003834823;
                } else {
                    var9 = -0.029458214;
                }
            } else {
                if (input[14] < 3.0) {
                    var9 = 0.031507943;
                } else {
                    var9 = 0.058027644;
                }
            }
        }
    } else {
        if (input[1] < 22.0) {
            if (input[14] < 1.0) {
                if (input[1] < 17.0) {
                    var9 = 0.06170969;
                } else {
                    var9 = -0.01889224;
                }
            } else {
                if (input[1] < 19.0) {
                    var9 = 0.07368715;
                } else {
                    var9 = 0.047054477;
                }
            }
        } else {
            if (input[14] < 4.0) {
                if (input[0] < 28.0) {
                    var9 = -0.0379679;
                } else {
                    var9 = -0.069262035;
                }
            } else {
                if (input[1] < 27.0) {
                    var9 = -0.00019193157;
                } else {
                    var9 = -0.06145042;
                }
            }
        }
    }
    var var10;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 24.0) {
                if (input[0] < 22.0) {
                    var10 = 0.07271605;
                } else {
                    var10 = 0.064245515;
                }
            } else {
                if (input[14] < 1.0) {
                    var10 = 0.0204631;
                } else {
                    var10 = 0.062289905;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 26.0) {
                    var10 = -0.0018543134;
                } else {
                    var10 = -0.028389707;
                }
            } else {
                if (input[14] < 2.0) {
                    var10 = 0.022194756;
                } else {
                    var10 = 0.05202037;
                }
            }
        }
    } else {
        if (input[14] < 3.0) {
            if (input[14] < 1.0) {
                if (input[0] < 29.0) {
                    var10 = -0.061052572;
                } else {
                    var10 = -0.071303144;
                }
            } else {
                if (input[0] < 29.0) {
                    var10 = -0.02825567;
                } else {
                    var10 = -0.0676178;
                }
            }
        } else {
            if (input[0] < 29.0) {
                if (input[14] < 5.0) {
                    var10 = 0.009159458;
                } else {
                    var10 = 0.046617374;
                }
            } else {
                if (input[9] < 1.0) {
                    var10 = -0.05715288;
                } else {
                    var10 = -0.004358218;
                }
            }
        }
    }
    var var11;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[0] < 22.0) {
                if (input[0] < 19.0) {
                    var11 = 0.072156884;
                } else {
                    var11 = 0.06820979;
                }
            } else {
                if (input[8] < 1.0) {
                    var11 = 0.05636231;
                } else {
                    var11 = 0.07007911;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[4] < 1.0) {
                    var11 = 0.021091552;
                } else {
                    var11 = 0.05726712;
                }
            } else {
                var11 = 0.065036766;
            }
        }
    } else {
        if (input[1] < 22.0) {
            if (input[1] < 19.0) {
                if (input[1] < 16.0) {
                    var11 = 0.07263806;
                } else {
                    var11 = 0.0525646;
                }
            } else {
                if (input[8] < 1.0) {
                    var11 = 0.00052865525;
                } else {
                    var11 = 0.06498929;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[0] < 28.0) {
                    var11 = -0.022811472;
                } else {
                    var11 = -0.06601823;
                }
            } else {
                if (input[0] < 28.0) {
                    var11 = 0.04747514;
                } else {
                    var11 = -0.01581808;
                }
            }
        }
    }
    var var12;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 23.0) {
                if (input[0] < 19.0) {
                    var12 = 0.07058132;
                } else {
                    var12 = 0.06566595;
                }
            } else {
                if (input[14] < 1.0) {
                    var12 = 0.02756126;
                } else {
                    var12 = 0.06169321;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 26.0) {
                    var12 = -0.005356656;
                } else {
                    var12 = -0.02484793;
                }
            } else {
                if (input[14] < 3.0) {
                    var12 = 0.025222648;
                } else {
                    var12 = 0.052868973;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[1] < 20.0) {
                if (input[14] < 1.0) {
                    var12 = 0.03796292;
                } else {
                    var12 = 0.06808361;
                }
            } else {
                if (input[14] < 1.0) {
                    var12 = -0.037406262;
                } else {
                    var12 = 0.035939116;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[0] < 28.0) {
                    var12 = -0.03329983;
                } else {
                    var12 = -0.06532757;
                }
            } else {
                if (input[1] < 27.0) {
                    var12 = -0.0023311495;
                } else {
                    var12 = -0.06253948;
                }
            }
        }
    }
    var var13;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[0] < 22.0) {
                if (input[0] < 19.0) {
                    var13 = 0.06911198;
                } else {
                    var13 = 0.06521006;
                }
            } else {
                if (input[14] < 1.0) {
                    var13 = 0.040063605;
                } else {
                    var13 = 0.063577555;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 25.0) {
                    var13 = 0.01884864;
                } else {
                    var13 = -0.0017780606;
                }
            } else {
                if (input[14] < 2.0) {
                    var13 = 0.0340272;
                } else {
                    var13 = 0.05756861;
                }
            }
        }
    } else {
        if (input[1] < 22.0) {
            if (input[1] < 19.0) {
                if (input[1] < 16.0) {
                    var13 = 0.06913107;
                } else {
                    var13 = 0.049510926;
                }
            } else {
                if (input[14] < 1.0) {
                    var13 = -0.025198078;
                } else {
                    var13 = 0.042199392;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[0] < 28.0) {
                    var13 = -0.02684903;
                } else {
                    var13 = -0.0637789;
                }
            } else {
                if (input[0] < 28.0) {
                    var13 = 0.041246016;
                } else {
                    var13 = -0.026243327;
                }
            }
        }
    }
    var var14;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 23.0) {
                if (input[0] < 19.0) {
                    var14 = 0.06788094;
                } else {
                    var14 = 0.06264802;
                }
            } else {
                if (input[14] < 1.0) {
                    var14 = 0.023940725;
                } else {
                    var14 = 0.058814257;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 26.0) {
                    var14 = -0.0054170694;
                } else {
                    var14 = -0.025019258;
                }
            } else {
                if (input[8] < 1.0) {
                    var14 = 0.028517002;
                } else {
                    var14 = 0.053872347;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[1] < 19.0) {
                if (input[14] < 1.0) {
                    var14 = 0.04291963;
                } else {
                    var14 = 0.06648665;
                }
            } else {
                if (input[14] < 1.0) {
                    var14 = -0.031449042;
                } else {
                    var14 = 0.037774675;
                }
            }
        } else {
            if (input[14] < 5.0) {
                if (input[0] < 28.0) {
                    var14 = -0.027163425;
                } else {
                    var14 = -0.061809283;
                }
            } else {
                if (input[1] < 27.0) {
                    var14 = 0.014416042;
                } else {
                    var14 = -0.049063027;
                }
            }
        }
    }
    var var15;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 23.0) {
                if (input[0] < 20.0) {
                    var15 = 0.06633388;
                } else {
                    var15 = 0.060653504;
                }
            } else {
                if (input[8] < 1.0) {
                    var15 = 0.03845892;
                } else {
                    var15 = 0.06352235;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[4] < 1.0) {
                    var15 = -0.0027143932;
                } else {
                    var15 = 0.045101654;
                }
            } else {
                if (input[5] < 1.0) {
                    var15 = 0.055902846;
                } else {
                    var15 = 0.04678401;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[1] < 19.0) {
                if (input[1] < 16.0) {
                    var15 = 0.065986685;
                } else {
                    var15 = 0.04489777;
                }
            } else {
                if (input[8] < 1.0) {
                    var15 = -0.008269484;
                } else {
                    var15 = 0.057622403;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[0] < 28.0) {
                    var15 = -0.02921745;
                } else {
                    var15 = -0.061047286;
                }
            } else {
                if (input[11] < 1.0) {
                    var15 = -0.018611198;
                } else {
                    var15 = 0.039864738;
                }
            }
        }
    }
    var var16;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[0] < 22.0) {
                if (input[0] < 19.0) {
                    var16 = 0.06557699;
                } else {
                    var16 = 0.061601963;
                }
            } else {
                if (input[8] < 1.0) {
                    var16 = 0.04910324;
                } else {
                    var16 = 0.06340478;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[4] < 1.0) {
                    var16 = 0.017133627;
                } else {
                    var16 = 0.049050275;
                }
            } else {
                var16 = 0.058012415;
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[1] < 19.0) {
                if (input[1] < 16.0) {
                    var16 = 0.06472014;
                } else {
                    var16 = 0.04450392;
                }
            } else {
                if (input[8] < 1.0) {
                    var16 = -0.0060765073;
                } else {
                    var16 = 0.055600364;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[8] < 1.0) {
                    var16 = -0.019977288;
                } else {
                    var16 = 0.044460837;
                }
            } else {
                if (input[8] < 1.0) {
                    var16 = -0.059869874;
                } else {
                    var16 = -0.017920988;
                }
            }
        }
    }
    var var17;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 23.0) {
                if (input[0] < 21.0) {
                    var17 = 0.0638062;
                } else {
                    var17 = 0.057408094;
                }
            } else {
                if (input[8] < 1.0) {
                    var17 = 0.036487263;
                } else {
                    var17 = 0.062029928;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[4] < 1.0) {
                    var17 = -0.0030239883;
                } else {
                    var17 = 0.045259256;
                }
            } else {
                if (input[4] < 1.0) {
                    var17 = 0.043916326;
                } else {
                    var17 = 0.05549537;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[9] < 1.0) {
                if (input[11] < 1.0) {
                    var17 = -0.050507117;
                } else {
                    var17 = 0.02082146;
                }
            } else {
                if (input[0] < 29.0) {
                    var17 = 0.0277508;
                } else {
                    var17 = -0.02586186;
                }
            }
        } else {
            if (input[0] < 29.0) {
                if (input[11] < 1.0) {
                    var17 = 0.024289865;
                } else {
                    var17 = 0.056916174;
                }
            } else {
                if (input[9] < 1.0) {
                    var17 = -0.039474007;
                } else {
                    var17 = 0.027332276;
                }
            }
        }
    }
    var var18;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[14] < 1.0) {
                if (input[0] < 21.0) {
                    var18 = 0.060471933;
                } else {
                    var18 = 0.036491565;
                }
            } else {
                if (input[0] < 23.0) {
                    var18 = 0.062641434;
                } else {
                    var18 = 0.055383276;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[1] < 21.0) {
                    var18 = 0.050922643;
                } else {
                    var18 = 0.0008233296;
                }
            } else {
                if (input[14] < 2.0) {
                    var18 = 0.02798867;
                } else {
                    var18 = 0.051977675;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[14] < 1.0) {
                if (input[1] < 19.0) {
                    var18 = 0.0383841;
                } else {
                    var18 = -0.026995866;
                }
            } else {
                if (input[1] < 20.0) {
                    var18 = 0.06088193;
                } else {
                    var18 = 0.030443612;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[0] < 28.0) {
                    var18 = -0.022133878;
                } else {
                    var18 = -0.058894407;
                }
            } else {
                if (input[0] < 28.0) {
                    var18 = 0.037045352;
                } else {
                    var18 = -0.0245112;
                }
            }
        }
    }
    var var19;
    if (input[0] < 27.0) {
        if (input[0] < 25.0) {
            if (input[0] < 23.0) {
                if (input[0] < 19.0) {
                    var19 = 0.06272642;
                } else {
                    var19 = 0.05638368;
                }
            } else {
                if (input[8] < 1.0) {
                    var19 = 0.03464901;
                } else {
                    var19 = 0.059492182;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[9] < 1.0) {
                    var19 = -0.00020653776;
                } else {
                    var19 = 0.05377662;
                }
            } else {
                if (input[4] < 1.0) {
                    var19 = 0.041110743;
                } else {
                    var19 = 0.054095257;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[1] < 19.0) {
                if (input[1] < 16.0) {
                    var19 = 0.062161457;
                } else {
                    var19 = 0.042015143;
                }
            } else {
                if (input[8] < 1.0) {
                    var19 = -0.003295514;
                } else {
                    var19 = 0.050866485;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[8] < 1.0) {
                    var19 = -0.056130737;
                } else {
                    var19 = -0.0213785;
                }
            } else {
                if (input[1] < 27.0) {
                    var19 = 0.020291114;
                } else {
                    var19 = -0.037422772;
                }
            }
        }
    }
    var var20;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[14] < 1.0) {
                if (input[0] < 21.0) {
                    var20 = 0.05817125;
                } else {
                    var20 = 0.033116806;
                }
            } else {
                if (input[0] < 22.0) {
                    var20 = 0.06131075;
                } else {
                    var20 = 0.05610429;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[14] < 1.0) {
                    var20 = 0.0007232937;
                } else {
                    var20 = 0.025029082;
                }
            } else {
                if (input[14] < 4.0) {
                    var20 = 0.044068675;
                } else {
                    var20 = 0.054205325;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[14] < 1.0) {
                if (input[1] < 16.0) {
                    var20 = 0.05255406;
                } else {
                    var20 = -0.016861698;
                }
            } else {
                if (input[1] < 20.0) {
                    var20 = 0.05860066;
                } else {
                    var20 = 0.029290756;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 28.0) {
                    var20 = -0.025818614;
                } else {
                    var20 = -0.05808223;
                }
            } else {
                if (input[0] < 28.0) {
                    var20 = 0.03144545;
                } else {
                    var20 = -0.029883984;
                }
            }
        }
    }
    var var21;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[14] < 1.0) {
                if (input[0] < 21.0) {
                    var21 = 0.057628572;
                } else {
                    var21 = 0.030488688;
                }
            } else {
                if (input[0] < 22.0) {
                    var21 = 0.06070456;
                } else {
                    var21 = 0.054834884;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[14] < 1.0) {
                    var21 = 0.002605735;
                } else {
                    var21 = 0.023773646;
                }
            } else {
                if (input[14] < 5.0) {
                    var21 = 0.0427056;
                } else {
                    var21 = 0.05567949;
                }
            }
        }
    } else {
        if (input[1] < 22.0) {
            if (input[14] < 1.0) {
                if (input[1] < 14.0) {
                    var21 = 0.060733873;
                } else {
                    var21 = -0.005273782;
                }
            } else {
                if (input[1] < 18.0) {
                    var21 = 0.06060515;
                } else {
                    var21 = 0.03645783;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 28.0) {
                    var21 = -0.025937354;
                } else {
                    var21 = -0.056611996;
                }
            } else {
                if (input[0] < 28.0) {
                    var21 = 0.029955817;
                } else {
                    var21 = -0.026119454;
                }
            }
        }
    }
    var var22;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[14] < 1.0) {
                if (input[0] < 21.0) {
                    var22 = 0.056306094;
                } else {
                    var22 = 0.02991998;
                }
            } else {
                if (input[0] < 22.0) {
                    var22 = 0.05991267;
                } else {
                    var22 = 0.05357621;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 26.0) {
                    var22 = 0.0021445213;
                } else {
                    var22 = -0.017727707;
                }
            } else {
                if (input[8] < 1.0) {
                    var22 = 0.027288547;
                } else {
                    var22 = 0.048023853;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[1] < 18.0) {
                if (input[14] < 1.0) {
                    var22 = 0.039211694;
                } else {
                    var22 = 0.05980004;
                }
            } else {
                if (input[14] < 2.0) {
                    var22 = -0.011575581;
                } else {
                    var22 = 0.0391511;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[0] < 28.0) {
                    var22 = -0.027190953;
                } else {
                    var22 = -0.05512601;
                }
            } else {
                if (input[1] < 27.0) {
                    var22 = -0.003574968;
                } else {
                    var22 = -0.053707678;
                }
            }
        }
    }
    var var23;
    if (input[14] < 2.0) {
        if (input[1] < 21.0) {
            if (input[1] < 16.0) {
                if (input[1] < 13.0) {
                    var23 = 0.06175795;
                } else {
                    var23 = 0.038483515;
                }
            } else {
                if (input[14] < 1.0) {
                    var23 = 0.0033552663;
                } else {
                    var23 = 0.023821078;
                }
            }
        } else {
            if (input[1] < 27.0) {
                if (input[14] < 1.0) {
                    var23 = -0.04175918;
                } else {
                    var23 = -0.014929001;
                }
            } else {
                var23 = -0.05961862;
            }
        }
    } else {
        if (input[1] < 27.0) {
            if (input[11] < 1.0) {
                if (input[1] < 20.0) {
                    var23 = 0.057176333;
                } else {
                    var23 = 0.015623952;
                }
            } else {
                if (input[1] < 24.0) {
                    var23 = 0.06033907;
                } else {
                    var23 = 0.0519874;
                }
            }
        } else {
            if (input[14] < 6.0) {
                if (input[9] < 1.0) {
                    var23 = -0.060103636;
                } else {
                    var23 = -0.046026878;
                }
            } else {
                if (input[5] < 1.0) {
                    var23 = 0.027527047;
                } else {
                    var23 = -0.03264886;
                }
            }
        }
    }
    var var24;
    if (input[14] < 2.0) {
        if (input[1] < 21.0) {
            if (input[1] < 16.0) {
                if (input[1] < 13.0) {
                    var24 = 0.06055618;
                } else {
                    var24 = 0.038525995;
                }
            } else {
                if (input[14] < 1.0) {
                    var24 = 0.0043750717;
                } else {
                    var24 = 0.022562452;
                }
            }
        } else {
            if (input[1] < 27.0) {
                if (input[14] < 1.0) {
                    var24 = -0.040509325;
                } else {
                    var24 = -0.01413436;
                }
            } else {
                if (input[7] < 1.0) {
                    var24 = -0.05898806;
                } else {
                    var24 = -0.012771015;
                }
            }
        }
    } else {
        if (input[1] < 27.0) {
            if (input[11] < 1.0) {
                if (input[1] < 20.0) {
                    var24 = 0.05508552;
                } else {
                    var24 = 0.014492691;
                }
            } else {
                if (input[1] < 24.0) {
                    var24 = 0.059747484;
                } else {
                    var24 = 0.049601316;
                }
            }
        } else {
            if (input[14] < 6.0) {
                if (input[3] < 1.0) {
                    var24 = -0.057720672;
                } else {
                    var24 = -0.019530723;
                }
            } else {
                if (input[7] < 1.0) {
                    var24 = -0.034203377;
                } else {
                    var24 = 0.024557162;
                }
            }
        }
    }
    var var25;
    if (input[14] < 2.0) {
        if (input[1] < 21.0) {
            if (input[1] < 15.0) {
                if (input[1] < 13.0) {
                    var25 = 0.05974217;
                } else {
                    var25 = 0.03833704;
                }
            } else {
                if (input[1] < 18.0) {
                    var25 = 0.024708165;
                } else {
                    var25 = 0.005757592;
                }
            }
        } else {
            if (input[1] < 27.0) {
                if (input[14] < 1.0) {
                    var25 = -0.039342143;
                } else {
                    var25 = -0.012928297;
                }
            } else {
                if (input[7] < 1.0) {
                    var25 = -0.05845905;
                } else {
                    var25 = -0.0074675963;
                }
            }
        }
    } else {
        if (input[1] < 27.0) {
            if (input[11] < 1.0) {
                if (input[1] < 20.0) {
                    var25 = 0.054642368;
                } else {
                    var25 = 0.014862323;
                }
            } else {
                if (input[1] < 24.0) {
                    var25 = 0.05843055;
                } else {
                    var25 = 0.048799023;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[14] < 8.0) {
                    var25 = -0.058136653;
                } else {
                    var25 = 0.00460918;
                }
            } else {
                if (input[14] < 6.0) {
                    var25 = -0.041087173;
                } else {
                    var25 = -0.0005265621;
                }
            }
        }
    }
    var var26;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[0] < 22.0) {
                if (input[0] < 19.0) {
                    var26 = 0.05968357;
                } else {
                    var26 = 0.054171722;
                }
            } else {
                if (input[14] < 1.0) {
                    var26 = 0.028175086;
                } else {
                    var26 = 0.051867645;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 26.0) {
                    var26 = 0.0069610216;
                } else {
                    var26 = -0.015364333;
                }
            } else {
                if (input[8] < 1.0) {
                    var26 = 0.025766045;
                } else {
                    var26 = 0.044358037;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[14] < 1.0) {
                if (input[1] < 17.0) {
                    var26 = 0.040071364;
                } else {
                    var26 = -0.016191242;
                }
            } else {
                if (input[1] < 18.0) {
                    var26 = 0.05623133;
                } else {
                    var26 = 0.029289445;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 28.0) {
                    var26 = -0.016261509;
                } else {
                    var26 = -0.050780512;
                }
            } else {
                if (input[13] < 1.0) {
                    var26 = -0.0034079787;
                } else {
                    var26 = 0.03561257;
                }
            }
        }
    }
    var var27;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[0] < 22.0) {
                if (input[0] < 19.0) {
                    var27 = 0.059103675;
                } else {
                    var27 = 0.05291717;
                }
            } else {
                if (input[14] < 1.0) {
                    var27 = 0.030199224;
                } else {
                    var27 = 0.050891828;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 25.0) {
                    var27 = 0.012943459;
                } else {
                    var27 = -0.0068354467;
                }
            } else {
                if (input[8] < 1.0) {
                    var27 = 0.024912361;
                } else {
                    var27 = 0.043850657;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[14] < 2.0) {
                if (input[1] < 20.0) {
                    var27 = 0.029152295;
                } else {
                    var27 = -0.02106903;
                }
            } else {
                if (input[1] < 18.0) {
                    var27 = 0.05712213;
                } else {
                    var27 = 0.034514498;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 28.0) {
                    var27 = -0.014965439;
                } else {
                    var27 = -0.051012512;
                }
            } else {
                if (input[11] < 1.0) {
                    var27 = -0.0037159175;
                } else {
                    var27 = 0.042461623;
                }
            }
        }
    }
    var var28;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[0] < 21.0) {
                if (input[0] < 19.0) {
                    var28 = 0.058581915;
                } else {
                    var28 = 0.053103864;
                }
            } else {
                if (input[14] < 1.0) {
                    var28 = 0.030868003;
                } else {
                    var28 = 0.052013487;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 26.0) {
                    var28 = 0.0062401155;
                } else {
                    var28 = -0.010717825;
                }
            } else {
                if (input[9] < 1.0) {
                    var28 = 0.026568366;
                } else {
                    var28 = 0.047723595;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[14] < 1.0) {
                if (input[1] < 18.0) {
                    var28 = 0.032269504;
                } else {
                    var28 = -0.02188024;
                }
            } else {
                if (input[1] < 18.0) {
                    var28 = 0.054883387;
                } else {
                    var28 = 0.025489708;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[0] < 28.0) {
                    var28 = -0.02087847;
                } else {
                    var28 = -0.052054014;
                }
            } else {
                if (input[0] < 28.0) {
                    var28 = 0.029312182;
                } else {
                    var28 = -0.021354817;
                }
            }
        }
    }
    var var29;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            if (input[0] < 22.0) {
                if (input[0] < 19.0) {
                    var29 = 0.057906684;
                } else {
                    var29 = 0.051735498;
                }
            } else {
                if (input[14] < 2.0) {
                    var29 = 0.031783503;
                } else {
                    var29 = 0.051862802;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[14] < 1.0) {
                    var29 = 0.005454526;
                } else {
                    var29 = 0.021443726;
                }
            } else {
                if (input[14] < 4.0) {
                    var29 = 0.034095373;
                } else {
                    var29 = 0.047466002;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[1] < 18.0) {
                if (input[14] < 1.0) {
                    var29 = 0.03093105;
                } else {
                    var29 = 0.054245126;
                }
            } else {
                if (input[14] < 2.0) {
                    var29 = -0.008955819;
                } else {
                    var29 = 0.03191456;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 28.0) {
                    var29 = -0.018326862;
                } else {
                    var29 = -0.05184139;
                }
            } else {
                if (input[0] < 28.0) {
                    var29 = 0.024360707;
                } else {
                    var29 = -0.023502529;
                }
            }
        }
    }
    var var30;
    if (input[14] < 2.0) {
        if (input[14] < 1.0) {
            var30 = -0.03688408;
        } else {
            if (input[8] < 1.0) {
                if (input[11] < 1.0) {
                    var30 = -0.018982671;
                } else {
                    var30 = 0.036941025;
                }
            } else {
                var30 = 0.03002601;
            }
        }
    } else {
        if (input[11] < 1.0) {
            if (input[2] < 1.0) {
                if (input[8] < 1.0) {
                    var30 = -0.005232587;
                } else {
                    var30 = 0.021945;
                }
            } else {
                if (input[3] < 1.0) {
                    var30 = 0.04522893;
                } else {
                    var30 = 0.057049602;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[14] < 5.0) {
                    var30 = 0.032153256;
                } else {
                    var30 = 0.0455068;
                }
            } else {
                if (input[5] < 1.0) {
                    var30 = 0.055347472;
                } else {
                    var30 = 0.04627884;
                }
            }
        }
    }
    var var31;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[0] < 22.0) {
                if (input[0] < 19.0) {
                    var31 = 0.05743676;
                } else {
                    var31 = 0.050748985;
                }
            } else {
                if (input[14] < 1.0) {
                    var31 = 0.028145382;
                } else {
                    var31 = 0.048469283;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[14] < 1.0) {
                    var31 = 0.0006447489;
                } else {
                    var31 = 0.01626792;
                }
            } else {
                if (input[0] < 26.0) {
                    var31 = 0.040550966;
                } else {
                    var31 = 0.022035401;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 19.0) {
                if (input[14] < 1.0) {
                    var31 = 0.02594479;
                } else {
                    var31 = 0.05182107;
                }
            } else {
                if (input[14] < 2.0) {
                    var31 = -0.014811977;
                } else {
                    var31 = 0.028391039;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 28.0) {
                    var31 = -0.01314982;
                } else {
                    var31 = -0.048555735;
                }
            } else {
                if (input[11] < 1.0) {
                    var31 = -0.0010995629;
                } else {
                    var31 = 0.036076028;
                }
            }
        }
    }
    var var32;
    if (input[0] < 26.0) {
        if (input[0] < 23.0) {
            if (input[0] < 20.0) {
                var32 = 0.056328993;
            } else {
                if (input[14] < 1.0) {
                    var32 = 0.03695042;
                } else {
                    var32 = 0.05223419;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 25.0) {
                    var32 = 0.022007944;
                } else {
                    var32 = 0.007045783;
                }
            } else {
                if (input[8] < 1.0) {
                    var32 = 0.03583941;
                } else {
                    var32 = 0.048311662;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 20.0) {
                if (input[1] < 15.0) {
                    var32 = 0.05382461;
                } else {
                    var32 = 0.028742243;
                }
            } else {
                if (input[14] < 1.0) {
                    var32 = -0.023687456;
                } else {
                    var32 = 0.018354433;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[14] < 1.0) {
                    var32 = -0.023978584;
                } else {
                    var32 = 0.017273216;
                }
            } else {
                if (input[9] < 1.0) {
                    var32 = -0.04751714;
                } else {
                    var32 = 0.003401487;
                }
            }
        }
    }
    var var33;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[0] < 21.0) {
                if (input[0] < 19.0) {
                    var33 = 0.05647675;
                } else {
                    var33 = 0.050460752;
                }
            } else {
                if (input[6] < 1.0) {
                    var33 = 0.038161818;
                } else {
                    var33 = 0.05112603;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 25.0) {
                    var33 = 0.026122123;
                } else {
                    var33 = 0.0064930953;
                }
            } else {
                var33 = 0.04461403;
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 17.0) {
                if (input[1] < 14.0) {
                    var33 = 0.05456233;
                } else {
                    var33 = 0.037121728;
                }
            } else {
                if (input[6] < 1.0) {
                    var33 = -0.0016611213;
                } else {
                    var33 = 0.031211743;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 28.0) {
                    var33 = -0.012888672;
                } else {
                    var33 = -0.046850123;
                }
            } else {
                if (input[1] < 27.0) {
                    var33 = 0.015056732;
                } else {
                    var33 = -0.026961396;
                }
            }
        }
    }
    var var34;
    if (input[0] < 26.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var34 = 0.056093313;
            } else {
                if (input[14] < 1.0) {
                    var34 = 0.035563584;
                } else {
                    var34 = 0.0518063;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 25.0) {
                    var34 = 0.019521376;
                } else {
                    var34 = 0.006990035;
                }
            } else {
                if (input[0] < 25.0) {
                    var34 = 0.045298096;
                } else {
                    var34 = 0.03245268;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 17.0) {
                if (input[14] < 1.0) {
                    var34 = 0.031725433;
                } else {
                    var34 = 0.05269559;
                }
            } else {
                if (input[14] < 2.0) {
                    var34 = -0.010771475;
                } else {
                    var34 = 0.028485103;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[14] < 1.0) {
                    var34 = -0.022135697;
                } else {
                    var34 = 0.016574636;
                }
            } else {
                if (input[8] < 1.0) {
                    var34 = -0.047124926;
                } else {
                    var34 = -0.00693821;
                }
            }
        }
    }
    var var35;
    if (input[0] < 26.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var35 = 0.055658735;
            } else {
                if (input[8] < 1.0) {
                    var35 = 0.041904133;
                } else {
                    var35 = 0.053790834;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[0] < 25.0) {
                    var35 = 0.025092334;
                } else {
                    var35 = 0.007416259;
                }
            } else {
                if (input[0] < 25.0) {
                    var35 = 0.050221223;
                } else {
                    var35 = 0.035738733;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 18.0) {
                if (input[1] < 14.0) {
                    var35 = 0.05392183;
                } else {
                    var35 = 0.031590752;
                }
            } else {
                if (input[8] < 1.0) {
                    var35 = -0.0050801667;
                } else {
                    var35 = 0.037122447;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[8] < 1.0) {
                    var35 = -0.0079105785;
                } else {
                    var35 = 0.03010732;
                }
            } else {
                if (input[8] < 1.0) {
                    var35 = -0.04652069;
                } else {
                    var35 = -0.006284357;
                }
            }
        }
    }
    var var36;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[0] < 21.0) {
                if (input[0] < 19.0) {
                    var36 = 0.055368043;
                } else {
                    var36 = 0.04836814;
                }
            } else {
                if (input[14] < 1.0) {
                    var36 = 0.02380526;
                } else {
                    var36 = 0.0473814;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[1] < 23.0) {
                    var36 = 0.03507308;
                } else {
                    var36 = -0.0011462595;
                }
            } else {
                if (input[8] < 1.0) {
                    var36 = 0.017037477;
                } else {
                    var36 = 0.036121972;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 19.0) {
                if (input[14] < 1.0) {
                    var36 = 0.020607393;
                } else {
                    var36 = 0.04799893;
                }
            } else {
                if (input[14] < 2.0) {
                    var36 = -0.01403443;
                } else {
                    var36 = 0.024201583;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 28.0) {
                    var36 = -0.023423245;
                } else {
                    var36 = -0.048919626;
                }
            } else {
                if (input[1] < 27.0) {
                    var36 = -0.0070283334;
                } else {
                    var36 = -0.04499811;
                }
            }
        }
    }
    var var37;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[0] < 21.0) {
                if (input[0] < 19.0) {
                    var37 = 0.055005234;
                } else {
                    var37 = 0.047703605;
                }
            } else {
                if (input[14] < 1.0) {
                    var37 = 0.02122247;
                } else {
                    var37 = 0.046495;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[1] < 23.0) {
                    var37 = 0.038938638;
                } else {
                    var37 = -0.00073313096;
                }
            } else {
                if (input[8] < 1.0) {
                    var37 = 0.017755603;
                } else {
                    var37 = 0.03612873;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 18.0) {
                if (input[14] < 1.0) {
                    var37 = 0.024986997;
                } else {
                    var37 = 0.050051916;
                }
            } else {
                if (input[14] < 1.0) {
                    var37 = -0.015731085;
                } else {
                    var37 = 0.019084802;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 28.0) {
                    var37 = -0.023314795;
                } else {
                    var37 = -0.048332494;
                }
            } else {
                if (input[14] < 6.0) {
                    var37 = -0.020133195;
                } else {
                    var37 = 0.022731006;
                }
            }
        }
    }
    var var38;
    if (input[0] < 26.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var38 = 0.05465913;
            } else {
                if (input[8] < 1.0) {
                    var38 = 0.04021491;
                } else {
                    var38 = 0.053207066;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[4] < 1.0) {
                    var38 = 0.012204349;
                } else {
                    var38 = 0.03606688;
                }
            } else {
                if (input[0] < 25.0) {
                    var38 = 0.04897208;
                } else {
                    var38 = 0.036165446;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 17.0) {
                if (input[1] < 13.0) {
                    var38 = 0.054139145;
                } else {
                    var38 = 0.034823127;
                }
            } else {
                if (input[8] < 1.0) {
                    var38 = -0.0026564354;
                } else {
                    var38 = 0.03609662;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[4] < 1.0) {
                    var38 = -0.006209518;
                } else {
                    var38 = 0.029829612;
                }
            } else {
                if (input[8] < 1.0) {
                    var38 = -0.04436661;
                } else {
                    var38 = -0.004312515;
                }
            }
        }
    }
    var var39;
    if (input[0] < 26.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var39 = 0.05429525;
            } else {
                if (input[14] < 1.0) {
                    var39 = 0.026836926;
                } else {
                    var39 = 0.049259074;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[14] < 1.0) {
                    var39 = 0.006344147;
                } else {
                    var39 = 0.01956596;
                }
            } else {
                if (input[0] < 25.0) {
                    var39 = 0.041493572;
                } else {
                    var39 = 0.02572585;
                }
            }
        }
    } else {
        if (input[1] < 21.0) {
            if (input[1] < 15.0) {
                if (input[1] < 13.0) {
                    var39 = 0.053580135;
                } else {
                    var39 = 0.039285902;
                }
            } else {
                if (input[14] < 2.0) {
                    var39 = 0.0048452374;
                } else {
                    var39 = 0.03635566;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 28.0) {
                    var39 = -0.01369559;
                } else {
                    var39 = -0.044563558;
                }
            } else {
                if (input[1] < 27.0) {
                    var39 = 0.00047679298;
                } else {
                    var39 = -0.04468631;
                }
            }
        }
    }
    var var40;
    if (input[0] < 26.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var40 = 0.054036435;
            } else {
                if (input[14] < 1.0) {
                    var40 = 0.026895503;
                } else {
                    var40 = 0.04918435;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[14] < 1.0) {
                    var40 = 0.0065470734;
                } else {
                    var40 = 0.020152792;
                }
            } else {
                if (input[0] < 25.0) {
                    var40 = 0.042273257;
                } else {
                    var40 = 0.02687315;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 17.0) {
                if (input[14] < 1.0) {
                    var40 = 0.026473297;
                } else {
                    var40 = 0.050183326;
                }
            } else {
                if (input[14] < 1.0) {
                    var40 = -0.013557094;
                } else {
                    var40 = 0.018926138;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 28.0) {
                    var40 = -0.012889254;
                } else {
                    var40 = -0.046685707;
                }
            } else {
                if (input[0] < 28.0) {
                    var40 = 0.019608982;
                } else {
                    var40 = -0.017262708;
                }
            }
        }
    }
    var var41;
    if (input[0] < 26.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var41 = 0.053799607;
            } else {
                if (input[8] < 1.0) {
                    var41 = 0.03744116;
                } else {
                    var41 = 0.05192588;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[9] < 1.0) {
                    var41 = 0.012334114;
                } else {
                    var41 = 0.039570283;
                }
            } else {
                if (input[0] < 25.0) {
                    var41 = 0.04780174;
                } else {
                    var41 = 0.030979408;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[0] < 29.0) {
                if (input[4] < 1.0) {
                    var41 = -0.024431799;
                } else {
                    var41 = 0.012306505;
                }
            } else {
                if (input[4] < 1.0) {
                    var41 = -0.047036674;
                } else {
                    var41 = -0.022028985;
                }
            }
        } else {
            if (input[0] < 30.0) {
                if (input[11] < 1.0) {
                    var41 = 0.015897417;
                } else {
                    var41 = 0.044666156;
                }
            } else {
                if (input[11] < 1.0) {
                    var41 = -0.041419655;
                } else {
                    var41 = 0.008813655;
                }
            }
        }
    }
    var var42;
    if (input[0] < 27.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var42 = 0.053385783;
            } else {
                if (input[14] < 1.0) {
                    var42 = 0.024777187;
                } else {
                    var42 = 0.04754416;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 25.0) {
                    var42 = 0.010781421;
                } else {
                    var42 = -0.0017334073;
                }
            } else {
                if (input[11] < 1.0) {
                    var42 = 0.020145979;
                } else {
                    var42 = 0.04481894;
                }
            }
        }
    } else {
        if (input[14] < 2.0) {
            if (input[0] < 29.0) {
                if (input[14] < 1.0) {
                    var42 = -0.033648934;
                } else {
                    var42 = -0.011269118;
                }
            } else {
                if (input[0] < 30.0) {
                    var42 = -0.0421177;
                } else {
                    var42 = -0.05044466;
                }
            }
        } else {
            if (input[0] < 30.0) {
                if (input[11] < 1.0) {
                    var42 = 0.0029979278;
                } else {
                    var42 = 0.03883139;
                }
            } else {
                if (input[11] < 1.0) {
                    var42 = -0.04285806;
                } else {
                    var42 = -0.005974914;
                }
            }
        }
    }
    var var43;
    if (input[0] < 26.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var43 = 0.053114202;
            } else {
                if (input[14] < 1.0) {
                    var43 = 0.025817418;
                } else {
                    var43 = 0.047002953;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 25.0) {
                    var43 = 0.013268544;
                } else {
                    var43 = 0.0016133428;
                }
            } else {
                if (input[0] < 25.0) {
                    var43 = 0.040483985;
                } else {
                    var43 = 0.025195811;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 16.0) {
                if (input[1] < 13.0) {
                    var43 = 0.05240729;
                } else {
                    var43 = 0.03464283;
                }
            } else {
                if (input[14] < 1.0) {
                    var43 = -0.009820148;
                } else {
                    var43 = 0.019198664;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 28.0) {
                    var43 = -0.01136919;
                } else {
                    var43 = -0.045424227;
                }
            } else {
                if (input[1] < 27.0) {
                    var43 = -0.0024243041;
                } else {
                    var43 = -0.042734124;
                }
            }
        }
    }
    var var44;
    if (input[0] < 27.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var44 = 0.05285542;
            } else {
                if (input[8] < 1.0) {
                    var44 = 0.033750497;
                } else {
                    var44 = 0.050465073;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[9] < 1.0) {
                    var44 = 0.0061813453;
                } else {
                    var44 = 0.040905755;
                }
            } else {
                if (input[0] < 25.0) {
                    var44 = 0.045407277;
                } else {
                    var44 = 0.024985604;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 17.0) {
                if (input[1] < 13.0) {
                    var44 = 0.052447762;
                } else {
                    var44 = 0.033178706;
                }
            } else {
                if (input[8] < 1.0) {
                    var44 = -0.000042671196;
                } else {
                    var44 = 0.03222819;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 28.0) {
                    var44 = -0.0072379108;
                } else {
                    var44 = -0.039638095;
                }
            } else {
                if (input[1] < 27.0) {
                    var44 = 0.020428702;
                } else {
                    var44 = -0.018809883;
                }
            }
        }
    }
    var var45;
    if (input[14] < 1.0) {
        if (input[1] < 21.0) {
            if (input[1] < 14.0) {
                if (input[1] < 13.0) {
                    var45 = 0.04986697;
                } else {
                    var45 = 0.028093046;
                }
            } else {
                if (input[1] < 15.0) {
                    var45 = 0.015859714;
                } else {
                    var45 = 0.009716279;
                }
            }
        } else {
            if (input[1] < 27.0) {
                if (input[1] < 23.0) {
                    var45 = -0.018845445;
                } else {
                    var45 = -0.028209036;
                }
            } else {
                var45 = -0.052318692;
            }
        }
    } else {
        if (input[1] < 27.0) {
            if (input[11] < 1.0) {
                if (input[8] < 1.0) {
                    var45 = 0.0011198585;
                } else {
                    var45 = 0.025012562;
                }
            } else {
                if (input[13] < 1.0) {
                    var45 = 0.039682917;
                } else {
                    var45 = 0.047622245;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[1] < 28.0) {
                    var45 = -0.041084323;
                } else {
                    var45 = -0.05158425;
                }
            } else {
                if (input[11] < 1.0) {
                    var45 = -0.028992465;
                } else {
                    var45 = 0.018647192;
                }
            }
        }
    }
    var var46;
    if (input[0] < 27.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var46 = 0.052644957;
            } else {
                if (input[14] < 1.0) {
                    var46 = 0.024101982;
                } else {
                    var46 = 0.046240658;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[0] < 25.0) {
                    var46 = 0.019103397;
                } else {
                    var46 = 0.0036690661;
                }
            } else {
                if (input[9] < 1.0) {
                    var46 = 0.028618945;
                } else {
                    var46 = 0.040827174;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[0] < 29.0) {
                if (input[0] < 28.0) {
                    var46 = -0.0215621;
                } else {
                    var46 = -0.032119375;
                }
            } else {
                if (input[0] < 30.0) {
                    var46 = -0.043808207;
                } else {
                    var46 = -0.050275493;
                }
            }
        } else {
            if (input[0] < 30.0) {
                if (input[11] < 1.0) {
                    var46 = -0.0010417792;
                } else {
                    var46 = 0.035956897;
                }
            } else {
                if (input[9] < 1.0) {
                    var46 = -0.044426285;
                } else {
                    var46 = -0.01843154;
                }
            }
        }
    }
    var var47;
    if (input[0] < 27.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var47 = 0.052418638;
            } else {
                if (input[14] < 1.0) {
                    var47 = 0.021617077;
                } else {
                    var47 = 0.045684133;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[0] < 25.0) {
                    var47 = 0.0150844;
                } else {
                    var47 = 0.002807277;
                }
            } else {
                if (input[0] < 26.0) {
                    var47 = 0.0344703;
                } else {
                    var47 = 0.016041359;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 20.0) {
                if (input[1] < 14.0) {
                    var47 = 0.049621355;
                } else {
                    var47 = 0.023578577;
                }
            } else {
                if (input[14] < 3.0) {
                    var47 = -0.007514981;
                } else {
                    var47 = 0.020382313;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 28.0) {
                    var47 = -0.023463452;
                } else {
                    var47 = -0.046053458;
                }
            } else {
                if (input[1] < 27.0) {
                    var47 = -0.007998062;
                } else {
                    var47 = -0.04361523;
                }
            }
        }
    }
    var var48;
    if (input[0] < 25.0) {
        if (input[0] < 21.0) {
            if (input[0] < 19.0) {
                var48 = 0.052185357;
            } else {
                if (input[6] < 1.0) {
                    var48 = 0.03639552;
                } else {
                    var48 = 0.050007965;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[9] < 1.0) {
                    var48 = 0.02002431;
                } else {
                    var48 = 0.043636296;
                }
            } else {
                var48 = 0.04148106;
            }
        }
    } else {
        if (input[1] < 21.0) {
            if (input[1] < 14.0) {
                if (input[1] < 10.0) {
                    var48 = 0.0538396;
                } else {
                    var48 = 0.04348099;
                }
            } else {
                if (input[11] < 1.0) {
                    var48 = 0.016933361;
                } else {
                    var48 = 0.04547977;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[4] < 1.0) {
                    var48 = -0.0014642896;
                } else {
                    var48 = 0.026344303;
                }
            } else {
                if (input[9] < 1.0) {
                    var48 = -0.03364549;
                } else {
                    var48 = 0.014087788;
                }
            }
        }
    }
    var var49;
    if (input[0] < 25.0) {
        if (input[0] < 22.0) {
            if (input[0] < 19.0) {
                var49 = 0.05195377;
            } else {
                if (input[8] < 1.0) {
                    var49 = 0.035142716;
                } else {
                    var49 = 0.04976556;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[2] < 1.0) {
                    var49 = 0.015101199;
                } else {
                    var49 = 0.047337126;
                }
            } else {
                var49 = 0.046299856;
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 16.0) {
                if (input[1] < 13.0) {
                    var49 = 0.05032584;
                } else {
                    var49 = 0.031336676;
                }
            } else {
                if (input[8] < 1.0) {
                    var49 = 0.001571406;
                } else {
                    var49 = 0.030407816;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[4] < 1.0) {
                    var49 = -0.0017123632;
                } else {
                    var49 = 0.025974086;
                }
            } else {
                if (input[8] < 1.0) {
                    var49 = -0.038673;
                } else {
                    var49 = -0.0003195545;
                }
            }
        }
    }
    var var50;
    if (input[0] < 25.0) {
        if (input[0] < 22.0) {
            if (input[0] < 19.0) {
                var50 = 0.051817406;
            } else {
                if (input[6] < 1.0) {
                    var50 = 0.03439219;
                } else {
                    var50 = 0.049406763;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[11] < 1.0) {
                    var50 = 0.016087009;
                } else {
                    var50 = 0.045628525;
                }
            } else {
                var50 = 0.03914163;
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[1] < 16.0) {
                if (input[1] < 13.0) {
                    var50 = 0.05013193;
                } else {
                    var50 = 0.031063398;
                }
            } else {
                if (input[6] < 1.0) {
                    var50 = 0.0039812853;
                } else {
                    var50 = 0.027610665;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[6] < 1.0) {
                    var50 = -0.0024863172;
                } else {
                    var50 = 0.023061669;
                }
            } else {
                if (input[4] < 1.0) {
                    var50 = -0.035700396;
                } else {
                    var50 = 0.0026207825;
                }
            }
        }
    }
    var var51;
    if (input[0] < 25.0) {
        if (input[0] < 21.0) {
            if (input[0] < 19.0) {
                var51 = 0.051323142;
            } else {
                if (input[6] < 1.0) {
                    var51 = 0.03435624;
                } else {
                    var51 = 0.04981587;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[9] < 1.0) {
                    var51 = 0.015511028;
                } else {
                    var51 = 0.043663073;
                }
            } else {
                var51 = 0.044746675;
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 17.0) {
                if (input[1] < 13.0) {
                    var51 = 0.049810167;
                } else {
                    var51 = 0.027730433;
                }
            } else {
                if (input[8] < 1.0) {
                    var51 = 0.00048227722;
                } else {
                    var51 = 0.028112603;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[9] < 1.0) {
                    var51 = -0.0014158903;
                } else {
                    var51 = 0.032699186;
                }
            } else {
                if (input[8] < 1.0) {
                    var51 = -0.036914837;
                } else {
                    var51 = 0.00015702029;
                }
            }
        }
    }
    var var52;
    if (input[0] < 26.0) {
        if (input[0] < 22.0) {
            if (input[14] < 1.0) {
                if (input[0] < 19.0) {
                    var52 = 0.04740746;
                } else {
                    var52 = 0.019606132;
                }
            } else {
                if (input[0] < 20.0) {
                    var52 = 0.0516162;
                } else {
                    var52 = 0.044025518;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[1] < 19.0) {
                    var52 = 0.05042094;
                } else {
                    var52 = 0.005600167;
                }
            } else {
                if (input[8] < 1.0) {
                    var52 = 0.024360979;
                } else {
                    var52 = 0.038675644;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 17.0) {
                if (input[14] < 2.0) {
                    var52 = 0.026154608;
                } else {
                    var52 = 0.049282525;
                }
            } else {
                if (input[8] < 1.0) {
                    var52 = -0.00052736;
                } else {
                    var52 = 0.027637541;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 28.0) {
                    var52 = -0.0149333775;
                } else {
                    var52 = -0.04416315;
                }
            } else {
                if (input[1] < 27.0) {
                    var52 = -0.0026195936;
                } else {
                    var52 = -0.04056927;
                }
            }
        }
    }
    var var53;
    if (input[14] < 1.0) {
        if (input[1] < 27.0) {
            if (input[1] < 21.0) {
                if (input[1] < 13.0) {
                    var53 = 0.044776093;
                } else {
                    var53 = 0.006925892;
                }
            } else {
                if (input[1] < 23.0) {
                    var53 = -0.015056545;
                } else {
                    var53 = -0.023121124;
                }
            }
        } else {
            var53 = -0.05098587;
        }
    } else {
        if (input[1] < 27.0) {
            if (input[11] < 1.0) {
                if (input[3] < 1.0) {
                    var53 = 0.006061719;
                } else {
                    var53 = 0.054175567;
                }
            } else {
                if (input[13] < 1.0) {
                    var53 = 0.036336087;
                } else {
                    var53 = 0.0467726;
                }
            }
        } else {
            if (input[14] < 6.0) {
                if (input[3] < 1.0) {
                    var53 = -0.04371206;
                } else {
                    var53 = 0.020016491;
                }
            } else {
                if (input[5] < 1.0) {
                    var53 = 0.036035918;
                } else {
                    var53 = -0.014173633;
                }
            }
        }
    }
    var var54;
    if (input[0] < 25.0) {
        if (input[0] < 21.0) {
            if (input[0] < 19.0) {
                var54 = 0.050983984;
            } else {
                if (input[14] < 1.0) {
                    var54 = 0.023823928;
                } else {
                    var54 = 0.04400865;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[1] < 20.0) {
                    var54 = 0.05098352;
                } else {
                    var54 = 0.0115092425;
                }
            } else {
                if (input[8] < 1.0) {
                    var54 = 0.031641718;
                } else {
                    var54 = 0.04378133;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[1] < 23.0) {
                if (input[1] < 13.0) {
                    var54 = 0.04421538;
                } else {
                    var54 = -0.00339046;
                }
            } else {
                if (input[0] < 28.0) {
                    var54 = -0.0098699;
                } else {
                    var54 = -0.042074464;
                }
            }
        } else {
            if (input[0] < 30.0) {
                if (input[1] < 27.0) {
                    var54 = 0.012279807;
                } else {
                    var54 = -0.03923904;
                }
            } else {
                if (input[4] < 1.0) {
                    var54 = -0.043655213;
                } else {
                    var54 = -0.020081054;
                }
            }
        }
    }
    var var55;
    if (input[0] < 25.0) {
        if (input[0] < 21.0) {
            if (input[0] < 19.0) {
                var55 = 0.05077818;
            } else {
                if (input[6] < 1.0) {
                    var55 = 0.033028018;
                } else {
                    var55 = 0.048902504;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[2] < 1.0) {
                    var55 = 0.013953054;
                } else {
                    var55 = 0.04715462;
                }
            } else {
                var55 = 0.04317602;
            }
        }
    } else {
        if (input[1] < 21.0) {
            if (input[1] < 14.0) {
                if (input[1] < 11.0) {
                    var55 = 0.051393468;
                } else {
                    var55 = 0.03665438;
                }
            } else {
                if (input[8] < 1.0) {
                    var55 = 0.011764985;
                } else {
                    var55 = 0.037128817;
                }
            }
        } else {
            if (input[1] < 27.0) {
                if (input[0] < 30.0) {
                    var55 = -0.0061525;
                } else {
                    var55 = -0.04297599;
                }
            } else {
                if (input[7] < 1.0) {
                    var55 = -0.047074955;
                } else {
                    var55 = 0.007371597;
                }
            }
        }
    }
    var var56;
    if (input[1] < 27.0) {
        if (input[8] < 1.0) {
            if (input[1] < 20.0) {
                if (input[1] < 13.0) {
                    var56 = 0.047249213;
                } else {
                    var56 = 0.015172149;
                }
            } else {
                if (input[2] < 1.0) {
                    var56 = -0.012414649;
                } else {
                    var56 = 0.04291359;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[11] < 1.0) {
                    var56 = 0.03382192;
                } else {
                    var56 = 0.04939888;
                }
            } else {
                if (input[2] < 1.0) {
                    var56 = 0.009796704;
                } else {
                    var56 = 0.04206384;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var56 = -0.048837986;
                } else {
                    var56 = -0.034152605;
                }
            } else {
                if (input[6] < 1.0) {
                    var56 = -0.010249059;
                } else {
                    var56 = 0.039490946;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[5] < 1.0) {
                    var56 = 0.0015586908;
                } else {
                    var56 = -0.029896999;
                }
            } else {
                if (input[2] < 1.0) {
                    var56 = 0.037319113;
                } else {
                    var56 = -0.026623432;
                }
            }
        }
    }
    var var57;
    if (input[0] < 27.0) {
        if (input[0] < 22.0) {
            if (input[0] < 19.0) {
                var57 = 0.050554585;
            } else {
                if (input[8] < 1.0) {
                    var57 = 0.03070795;
                } else {
                    var57 = 0.047363408;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[3] < 1.0) {
                    var57 = 0.007718295;
                } else {
                    var57 = 0.05230936;
                }
            } else {
                if (input[0] < 25.0) {
                    var57 = 0.039659698;
                } else {
                    var57 = 0.019920208;
                }
            }
        }
    } else {
        if (input[1] < 25.0) {
            if (input[1] < 16.0) {
                if (input[1] < 13.0) {
                    var57 = 0.04774991;
                } else {
                    var57 = 0.02736573;
                }
            } else {
                if (input[11] < 1.0) {
                    var57 = 0.0009557376;
                } else {
                    var57 = 0.040130507;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[0] < 28.0) {
                    var57 = -0.0059502563;
                } else {
                    var57 = -0.035049897;
                }
            } else {
                if (input[5] < 1.0) {
                    var57 = 0.020637019;
                } else {
                    var57 = -0.009712567;
                }
            }
        }
    }
    var var58;
    if (input[0] < 27.0) {
        if (input[0] < 23.0) {
            if (input[0] < 19.0) {
                var58 = 0.050474625;
            } else {
                if (input[14] < 1.0) {
                    var58 = 0.016923552;
                } else {
                    var58 = 0.040788386;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[6] < 1.0) {
                    var58 = 0.0036151835;
                } else {
                    var58 = 0.03246489;
                }
            } else {
                if (input[5] < 1.0) {
                    var58 = 0.02873019;
                } else {
                    var58 = 0.011184762;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[1] < 16.0) {
                if (input[14] < 1.0) {
                    var58 = 0.018496983;
                } else {
                    var58 = 0.046665978;
                }
            } else {
                if (input[14] < 2.0) {
                    var58 = -0.0031713757;
                } else {
                    var58 = 0.01577968;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 28.0) {
                    var58 = -0.020573867;
                } else {
                    var58 = -0.04201242;
                }
            } else {
                if (input[0] < 30.0) {
                    var58 = -0.0025491153;
                } else {
                    var58 = -0.035083055;
                }
            }
        }
    }
    var var59;
    if (input[0] < 25.0) {
        if (input[0] < 22.0) {
            if (input[0] < 19.0) {
                var59 = 0.049886752;
            } else {
                if (input[8] < 1.0) {
                    var59 = 0.030089179;
                } else {
                    var59 = 0.04847172;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[9] < 1.0) {
                    var59 = 0.009232107;
                } else {
                    var59 = 0.03736637;
                }
            } else {
                if (input[7] < 1.0) {
                    var59 = 0.040951695;
                } else {
                    var59 = 0.019020561;
                }
            }
        }
    } else {
        if (input[1] < 22.0) {
            if (input[1] < 14.0) {
                if (input[1] < 11.0) {
                    var59 = 0.050674703;
                } else {
                    var59 = 0.035464533;
                }
            } else {
                if (input[8] < 1.0) {
                    var59 = 0.006013483;
                } else {
                    var59 = 0.03366945;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 28.0) {
                    var59 = -0.0004476367;
                } else {
                    var59 = -0.028308326;
                }
            } else {
                if (input[13] < 1.0) {
                    var59 = 0.010189849;
                } else {
                    var59 = 0.033547584;
                }
            }
        }
    }
    var var60;
    if (input[14] < 1.0) {
        if (input[0] < 27.0) {
            if (input[0] < 19.0) {
                if (input[0] < 17.0) {
                    var60 = 0.04890954;
                } else {
                    var60 = 0.03131422;
                }
            } else {
                if (input[0] < 23.0) {
                    var60 = 0.015582019;
                } else {
                    var60 = 0.0036275988;
                }
            }
        } else {
            if (input[0] < 29.0) {
                if (input[0] < 28.0) {
                    var60 = -0.019638574;
                } else {
                    var60 = -0.025534226;
                }
            } else {
                if (input[0] < 30.0) {
                    var60 = -0.036011994;
                } else {
                    var60 = -0.046507057;
                }
            }
        }
    } else {
        if (input[0] < 30.0) {
            if (input[0] < 24.0) {
                if (input[0] < 22.0) {
                    var60 = 0.047980804;
                } else {
                    var60 = 0.030609552;
                }
            } else {
                if (input[3] < 1.0) {
                    var60 = 0.0045434213;
                } else {
                    var60 = 0.053658552;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[9] < 1.0) {
                    var60 = -0.03943486;
                } else {
                    var60 = -0.017317936;
                }
            } else {
                if (input[7] < 1.0) {
                    var60 = -0.009183675;
                } else {
                    var60 = 0.053458173;
                }
            }
        }
    }
    var var61;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[14] < 1.0) {
                if (input[0] < 27.0) {
                    var61 = 0.0075763115;
                } else {
                    var61 = -0.013394007;
                }
            } else {
                if (input[0] < 23.0) {
                    var61 = 0.04591223;
                } else {
                    var61 = 0.014037745;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[4] < 1.0) {
                    var61 = -0.037605606;
                } else {
                    var61 = -0.006411844;
                }
            } else {
                if (input[0] < 30.0) {
                    var61 = 0.030554911;
                } else {
                    var61 = -0.009317053;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[2] < 1.0) {
                if (input[4] < 1.0) {
                    var61 = -0.048252188;
                } else {
                    var61 = -0.032232918;
                }
            } else {
                if (input[6] < 1.0) {
                    var61 = -0.016037267;
                } else {
                    var61 = 0.030915404;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[14] < 6.0) {
                    var61 = -0.024256552;
                } else {
                    var61 = 0.015585594;
                }
            } else {
                if (input[7] < 1.0) {
                    var61 = -0.001637606;
                } else {
                    var61 = 0.039254148;
                }
            }
        }
    }
    var var62;
    if (input[0] < 24.0) {
        if (input[0] < 19.0) {
            var62 = 0.04964281;
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 23.0) {
                    var62 = 0.015701324;
                } else {
                    var62 = 0.0099914605;
                }
            } else {
                if (input[14] < 3.0) {
                    var62 = 0.029675392;
                } else {
                    var62 = 0.042416826;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[0] < 27.0) {
                if (input[0] < 26.0) {
                    var62 = 0.00044694726;
                } else {
                    var62 = 0.0022414424;
                }
            } else {
                if (input[0] < 29.0) {
                    var62 = -0.0226626;
                } else {
                    var62 = -0.041814886;
                }
            }
        } else {
            if (input[0] < 30.0) {
                if (input[3] < 1.0) {
                    var62 = 0.004239886;
                } else {
                    var62 = 0.05425058;
                }
            } else {
                if (input[11] < 1.0) {
                    var62 = -0.035249464;
                } else {
                    var62 = 0.0032027327;
                }
            }
        }
    }
    var var63;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[14] < 2.0) {
                if (input[0] < 23.0) {
                    var63 = 0.028990736;
                } else {
                    var63 = -0.0044577247;
                }
            } else {
                if (input[0] < 24.0) {
                    var63 = 0.044584338;
                } else {
                    var63 = 0.01642757;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[0] < 30.0) {
                    var63 = -0.026879316;
                } else {
                    var63 = -0.042750902;
                }
            } else {
                if (input[11] < 1.0) {
                    var63 = -0.012874128;
                } else {
                    var63 = 0.029185802;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[8] < 1.0) {
                if (input[6] < 1.0) {
                    var63 = -0.0483555;
                } else {
                    var63 = -0.039506372;
                }
            } else {
                if (input[11] < 1.0) {
                    var63 = -0.034325786;
                } else {
                    var63 = 0.0007105046;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[3] < 1.0) {
                    var63 = -0.022046749;
                } else {
                    var63 = 0.024218567;
                }
            } else {
                if (input[14] < 7.0) {
                    var63 = -0.0048644235;
                } else {
                    var63 = 0.03913301;
                }
            }
        }
    }
    var var64;
    if (input[1] < 27.0) {
        if (input[8] < 1.0) {
            if (input[1] < 20.0) {
                if (input[1] < 13.0) {
                    var64 = 0.044010095;
                } else {
                    var64 = 0.01381471;
                }
            } else {
                if (input[9] < 1.0) {
                    var64 = -0.010952651;
                } else {
                    var64 = 0.02297224;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[11] < 1.0) {
                    var64 = 0.030267268;
                } else {
                    var64 = 0.047721516;
                }
            } else {
                if (input[2] < 1.0) {
                    var64 = 0.006577776;
                } else {
                    var64 = 0.037897162;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var64 = -0.04727737;
                } else {
                    var64 = -0.030521674;
                }
            } else {
                if (input[6] < 1.0) {
                    var64 = -0.010857814;
                } else {
                    var64 = 0.018617818;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[8] < 1.0) {
                    var64 = -0.028709067;
                } else {
                    var64 = 0.0013181532;
                }
            } else {
                if (input[10] < 1.0) {
                    var64 = 0.055866778;
                } else {
                    var64 = 0.010271356;
                }
            }
        }
    }
    var var65;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[0] < 23.0) {
                if (input[0] < 19.0) {
                    var65 = 0.049434744;
                } else {
                    var65 = 0.027232531;
                }
            } else {
                if (input[8] < 1.0) {
                    var65 = 0.000055771725;
                } else {
                    var65 = 0.022066634;
                }
            }
        } else {
            if (input[0] < 30.0) {
                if (input[8] < 1.0) {
                    var65 = -0.02180723;
                } else {
                    var65 = 0.01366255;
                }
            } else {
                if (input[4] < 1.0) {
                    var65 = -0.042252075;
                } else {
                    var65 = -0.018897234;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[7] < 1.0) {
                if (input[3] < 1.0) {
                    var65 = -0.046268266;
                } else {
                    var65 = 0.0002123353;
                }
            } else {
                if (input[8] < 1.0) {
                    var65 = -0.021163262;
                } else {
                    var65 = 0.030933363;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[1] < 28.0) {
                    var65 = -0.0038073992;
                } else {
                    var65 = -0.031416822;
                }
            } else {
                if (input[2] < 1.0) {
                    var65 = 0.019330898;
                } else {
                    var65 = -0.007914291;
                }
            }
        }
    }
    var var66;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[0] < 23.0) {
                if (input[0] < 19.0) {
                    var66 = 0.04908354;
                } else {
                    var66 = 0.027299;
                }
            } else {
                if (input[1] < 20.0) {
                    var66 = 0.024709754;
                } else {
                    var66 = 0.000767233;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 30.0) {
                    var66 = -0.02136655;
                } else {
                    var66 = -0.040384177;
                }
            } else {
                if (input[0] < 30.0) {
                    var66 = 0.023707429;
                } else {
                    var66 = -0.009143759;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[3] < 1.0) {
                if (input[8] < 1.0) {
                    var66 = -0.046490368;
                } else {
                    var66 = -0.03372889;
                }
            } else {
                if (input[6] < 1.0) {
                    var66 = -0.02145556;
                } else {
                    var66 = 0.031450152;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[5] < 1.0) {
                    var66 = 0.0048855124;
                } else {
                    var66 = -0.034247365;
                }
            } else {
                if (input[13] < 1.0) {
                    var66 = 0.007077135;
                } else {
                    var66 = 0.038615976;
                }
            }
        }
    }
    var var67;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[14] < 1.0) {
                if (input[0] < 27.0) {
                    var67 = 0.006540693;
                } else {
                    var67 = -0.011967579;
                }
            } else {
                if (input[0] < 24.0) {
                    var67 = 0.041009206;
                } else {
                    var67 = 0.011544146;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 30.0) {
                    var67 = -0.01966579;
                } else {
                    var67 = -0.0405787;
                }
            } else {
                if (input[0] < 30.0) {
                    var67 = 0.025505537;
                } else {
                    var67 = -0.004423968;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[14] < 4.0) {
                if (input[8] < 1.0) {
                    var67 = -0.047180675;
                } else {
                    var67 = -0.0338252;
                }
            } else {
                if (input[2] < 1.0) {
                    var67 = -0.028674295;
                } else {
                    var67 = 0.025371468;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[1] < 28.0) {
                    var67 = -0.00052010384;
                } else {
                    var67 = -0.030060366;
                }
            } else {
                if (input[7] < 1.0) {
                    var67 = -0.0015017088;
                } else {
                    var67 = 0.028152803;
                }
            }
        }
    }
    var var68;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[0] < 22.0) {
                if (input[0] < 19.0) {
                    var68 = 0.049133874;
                } else {
                    var68 = 0.028208906;
                }
            } else {
                if (input[8] < 1.0) {
                    var68 = -0.00011720918;
                } else {
                    var68 = 0.02206186;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[11] < 1.0) {
                    var68 = -0.033165053;
                } else {
                    var68 = 0.027543066;
                }
            } else {
                if (input[0] < 30.0) {
                    var68 = 0.017542701;
                } else {
                    var68 = -0.011033335;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[4] < 1.0) {
                if (input[3] < 1.0) {
                    var68 = -0.04604643;
                } else {
                    var68 = 0.016273826;
                }
            } else {
                if (input[13] < 1.0) {
                    var68 = -0.03606579;
                } else {
                    var68 = 0.0054358193;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[5] < 1.0) {
                    var68 = 0.0033039302;
                } else {
                    var68 = -0.025875166;
                }
            } else {
                if (input[4] < 1.0) {
                    var68 = 0.012600385;
                } else {
                    var68 = 0.03286454;
                }
            }
        }
    }
    var var69;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[14] < 1.0) {
                if (input[0] < 27.0) {
                    var69 = 0.0074742483;
                } else {
                    var69 = -0.010940086;
                }
            } else {
                if (input[0] < 24.0) {
                    var69 = 0.03976091;
                } else {
                    var69 = 0.010966408;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 30.0) {
                    var69 = -0.031071445;
                } else {
                    var69 = -0.04425245;
                }
            } else {
                if (input[0] < 30.0) {
                    var69 = 0.0016880538;
                } else {
                    var69 = -0.02676979;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[14] < 4.0) {
                if (input[8] < 1.0) {
                    var69 = -0.046447717;
                } else {
                    var69 = -0.029609993;
                }
            } else {
                if (input[1] < 28.0) {
                    var69 = 0.0008419187;
                } else {
                    var69 = -0.03458947;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[8] < 1.0) {
                    var69 = -0.009134416;
                } else {
                    var69 = 0.035277825;
                }
            } else {
                if (input[14] < 7.0) {
                    var69 = -0.029902002;
                } else {
                    var69 = 0.0027841877;
                }
            }
        }
    }
    var var70;
    if (input[0] < 25.0) {
        if (input[0] < 19.0) {
            if (input[0] < 18.0) {
                var70 = 0.049363;
            } else {
                if (input[14] < 1.0) {
                    var70 = 0.022341546;
                } else {
                    var70 = 0.04043398;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[14] < 1.0) {
                    var70 = 0.008160512;
                } else {
                    var70 = 0.018219683;
                }
            } else {
                if (input[0] < 23.0) {
                    var70 = 0.039779134;
                } else {
                    var70 = 0.026457725;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[0] < 29.0) {
                if (input[0] < 27.0) {
                    var70 = 0.00085576356;
                } else {
                    var70 = -0.018786918;
                }
            } else {
                if (input[0] < 30.0) {
                    var70 = -0.03328624;
                } else {
                    var70 = -0.04337772;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[0] < 30.0) {
                    var70 = 0.0010529932;
                } else {
                    var70 = -0.029601678;
                }
            } else {
                if (input[13] < 1.0) {
                    var70 = 0.022100052;
                } else {
                    var70 = 0.036070835;
                }
            }
        }
    }
    var var71;
    if (input[14] < 1.0) {
        if (input[0] < 27.0) {
            if (input[0] < 19.0) {
                if (input[0] < 17.0) {
                    var71 = 0.046665307;
                } else {
                    var71 = 0.023252005;
                }
            } else {
                if (input[0] < 24.0) {
                    var71 = 0.008941121;
                } else {
                    var71 = 0.0015582241;
                }
            }
        } else {
            if (input[0] < 29.0) {
                if (input[0] < 28.0) {
                    var71 = -0.013991511;
                } else {
                    var71 = -0.01886112;
                }
            } else {
                if (input[0] < 30.0) {
                    var71 = -0.031239558;
                } else {
                    var71 = -0.043709707;
                }
            }
        }
    } else {
        if (input[0] < 24.0) {
            if (input[0] < 22.0) {
                if (input[0] < 20.0) {
                    var71 = 0.048823282;
                } else {
                    var71 = 0.03590114;
                }
            } else {
                if (input[14] < 3.0) {
                    var71 = 0.013037416;
                } else {
                    var71 = 0.03292698;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[9] < 1.0) {
                    var71 = -0.0035925228;
                } else {
                    var71 = 0.017921515;
                }
            } else {
                if (input[0] < 30.0) {
                    var71 = 0.051295657;
                } else {
                    var71 = 0.011011017;
                }
            }
        }
    }
    var var72;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[0] < 22.0) {
                if (input[0] < 19.0) {
                    var72 = 0.048246067;
                } else {
                    var72 = 0.026487047;
                }
            } else {
                if (input[1] < 21.0) {
                    var72 = 0.021109253;
                } else {
                    var72 = -0.0003290695;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 30.0) {
                    var72 = -0.030400429;
                } else {
                    var72 = -0.042816076;
                }
            } else {
                if (input[0] < 30.0) {
                    var72 = -0.0007620605;
                } else {
                    var72 = -0.026037445;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[14] < 1.0) {
                var72 = -0.04788064;
            } else {
                if (input[1] < 28.0) {
                    var72 = -0.023676602;
                } else {
                    var72 = -0.04435634;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[14] < 5.0) {
                    var72 = -0.0062604295;
                } else {
                    var72 = 0.024806974;
                }
            } else {
                if (input[1] < 29.0) {
                    var72 = -0.0127912415;
                } else {
                    var72 = -0.04044207;
                }
            }
        }
    }
    var var73;
    if (input[14] < 2.0) {
        if (input[0] < 27.0) {
            if (input[0] < 19.0) {
                var73 = 0.044877093;
            } else {
                if (input[8] < 1.0) {
                    var73 = 0.003253152;
                } else {
                    var73 = 0.03107003;
                }
            }
        } else {
            if (input[0] < 30.0) {
                if (input[14] < 1.0) {
                    var73 = -0.018919801;
                } else {
                    var73 = -0.005373782;
                }
            } else {
                if (input[9] < 1.0) {
                    var73 = -0.041092727;
                } else {
                    var73 = 0.013717271;
                }
            }
        }
    } else {
        if (input[0] < 25.0) {
            if (input[0] < 22.0) {
                if (input[0] < 20.0) {
                    var73 = 0.04880364;
                } else {
                    var73 = 0.03846335;
                }
            } else {
                if (input[8] < 1.0) {
                    var73 = 0.017764322;
                } else {
                    var73 = 0.03355015;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[5] < 1.0) {
                    var73 = 0.012661221;
                } else {
                    var73 = -0.004877273;
                }
            } else {
                if (input[0] < 30.0) {
                    var73 = 0.04615417;
                } else {
                    var73 = 0.004643346;
                }
            }
        }
    }
    var var74;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[14] < 3.0) {
                if (input[0] < 21.0) {
                    var74 = 0.035170153;
                } else {
                    var74 = -0.0010045012;
                }
            } else {
                if (input[0] < 23.0) {
                    var74 = 0.04540686;
                } else {
                    var74 = 0.015725438;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[0] < 30.0) {
                    var74 = -0.020483106;
                } else {
                    var74 = -0.039137527;
                }
            } else {
                if (input[5] < 1.0) {
                    var74 = 0.01613446;
                } else {
                    var74 = -0.013333857;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[14] < 2.0) {
                if (input[8] < 1.0) {
                    var74 = -0.046551477;
                } else {
                    var74 = -0.007321728;
                }
            } else {
                if (input[1] < 28.0) {
                    var74 = -0.017444706;
                } else {
                    var74 = -0.040156297;
                }
            }
        } else {
            if (input[14] < 6.0) {
                if (input[8] < 1.0) {
                    var74 = -0.021406144;
                } else {
                    var74 = 0.006405387;
                }
            } else {
                if (input[5] < 1.0) {
                    var74 = 0.034971938;
                } else {
                    var74 = -0.00042517963;
                }
            }
        }
    }
    var var75;
    if (input[0] < 24.0) {
        if (input[0] < 19.0) {
            var75 = 0.047927864;
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 23.0) {
                    var75 = 0.011152348;
                } else {
                    var75 = 0.0058700587;
                }
            } else {
                if (input[6] < 1.0) {
                    var75 = 0.025017265;
                } else {
                    var75 = 0.041009538;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[0] < 29.0) {
                if (input[0] < 27.0) {
                    var75 = 0.0007447257;
                } else {
                    var75 = -0.016294729;
                }
            } else {
                if (input[0] < 30.0) {
                    var75 = -0.028787686;
                } else {
                    var75 = -0.04170453;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[3] < 1.0) {
                    var75 = -0.0037851438;
                } else {
                    var75 = 0.04650243;
                }
            } else {
                if (input[13] < 1.0) {
                    var75 = 0.012051771;
                } else {
                    var75 = 0.03216548;
                }
            }
        }
    }
    var var76;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[0] < 22.0) {
                if (input[0] < 18.0) {
                    var76 = 0.049294412;
                } else {
                    var76 = 0.026560152;
                }
            } else {
                if (input[1] < 16.0) {
                    var76 = 0.036459647;
                } else {
                    var76 = 0.0014255563;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 30.0) {
                    var76 = -0.028311715;
                } else {
                    var76 = -0.04060055;
                }
            } else {
                if (input[0] < 30.0) {
                    var76 = -0.0001656006;
                } else {
                    var76 = -0.024369424;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[14] < 1.0) {
                var76 = -0.046608504;
            } else {
                if (input[1] < 28.0) {
                    var76 = -0.023344992;
                } else {
                    var76 = -0.043586433;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var76 = 0.039811965;
                } else {
                    var76 = 0.0016615468;
                }
            } else {
                if (input[14] < 8.0) {
                    var76 = -0.028951226;
                } else {
                    var76 = 0.01976228;
                }
            }
        }
    }
    var var77;
    if (input[1] < 27.0) {
        if (input[11] < 1.0) {
            if (input[1] < 20.0) {
                if (input[1] < 13.0) {
                    var77 = 0.043828033;
                } else {
                    var77 = 0.015670953;
                }
            } else {
                if (input[14] < 1.0) {
                    var77 = -0.012397039;
                } else {
                    var77 = 0.0019784307;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[3] < 1.0) {
                    var77 = 0.03790482;
                } else {
                    var77 = 0.05322801;
                }
            } else {
                if (input[6] < 1.0) {
                    var77 = 0.011936176;
                } else {
                    var77 = 0.03338051;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[8] < 1.0) {
                if (input[9] < 1.0) {
                    var77 = -0.044587146;
                } else {
                    var77 = -0.020531146;
                }
            } else {
                if (input[9] < 1.0) {
                    var77 = -0.025390966;
                } else {
                    var77 = 0.022319047;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[4] < 1.0) {
                    var77 = -0.031081537;
                } else {
                    var77 = -0.0069347294;
                }
            } else {
                if (input[1] < 28.0) {
                    var77 = 0.028136317;
                } else {
                    var77 = -0.0032438964;
                }
            }
        }
    }
    var var78;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[0] < 21.0) {
                if (input[0] < 18.0) {
                    var78 = 0.04883844;
                } else {
                    var78 = 0.026341481;
                }
            } else {
                if (input[1] < 20.0) {
                    var78 = 0.023326758;
                } else {
                    var78 = 0.00068086496;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 30.0) {
                    var78 = -0.015206511;
                } else {
                    var78 = -0.03534624;
                }
            } else {
                if (input[11] < 1.0) {
                    var78 = 0.0011058309;
                } else {
                    var78 = 0.030344134;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[3] < 1.0) {
                if (input[8] < 1.0) {
                    var78 = -0.04394853;
                } else {
                    var78 = -0.025689265;
                }
            } else {
                if (input[6] < 1.0) {
                    var78 = -0.0069963313;
                } else {
                    var78 = 0.030351916;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[5] < 1.0) {
                    var78 = 0.0023779764;
                } else {
                    var78 = -0.025781825;
                }
            } else {
                if (input[2] < 1.0) {
                    var78 = 0.023129232;
                } else {
                    var78 = -0.014309259;
                }
            }
        }
    }
    var var79;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[11] < 1.0) {
                if (input[2] < 1.0) {
                    var79 = -0.00021502255;
                } else {
                    var79 = 0.037247684;
                }
            } else {
                if (input[10] < 1.0) {
                    var79 = 0.04117448;
                } else {
                    var79 = 0.026747474;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[11] < 1.0) {
                    var79 = -0.036880177;
                } else {
                    var79 = 0.001148831;
                }
            } else {
                if (input[14] < 8.0) {
                    var79 = -0.01092139;
                } else {
                    var79 = 0.015548582;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[9] < 1.0) {
                if (input[6] < 1.0) {
                    var79 = -0.044893466;
                } else {
                    var79 = -0.031740647;
                }
            } else {
                if (input[5] < 1.0) {
                    var79 = -0.0040064356;
                } else {
                    var79 = -0.036745436;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[14] < 5.0) {
                    var79 = 0.005015469;
                } else {
                    var79 = 0.030944934;
                }
            } else {
                if (input[2] < 1.0) {
                    var79 = -0.022895796;
                } else {
                    var79 = 0.02387481;
                }
            }
        }
    }
    var var80;
    if (input[0] < 30.0) {
        if (input[8] < 1.0) {
            if (input[0] < 27.0) {
                if (input[0] < 18.0) {
                    var80 = 0.047437765;
                } else {
                    var80 = 0.005414809;
                }
            } else {
                if (input[3] < 1.0) {
                    var80 = -0.009186658;
                } else {
                    var80 = 0.051901218;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[0] < 24.0) {
                    var80 = 0.046317384;
                } else {
                    var80 = 0.026020447;
                }
            } else {
                if (input[0] < 25.0) {
                    var80 = 0.038466204;
                } else {
                    var80 = 0.00141324;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[9] < 1.0) {
                if (input[11] < 1.0) {
                    var80 = -0.03727015;
                } else {
                    var80 = -0.003946166;
                }
            } else {
                if (input[5] < 1.0) {
                    var80 = -0.004141243;
                } else {
                    var80 = -0.019898603;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[8] < 1.0) {
                    var80 = -0.010203494;
                } else {
                    var80 = 0.025166174;
                }
            } else {
                if (input[11] < 1.0) {
                    var80 = -0.023209037;
                } else {
                    var80 = 0.0060319467;
                }
            }
        }
    }
    var var81;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[0] < 21.0) {
                if (input[0] < 18.0) {
                    var81 = 0.04850651;
                } else {
                    var81 = 0.02616786;
                }
            } else {
                if (input[1] < 15.0) {
                    var81 = 0.038540225;
                } else {
                    var81 = 0.0016811831;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 30.0) {
                    var81 = -0.026893834;
                } else {
                    var81 = -0.03914429;
                }
            } else {
                if (input[0] < 30.0) {
                    var81 = -0.00022048496;
                } else {
                    var81 = -0.02123574;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[4] < 1.0) {
                if (input[3] < 1.0) {
                    var81 = -0.043175574;
                } else {
                    var81 = 0.01186699;
                }
            } else {
                if (input[1] < 28.0) {
                    var81 = 0.005763354;
                } else {
                    var81 = -0.029585991;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[5] < 1.0) {
                    var81 = 0.005200529;
                } else {
                    var81 = -0.021401575;
                }
            } else {
                if (input[14] < 8.0) {
                    var81 = 0.039007217;
                } else {
                    var81 = -0.0104666045;
                }
            }
        }
    }
    var var82;
    if (input[14] < 1.0) {
        if (input[0] < 27.0) {
            if (input[0] < 19.0) {
                if (input[0] < 16.0) {
                    var82 = 0.047811836;
                } else {
                    var82 = 0.023631021;
                }
            } else {
                if (input[0] < 24.0) {
                    var82 = 0.0050871256;
                } else {
                    var82 = 0.0002588532;
                }
            }
        } else {
            if (input[0] < 29.0) {
                if (input[0] < 28.0) {
                    var82 = -0.011405559;
                } else {
                    var82 = -0.014689316;
                }
            } else {
                if (input[0] < 30.0) {
                    var82 = -0.02663961;
                } else {
                    var82 = -0.03872865;
                }
            }
        }
    } else {
        if (input[0] < 23.0) {
            if (input[0] < 20.0) {
                var82 = 0.04834848;
            } else {
                if (input[14] < 3.0) {
                    var82 = 0.019087613;
                } else {
                    var82 = 0.035795104;
                }
            }
        } else {
            if (input[2] < 1.0) {
                if (input[11] < 1.0) {
                    var82 = -0.002173525;
                } else {
                    var82 = 0.022303341;
                }
            } else {
                if (input[0] < 30.0) {
                    var82 = 0.034781463;
                } else {
                    var82 = 0.0017233435;
                }
            }
        }
    }
    var var83;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[11] < 1.0) {
                if (input[1] < 19.0) {
                    var83 = 0.021712396;
                } else {
                    var83 = -0.0007788143;
                }
            } else {
                if (input[5] < 1.0) {
                    var83 = 0.037492685;
                } else {
                    var83 = 0.021655766;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[8] < 1.0) {
                    var83 = -0.034833584;
                } else {
                    var83 = -0.011961803;
                }
            } else {
                if (input[7] < 1.0) {
                    var83 = -0.009291113;
                } else {
                    var83 = 0.019910188;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[8] < 1.0) {
                if (input[6] < 1.0) {
                    var83 = -0.043802124;
                } else {
                    var83 = -0.030722562;
                }
            } else {
                if (input[5] < 1.0) {
                    var83 = -0.008466875;
                } else {
                    var83 = -0.038633306;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var83 = 0.031805158;
                } else {
                    var83 = -0.0041734944;
                }
            } else {
                if (input[2] < 1.0) {
                    var83 = -0.028212745;
                } else {
                    var83 = 0.0184959;
                }
            }
        }
    }
    var var84;
    if (input[14] < 1.0) {
        if (input[0] < 27.0) {
            if (input[0] < 19.0) {
                if (input[0] < 16.0) {
                    var84 = 0.04570852;
                } else {
                    var84 = 0.022668144;
                }
            } else {
                if (input[0] < 26.0) {
                    var84 = 0.0046350965;
                } else {
                    var84 = -0.00014402391;
                }
            }
        } else {
            if (input[0] < 29.0) {
                if (input[0] < 28.0) {
                    var84 = -0.01100945;
                } else {
                    var84 = -0.014082119;
                }
            } else {
                if (input[0] < 30.0) {
                    var84 = -0.024444235;
                } else {
                    var84 = -0.03704783;
                }
            }
        }
    } else {
        if (input[0] < 24.0) {
            if (input[0] < 20.0) {
                var84 = 0.046684977;
            } else {
                if (input[12] < 1.0) {
                    var84 = 0.02918495;
                } else {
                    var84 = 0.012735838;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[9] < 1.0) {
                    var84 = -0.0024315317;
                } else {
                    var84 = 0.014532337;
                }
            } else {
                if (input[14] < 11.0) {
                    var84 = 0.044713657;
                } else {
                    var84 = 0.0031558059;
                }
            }
        }
    }
    var var85;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[1] < 17.0) {
                if (input[14] < 2.0) {
                    var85 = 0.020323379;
                } else {
                    var85 = 0.045192033;
                }
            } else {
                if (input[0] < 24.0) {
                    var85 = 0.024318723;
                } else {
                    var85 = -0.00062827446;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[8] < 1.0) {
                    var85 = -0.03406305;
                } else {
                    var85 = -0.014553671;
                }
            } else {
                if (input[5] < 1.0) {
                    var85 = 0.0010000706;
                } else {
                    var85 = -0.016368136;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[14] < 4.0) {
                if (input[14] < 1.0) {
                    var85 = -0.044926807;
                } else {
                    var85 = -0.035030942;
                }
            } else {
                if (input[1] < 28.0) {
                    var85 = 0.0011859579;
                } else {
                    var85 = -0.027379332;
                }
            }
        } else {
            if (input[14] < 7.0) {
                if (input[5] < 1.0) {
                    var85 = 0.0045399377;
                } else {
                    var85 = -0.020099634;
                }
            } else {
                if (input[12] < 1.0) {
                    var85 = 0.034886673;
                } else {
                    var85 = 0.0007723369;
                }
            }
        }
    }
    var var86;
    if (input[1] < 27.0) {
        if (input[11] < 1.0) {
            if (input[1] < 21.0) {
                if (input[1] < 11.0) {
                    var86 = 0.046863463;
                } else {
                    var86 = 0.012413372;
                }
            } else {
                if (input[2] < 1.0) {
                    var86 = -0.0054852287;
                } else {
                    var86 = 0.034035437;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[5] < 1.0) {
                    var86 = 0.042109918;
                } else {
                    var86 = 0.02307213;
                }
            } else {
                if (input[14] < 5.0) {
                    var86 = -0.0009797177;
                } else {
                    var86 = 0.026300585;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[9] < 1.0) {
                if (input[6] < 1.0) {
                    var86 = -0.042631727;
                } else {
                    var86 = -0.028916536;
                }
            } else {
                if (input[14] < 3.0) {
                    var86 = -0.000032280932;
                } else {
                    var86 = -0.026893457;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var86 = 0.026899755;
                } else {
                    var86 = -0.0023117985;
                }
            } else {
                if (input[14] < 8.0) {
                    var86 = -0.02565845;
                } else {
                    var86 = 0.020921288;
                }
            }
        }
    }
    var var87;
    if (input[14] < 1.0) {
        var87 = -0.010657306;
    } else {
        if (input[3] < 1.0) {
            if (input[11] < 1.0) {
                if (input[2] < 1.0) {
                    var87 = -0.0010597914;
                } else {
                    var87 = 0.025875678;
                }
            } else {
                if (input[5] < 1.0) {
                    var87 = 0.02919862;
                } else {
                    var87 = 0.013720433;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[8] < 1.0) {
                    var87 = 0.048857234;
                } else {
                    var87 = 0.03752924;
                }
            } else {
                if (input[2] < 1.0) {
                    var87 = 0.029904813;
                } else {
                    var87 = 0.0033844847;
                }
            }
        }
    }
    var var88;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[8] < 1.0) {
                if (input[1] < 14.0) {
                    var88 = 0.036809888;
                } else {
                    var88 = -0.0018978209;
                }
            } else {
                if (input[5] < 1.0) {
                    var88 = 0.026673034;
                } else {
                    var88 = 0.00836579;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[8] < 1.0) {
                    var88 = -0.03470495;
                } else {
                    var88 = -0.015920475;
                }
            } else {
                if (input[9] < 1.0) {
                    var88 = -0.012954294;
                } else {
                    var88 = 0.008223029;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[14] < 4.0) {
                if (input[8] < 1.0) {
                    var88 = -0.042000588;
                } else {
                    var88 = -0.022028571;
                }
            } else {
                if (input[2] < 1.0) {
                    var88 = -0.023166535;
                } else {
                    var88 = 0.026632369;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[14] < 8.0) {
                    var88 = -0.01532461;
                } else {
                    var88 = 0.021926759;
                }
            } else {
                if (input[10] < 1.0) {
                    var88 = 0.057982933;
                } else {
                    var88 = 0.009327464;
                }
            }
        }
    }
    var var89;
    if (input[0] < 25.0) {
        if (input[0] < 19.0) {
            var89 = 0.04586209;
        } else {
            if (input[14] < 2.0) {
                if (input[13] < 1.0) {
                    var89 = 0.0076848017;
                } else {
                    var89 = -0.022550395;
                }
            } else {
                if (input[8] < 1.0) {
                    var89 = 0.019905783;
                } else {
                    var89 = 0.034844343;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[0] < 29.0) {
                if (input[0] < 27.0) {
                    var89 = 0.00026162367;
                } else {
                    var89 = -0.011925588;
                }
            } else {
                if (input[0] < 30.0) {
                    var89 = -0.024504956;
                } else {
                    var89 = -0.038422924;
                }
            }
        } else {
            if (input[2] < 1.0) {
                if (input[9] < 1.0) {
                    var89 = -0.0033314505;
                } else {
                    var89 = 0.0118532805;
                }
            } else {
                if (input[0] < 30.0) {
                    var89 = 0.028378477;
                } else {
                    var89 = 0.003356844;
                }
            }
        }
    }
    var var90;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[0] < 19.0) {
                if (input[0] < 17.0) {
                    var90 = 0.04874295;
                } else {
                    var90 = 0.03587341;
                }
            } else {
                if (input[1] < 20.0) {
                    var90 = 0.020371603;
                } else {
                    var90 = 0.0010399787;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[9] < 1.0) {
                    var90 = -0.023175625;
                } else {
                    var90 = 0.0102229;
                }
            } else {
                if (input[0] < 30.0) {
                    var90 = 0.01154327;
                } else {
                    var90 = -0.0054783053;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[8] < 1.0) {
                if (input[1] < 28.0) {
                    var90 = -0.03316529;
                } else {
                    var90 = -0.04317375;
                }
            } else {
                if (input[5] < 1.0) {
                    var90 = -0.00344248;
                } else {
                    var90 = -0.03485444;
                }
            }
        } else {
            if (input[1] < 28.0) {
                if (input[7] < 1.0) {
                    var90 = 0.0047588362;
                } else {
                    var90 = 0.035381448;
                }
            } else {
                if (input[9] < 1.0) {
                    var90 = -0.03048183;
                } else {
                    var90 = -0.004275329;
                }
            }
        }
    }
    var var91;
    if (input[1] < 27.0) {
        if (input[11] < 1.0) {
            if (input[1] < 21.0) {
                if (input[1] < 13.0) {
                    var91 = 0.04278848;
                } else {
                    var91 = 0.010439539;
                }
            } else {
                if (input[3] < 1.0) {
                    var91 = -0.004439358;
                } else {
                    var91 = 0.04090475;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[13] < 1.0) {
                    var91 = 0.025009332;
                } else {
                    var91 = 0.046460666;
                }
            } else {
                if (input[1] < 19.0) {
                    var91 = 0.040110547;
                } else {
                    var91 = 0.013171256;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[1] < 28.0) {
                if (input[6] < 1.0) {
                    var91 = -0.030501379;
                } else {
                    var91 = 0.00030778526;
                }
            } else {
                if (input[3] < 1.0) {
                    var91 = -0.04180998;
                } else {
                    var91 = 0.0057044826;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[5] < 1.0) {
                    var91 = 0.0014116326;
                } else {
                    var91 = -0.020951362;
                }
            } else {
                if (input[10] < 1.0) {
                    var91 = 0.037091225;
                } else {
                    var91 = 0.0029863655;
                }
            }
        }
    }
    var var92;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[4] < 1.0) {
                if (input[1] < 21.0) {
                    var92 = 0.014712586;
                } else {
                    var92 = -0.0026022077;
                }
            } else {
                if (input[1] < 18.0) {
                    var92 = 0.04320438;
                } else {
                    var92 = 0.014697987;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[10] < 1.0) {
                    var92 = -0.0322974;
                } else {
                    var92 = -0.013196066;
                }
            } else {
                if (input[11] < 1.0) {
                    var92 = -0.0076216273;
                } else {
                    var92 = 0.012319677;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[14] < 1.0) {
                if (input[1] < 29.0) {
                    var92 = -0.039334923;
                } else {
                    var92 = -0.04766347;
                }
            } else {
                if (input[1] < 28.0) {
                    var92 = -0.01096367;
                } else {
                    var92 = -0.034906734;
                }
            }
        } else {
            if (input[14] < 6.0) {
                if (input[6] < 1.0) {
                    var92 = -0.0013091903;
                } else {
                    var92 = -0.027184475;
                }
            } else {
                if (input[1] < 29.0) {
                    var92 = 0.017411213;
                } else {
                    var92 = -0.008888527;
                }
            }
        }
    }
    var var93;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[8] < 1.0) {
                if (input[1] < 13.0) {
                    var93 = 0.042208;
                } else {
                    var93 = -0.0014308668;
                }
            } else {
                if (input[0] < 25.0) {
                    var93 = 0.038699515;
                } else {
                    var93 = 0.012151878;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[7] < 1.0) {
                    var93 = -0.031137124;
                } else {
                    var93 = 0.008186522;
                }
            } else {
                if (input[7] < 1.0) {
                    var93 = -0.007273694;
                } else {
                    var93 = 0.019663727;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[3] < 1.0) {
                if (input[1] < 28.0) {
                    var93 = -0.027286047;
                } else {
                    var93 = -0.04114076;
                }
            } else {
                if (input[6] < 1.0) {
                    var93 = -0.0062089236;
                } else {
                    var93 = 0.04381601;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[1] < 28.0) {
                    var93 = -0.0047048572;
                } else {
                    var93 = -0.028095875;
                }
            } else {
                if (input[6] < 1.0) {
                    var93 = 0.021396909;
                } else {
                    var93 = -0.006192292;
                }
            }
        }
    }
    var var94;
    if (input[1] < 27.0) {
        if (input[0] < 29.0) {
            if (input[0] < 19.0) {
                if (input[0] < 17.0) {
                    var94 = 0.048576042;
                } else {
                    var94 = 0.030799491;
                }
            } else {
                if (input[1] < 13.0) {
                    var94 = 0.04164913;
                } else {
                    var94 = 0.0018983871;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[4] < 1.0) {
                    var94 = -0.021508;
                } else {
                    var94 = -0.00066799956;
                }
            } else {
                if (input[5] < 1.0) {
                    var94 = 0.02736809;
                } else {
                    var94 = 0.009961123;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[4] < 1.0) {
                if (input[8] < 1.0) {
                    var94 = -0.0395397;
                } else {
                    var94 = -0.023446461;
                }
            } else {
                if (input[13] < 1.0) {
                    var94 = -0.025246954;
                } else {
                    var94 = 0.018946031;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[4] < 1.0) {
                    var94 = -0.026944553;
                } else {
                    var94 = 0.0059159137;
                }
            } else {
                if (input[5] < 1.0) {
                    var94 = 0.022456337;
                } else {
                    var94 = -0.008336711;
                }
            }
        }
    }
    var var95;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[0] < 22.0) {
                if (input[14] < 1.0) {
                    var95 = 0.014903018;
                } else {
                    var95 = 0.041426204;
                }
            } else {
                if (input[1] < 16.0) {
                    var95 = 0.029457752;
                } else {
                    var95 = 0.00010161069;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[14] < 1.0) {
                    var95 = -0.033697095;
                } else {
                    var95 = -0.01879659;
                }
            } else {
                if (input[11] < 1.0) {
                    var95 = 0.0033030137;
                } else {
                    var95 = 0.039495397;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[14] < 1.0) {
                if (input[0] < 28.0) {
                    var95 = -0.0000068106124;
                } else {
                    var95 = -0.043266296;
                }
            } else {
                if (input[1] < 28.0) {
                    var95 = -0.010019758;
                } else {
                    var95 = -0.035896953;
                }
            }
        } else {
            if (input[1] < 28.0) {
                if (input[7] < 1.0) {
                    var95 = 0.0053432183;
                } else {
                    var95 = 0.038943592;
                }
            } else {
                if (input[5] < 1.0) {
                    var95 = 0.0072459797;
                } else {
                    var95 = -0.022073032;
                }
            }
        }
    }
    var var96;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[0] < 21.0) {
                if (input[0] < 18.0) {
                    var96 = 0.046721082;
                } else {
                    var96 = 0.023668846;
                }
            } else {
                if (input[1] < 21.0) {
                    var96 = 0.015323171;
                } else {
                    var96 = -0.0013614132;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[11] < 1.0) {
                    var96 = -0.027486086;
                } else {
                    var96 = 0.0019602978;
                }
            } else {
                if (input[5] < 1.0) {
                    var96 = 0.004355836;
                } else {
                    var96 = -0.012372363;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[14] < 1.0) {
                if (input[0] < 28.0) {
                    var96 = -0.008894339;
                } else {
                    var96 = -0.042174738;
                }
            } else {
                if (input[1] < 28.0) {
                    var96 = -0.0091236;
                } else {
                    var96 = -0.033534717;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var96 = 0.031069646;
                } else {
                    var96 = -0.0008603042;
                }
            } else {
                if (input[14] < 8.0) {
                    var96 = -0.017692132;
                } else {
                    var96 = 0.016157363;
                }
            }
        }
    }
    var var97;
    if (input[8] < 1.0) {
        if (input[0] < 29.0) {
            if (input[9] < 1.0) {
                if (input[0] < 18.0) {
                    var97 = 0.043569725;
                } else {
                    var97 = -0.003751043;
                }
            } else {
                if (input[0] < 28.0) {
                    var97 = 0.027717462;
                } else {
                    var97 = 0.012014097;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[3] < 1.0) {
                    var97 = -0.022120468;
                } else {
                    var97 = 0.059480187;
                }
            } else {
                if (input[14] < 6.0) {
                    var97 = 0.04774405;
                } else {
                    var97 = 0.0014036697;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[0] < 24.0) {
                var97 = 0.044830907;
            } else {
                if (input[14] < 4.0) {
                    var97 = 0.018030133;
                } else {
                    var97 = 0.028698532;
                }
            }
        } else {
            if (input[0] < 25.0) {
                if (input[0] < 20.0) {
                    var97 = 0.046146628;
                } else {
                    var97 = 0.024804303;
                }
            } else {
                if (input[13] < 1.0) {
                    var97 = -0.010330776;
                } else {
                    var97 = 0.008808993;
                }
            }
        }
    }
    var var98;
    if (input[2] < 1.0) {
        if (input[0] < 28.0) {
            if (input[0] < 19.0) {
                if (input[0] < 17.0) {
                    var98 = 0.046883103;
                } else {
                    var98 = 0.02724841;
                }
            } else {
                if (input[4] < 1.0) {
                    var98 = 0.0019578533;
                } else {
                    var98 = 0.016307352;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 29.0) {
                    var98 = -0.011670962;
                } else {
                    var98 = -0.025564322;
                }
            } else {
                if (input[5] < 1.0) {
                    var98 = 0.004959396;
                } else {
                    var98 = -0.008803719;
                }
            }
        }
    } else {
        if (input[0] < 25.0) {
            var98 = 0.041878726;
        } else {
            if (input[0] < 30.0) {
                if (input[10] < 1.0) {
                    var98 = 0.030844942;
                } else {
                    var98 = 0.02240887;
                }
            } else {
                if (input[14] < 10.0) {
                    var98 = 0.009976685;
                } else {
                    var98 = -0.029953882;
                }
            }
        }
    }
    var var99;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[0] < 20.0) {
                if (input[14] < 1.0) {
                    var99 = 0.023802346;
                } else {
                    var99 = 0.046783313;
                }
            } else {
                if (input[1] < 13.0) {
                    var99 = 0.04189935;
                } else {
                    var99 = 0.000752523;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[8] < 1.0) {
                    var99 = -0.027945427;
                } else {
                    var99 = -0.0089267;
                }
            } else {
                if (input[7] < 1.0) {
                    var99 = -0.008992376;
                } else {
                    var99 = 0.017010743;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[8] < 1.0) {
                if (input[1] < 28.0) {
                    var99 = -0.027549723;
                } else {
                    var99 = -0.0409217;
                }
            } else {
                if (input[14] < 3.0) {
                    var99 = 0.004939595;
                } else {
                    var99 = -0.023014395;
                }
            }
        } else {
            if (input[1] < 28.0) {
                if (input[13] < 1.0) {
                    var99 = -0.008240014;
                } else {
                    var99 = 0.031748485;
                }
            } else {
                if (input[6] < 1.0) {
                    var99 = -0.0022695423;
                } else {
                    var99 = -0.022172574;
                }
            }
        }
    }
    var var100;
    if (input[1] < 27.0) {
        if (input[3] < 1.0) {
            if (input[9] < 1.0) {
                if (input[1] < 21.0) {
                    var100 = 0.011878885;
                } else {
                    var100 = -0.003784255;
                }
            } else {
                if (input[1] < 19.0) {
                    var100 = 0.044277232;
                } else {
                    var100 = 0.013987196;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[6] < 1.0) {
                    var100 = 0.036398035;
                } else {
                    var100 = 0.048083577;
                }
            } else {
                if (input[2] < 1.0) {
                    var100 = 0.03149317;
                } else {
                    var100 = -0.0068467096;
                }
            }
        }
    } else {
        if (input[14] < 2.0) {
            if (input[14] < 1.0) {
                var100 = -0.041831255;
            } else {
                if (input[1] < 28.0) {
                    var100 = -0.011788701;
                } else {
                    var100 = -0.032611802;
                }
            }
        } else {
            if (input[14] < 6.0) {
                if (input[5] < 1.0) {
                    var100 = -0.007190168;
                } else {
                    var100 = -0.0286303;
                }
            } else {
                if (input[7] < 1.0) {
                    var100 = -0.0038725846;
                } else {
                    var100 = 0.027535263;
                }
            }
        }
    }
    var var101;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[3] < 1.0) {
                if (input[1] < 13.0) {
                    var101 = 0.03993277;
                } else {
                    var101 = 0.00069725706;
                }
            } else {
                if (input[7] < 1.0) {
                    var101 = 0.040996842;
                } else {
                    var101 = 0.008327753;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[4] < 1.0) {
                    var101 = -0.027558455;
                } else {
                    var101 = -0.010292309;
                }
            } else {
                if (input[5] < 1.0) {
                    var101 = 0.006105011;
                } else {
                    var101 = -0.008024524;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[14] < 1.0) {
                if (input[0] < 28.0) {
                    var101 = -0.0064651915;
                } else {
                    var101 = -0.040906888;
                }
            } else {
                if (input[1] < 28.0) {
                    var101 = -0.010420392;
                } else {
                    var101 = -0.032995302;
                }
            }
        } else {
            if (input[1] < 29.0) {
                if (input[7] < 1.0) {
                    var101 = -0.0042568385;
                } else {
                    var101 = 0.027710706;
                }
            } else {
                if (input[3] < 1.0) {
                    var101 = -0.029634137;
                } else {
                    var101 = 0.0013268887;
                }
            }
        }
    }
    var var102;
    if (input[1] < 27.0) {
        if (input[0] < 24.0) {
            if (input[0] < 19.0) {
                var102 = 0.04512252;
            } else {
                if (input[14] < 3.0) {
                    var102 = 0.00879988;
                } else {
                    var102 = 0.033444922;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[1] < 21.0) {
                    var102 = 0.011377914;
                } else {
                    var102 = -0.0037937406;
                }
            } else {
                if (input[0] < 30.0) {
                    var102 = 0.038481742;
                } else {
                    var102 = 0.003037444;
                }
            }
        }
    } else {
        if (input[14] < 2.0) {
            if (input[8] < 1.0) {
                if (input[6] < 1.0) {
                    var102 = -0.03946583;
                } else {
                    var102 = -0.013553566;
                }
            } else {
                if (input[1] < 28.0) {
                    var102 = 0.027801832;
                } else {
                    var102 = 0.00017026783;
                }
            }
        } else {
            if (input[1] < 28.0) {
                if (input[7] < 1.0) {
                    var102 = -0.0020175418;
                } else {
                    var102 = 0.023594312;
                }
            } else {
                if (input[8] < 1.0) {
                    var102 = -0.028293593;
                } else {
                    var102 = -0.009670778;
                }
            }
        }
    }
    var var103;
    if (input[4] < 1.0) {
        if (input[3] < 1.0) {
            if (input[11] < 1.0) {
                if (input[8] < 1.0) {
                    var103 = -0.006257935;
                } else {
                    var103 = 0.0049580312;
                }
            } else {
                if (input[5] < 1.0) {
                    var103 = 0.027557833;
                } else {
                    var103 = 0.0029082324;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[2] < 1.0) {
                    var103 = 0.048580598;
                } else {
                    var103 = 0.018780781;
                }
            } else {
                if (input[2] < 1.0) {
                    var103 = 0.017548358;
                } else {
                    var103 = 0.046378296;
                }
            }
        }
    } else {
        if (input[2] < 1.0) {
            if (input[13] < 1.0) {
                if (input[3] < 1.0) {
                    var103 = 0.0044271457;
                } else {
                    var103 = 0.042287663;
                }
            } else {
                if (input[11] < 1.0) {
                    var103 = 0.014230152;
                } else {
                    var103 = 0.033291824;
                }
            }
        } else {
            if (input[14] < 5.0) {
                var103 = 0.04402563;
            } else {
                if (input[6] < 1.0) {
                    var103 = 0.011719903;
                } else {
                    var103 = 0.027695054;
                }
            }
        }
    }
    var var104;
    if (input[1] < 27.0) {
        if (input[9] < 1.0) {
            if (input[1] < 13.0) {
                if (input[1] < 10.0) {
                    var104 = 0.048320804;
                } else {
                    var104 = 0.023284882;
                }
            } else {
                if (input[3] < 1.0) {
                    var104 = -0.0027518482;
                } else {
                    var104 = 0.0347234;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[1] < 22.0) {
                    var104 = 0.04680952;
                } else {
                    var104 = 0.020164173;
                }
            } else {
                if (input[1] < 18.0) {
                    var104 = 0.037551638;
                } else {
                    var104 = 0.008130227;
                }
            }
        }
    } else {
        if (input[14] < 2.0) {
            if (input[9] < 1.0) {
                if (input[8] < 1.0) {
                    var104 = -0.038363777;
                } else {
                    var104 = -0.00006401544;
                }
            } else {
                var104 = 0.012695596;
            }
        } else {
            if (input[1] < 28.0) {
                if (input[7] < 1.0) {
                    var104 = -0.0036737733;
                } else {
                    var104 = 0.016333688;
                }
            } else {
                if (input[3] < 1.0) {
                    var104 = -0.021053193;
                } else {
                    var104 = 0.013039567;
                }
            }
        }
    }
    var var105;
    if (input[0] < 24.0) {
        if (input[0] < 19.0) {
            if (input[0] < 18.0) {
                var105 = 0.045569364;
            } else {
                if (input[10] < 1.0) {
                    var105 = 0.031059403;
                } else {
                    var105 = 0.0052793003;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[8] < 1.0) {
                    var105 = 0.006528377;
                } else {
                    var105 = 0.02892892;
                }
            } else {
                if (input[5] < 1.0) {
                    var105 = 0.038466137;
                } else {
                    var105 = 0.025385438;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[0] < 27.0) {
                if (input[0] < 25.0) {
                    var105 = 0.0037894968;
                } else {
                    var105 = 0.0022225212;
                }
            } else {
                if (input[0] < 29.0) {
                    var105 = -0.009762345;
                } else {
                    var105 = -0.024635252;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[8] < 1.0) {
                    var105 = 0.0022350147;
                } else {
                    var105 = 0.020151436;
                }
            } else {
                if (input[2] < 1.0) {
                    var105 = -0.0066801966;
                } else {
                    var105 = 0.022381281;
                }
            }
        }
    }
    var var106;
    if (input[1] < 28.0) {
        if (input[8] < 1.0) {
            if (input[0] < 29.0) {
                if (input[0] < 18.0) {
                    var106 = 0.04566906;
                } else {
                    var106 = -0.000080037964;
                }
            } else {
                if (input[10] < 1.0) {
                    var106 = -0.021480506;
                } else {
                    var106 = -0.0008958596;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[10] < 1.0) {
                    var106 = 0.028529957;
                } else {
                    var106 = 0.013702245;
                }
            } else {
                if (input[0] < 25.0) {
                    var106 = 0.032185115;
                } else {
                    var106 = -0.0010831516;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[3] < 1.0) {
                if (input[8] < 1.0) {
                    var106 = -0.038906436;
                } else {
                    var106 = -0.02486336;
                }
            } else {
                if (input[1] < 29.0) {
                    var106 = 0.021204887;
                } else {
                    var106 = -0.007152566;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[11] < 1.0) {
                    var106 = -0.03222074;
                } else {
                    var106 = 0.019807989;
                }
            } else {
                if (input[6] < 1.0) {
                    var106 = 0.019407311;
                } else {
                    var106 = -0.011684212;
                }
            }
        }
    }
    var var107;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[0] < 19.0) {
                if (input[0] < 17.0) {
                    var107 = 0.046518516;
                } else {
                    var107 = 0.02978212;
                }
            } else {
                if (input[1] < 13.0) {
                    var107 = 0.038588494;
                } else {
                    var107 = 0.00080710417;
                }
            }
        } else {
            if (input[13] < 1.0) {
                if (input[9] < 1.0) {
                    var107 = -0.024735173;
                } else {
                    var107 = -0.0043863184;
                }
            } else {
                if (input[8] < 1.0) {
                    var107 = -0.015158305;
                } else {
                    var107 = 0.02028335;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[14] < 1.0) {
                if (input[1] < 29.0) {
                    var107 = -0.03490094;
                } else {
                    var107 = -0.044875678;
                }
            } else {
                if (input[1] < 28.0) {
                    var107 = -0.010162577;
                } else {
                    var107 = -0.03340501;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[4] < 1.0) {
                    var107 = -0.020375405;
                } else {
                    var107 = -0.0025644319;
                }
            } else {
                if (input[11] < 1.0) {
                    var107 = 0.019467462;
                } else {
                    var107 = -0.00485389;
                }
            }
        }
    }
    var var108;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[3] < 1.0) {
                if (input[1] < 12.0) {
                    var108 = 0.041770335;
                } else {
                    var108 = 0.0013474417;
                }
            } else {
                if (input[14] < 8.0) {
                    var108 = 0.03907492;
                } else {
                    var108 = 0.02313604;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[8] < 1.0) {
                    var108 = -0.02519745;
                } else {
                    var108 = -0.0087280525;
                }
            } else {
                if (input[14] < 10.0) {
                    var108 = -0.0023051195;
                } else {
                    var108 = -0.029291099;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[1] < 29.0) {
                if (input[0] < 29.0) {
                    var108 = -0.032645583;
                } else {
                    var108 = -0.0049510305;
                }
            } else {
                var108 = -0.043792307;
            }
        } else {
            if (input[1] < 28.0) {
                if (input[5] < 1.0) {
                    var108 = 0.008005386;
                } else {
                    var108 = -0.013881939;
                }
            } else {
                if (input[8] < 1.0) {
                    var108 = -0.03064147;
                } else {
                    var108 = -0.008873812;
                }
            }
        }
    }
    var var109;
    if (input[0] < 25.0) {
        if (input[0] < 19.0) {
            if (input[0] < 17.0) {
                var109 = 0.046347555;
            } else {
                if (input[8] < 1.0) {
                    var109 = 0.019517293;
                } else {
                    var109 = 0.03891694;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[2] < 1.0) {
                    var109 = 0.0073241154;
                } else {
                    var109 = 0.037888248;
                }
            } else {
                if (input[3] < 1.0) {
                    var109 = 0.031222759;
                } else {
                    var109 = 0.006635818;
                }
            }
        }
    } else {
        if (input[1] < 21.0) {
            if (input[1] < 11.0) {
                var109 = 0.04580119;
            } else {
                if (input[8] < 1.0) {
                    var109 = 0.0055930507;
                } else {
                    var109 = 0.026511699;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[0] < 28.0) {
                    var109 = 0.0010328281;
                } else {
                    var109 = -0.011437054;
                }
            } else {
                if (input[3] < 1.0) {
                    var109 = 0.005942237;
                } else {
                    var109 = 0.03038445;
                }
            }
        }
    }
    var var110;
    if (input[1] < 28.0) {
        if (input[11] < 1.0) {
            if (input[2] < 1.0) {
                if (input[1] < 14.0) {
                    var110 = 0.030078573;
                } else {
                    var110 = -0.002446357;
                }
            } else {
                if (input[1] < 26.0) {
                    var110 = 0.010913365;
                } else {
                    var110 = 0.030122533;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[14] < 5.0) {
                    var110 = 0.024373027;
                } else {
                    var110 = 0.036921296;
                }
            } else {
                if (input[6] < 1.0) {
                    var110 = 0.001019338;
                } else {
                    var110 = 0.019986995;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[2] < 1.0) {
                if (input[3] < 1.0) {
                    var110 = -0.03616822;
                } else {
                    var110 = -0.004339615;
                }
            } else {
                var110 = 0.0031415485;
            }
        } else {
            if (input[3] < 1.0) {
                if (input[6] < 1.0) {
                    var110 = 0.0027533271;
                } else {
                    var110 = -0.020755274;
                }
            } else {
                if (input[14] < 8.0) {
                    var110 = -0.008325444;
                } else {
                    var110 = 0.030495783;
                }
            }
        }
    }
    var var111;
    if (input[0] < 26.0) {
        if (input[0] < 18.0) {
            if (input[0] < 17.0) {
                var111 = 0.046961132;
            } else {
                if (input[14] < 1.0) {
                    var111 = -0.0014834398;
                } else {
                    var111 = 0.03854432;
                }
            }
        } else {
            if (input[14] < 3.0) {
                if (input[6] < 1.0) {
                    var111 = 0.005666569;
                } else {
                    var111 = 0.018788697;
                }
            } else {
                if (input[0] < 25.0) {
                    var111 = 0.028015086;
                } else {
                    var111 = 0.0129822;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[0] < 29.0) {
                if (input[0] < 27.0) {
                    var111 = 0.0025627322;
                } else {
                    var111 = -0.008270446;
                }
            } else {
                if (input[0] < 30.0) {
                    var111 = -0.016320199;
                } else {
                    var111 = -0.028585687;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[8] < 1.0) {
                    var111 = 0.0026416366;
                } else {
                    var111 = 0.017236881;
                }
            } else {
                if (input[2] < 1.0) {
                    var111 = -0.0058407793;
                } else {
                    var111 = 0.020073023;
                }
            }
        }
    }
    var var112;
    if (input[1] < 27.0) {
        if (input[9] < 1.0) {
            if (input[1] < 21.0) {
                if (input[1] < 10.0) {
                    var112 = 0.04608233;
                } else {
                    var112 = 0.0079119215;
                }
            } else {
                if (input[2] < 1.0) {
                    var112 = -0.003907792;
                } else {
                    var112 = 0.025665184;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[1] < 22.0) {
                    var112 = 0.041487306;
                } else {
                    var112 = 0.019405074;
                }
            } else {
                if (input[13] < 1.0) {
                    var112 = 0.0021377718;
                } else {
                    var112 = 0.018754324;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[14] < 1.0) {
                if (input[1] < 29.0) {
                    var112 = -0.033959642;
                } else {
                    var112 = -0.043998133;
                }
            } else {
                if (input[1] < 28.0) {
                    var112 = -0.00802107;
                } else {
                    var112 = -0.028381098;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[1] < 29.0) {
                    var112 = 0.019171244;
                } else {
                    var112 = -0.003697558;
                }
            } else {
                if (input[3] < 1.0) {
                    var112 = -0.013099215;
                } else {
                    var112 = 0.019960314;
                }
            }
        }
    }
    var var113;
    if (input[1] < 27.0) {
        if (input[11] < 1.0) {
            if (input[0] < 29.0) {
                if (input[0] < 19.0) {
                    var113 = 0.040457696;
                } else {
                    var113 = 0.0005700424;
                }
            } else {
                if (input[14] < 1.0) {
                    var113 = -0.021983301;
                } else {
                    var113 = -0.0071234787;
                }
            }
        } else {
            if (input[0] < 25.0) {
                if (input[14] < 9.0) {
                    var113 = 0.041967012;
                } else {
                    var113 = 0.01638585;
                }
            } else {
                if (input[10] < 1.0) {
                    var113 = 0.025289852;
                } else {
                    var113 = 0.009619038;
                }
            }
        }
    } else {
        if (input[14] < 2.0) {
            if (input[8] < 1.0) {
                if (input[0] < 29.0) {
                    var113 = -0.036327984;
                } else {
                    var113 = -0.00327381;
                }
            } else {
                if (input[1] < 28.0) {
                    var113 = 0.037960272;
                } else {
                    var113 = -0.007719286;
                }
            }
        } else {
            if (input[1] < 28.0) {
                if (input[7] < 1.0) {
                    var113 = -0.0017171148;
                } else {
                    var113 = 0.018689873;
                }
            } else {
                if (input[3] < 1.0) {
                    var113 = -0.021501122;
                } else {
                    var113 = 0.020674895;
                }
            }
        }
    }
    var var114;
    if (input[1] < 27.0) {
        if (input[0] < 30.0) {
            if (input[0] < 18.0) {
                var114 = 0.043968447;
            } else {
                if (input[1] < 13.0) {
                    var114 = 0.036705356;
                } else {
                    var114 = 0.00094135245;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[11] < 1.0) {
                    var114 = -0.02115344;
                } else {
                    var114 = 0.009283769;
                }
            } else {
                if (input[7] < 1.0) {
                    var114 = -0.00223049;
                } else {
                    var114 = 0.009733879;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[7] < 1.0) {
                if (input[3] < 1.0) {
                    var114 = -0.028879626;
                } else {
                    var114 = 0.017781174;
                }
            } else {
                if (input[12] < 1.0) {
                    var114 = 0.026708676;
                } else {
                    var114 = -0.002320281;
                }
            }
        } else {
            if (input[13] < 1.0) {
                if (input[11] < 1.0) {
                    var114 = -0.015133462;
                } else {
                    var114 = 0.007704911;
                }
            } else {
                if (input[10] < 1.0) {
                    var114 = 0.053541947;
                } else {
                    var114 = -0.006154059;
                }
            }
        }
    }
    var var115;
    if (input[11] < 1.0) {
        if (input[1] < 28.0) {
            if (input[3] < 1.0) {
                if (input[1] < 16.0) {
                    var115 = 0.022307944;
                } else {
                    var115 = -0.0025555396;
                }
            } else {
                if (input[5] < 1.0) {
                    var115 = 0.043824308;
                } else {
                    var115 = 0.019323273;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[1] < 29.0) {
                    var115 = -0.029010018;
                } else {
                    var115 = -0.04126157;
                }
            } else {
                if (input[5] < 1.0) {
                    var115 = -0.007436896;
                } else {
                    var115 = -0.025848418;
                }
            }
        }
    } else {
        if (input[13] < 1.0) {
            if (input[1] < 22.0) {
                if (input[1] < 16.0) {
                    var115 = 0.04380417;
                } else {
                    var115 = 0.024213709;
                }
            } else {
                if (input[14] < 2.0) {
                    var115 = 0.0378752;
                } else {
                    var115 = 0.005143687;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[14] < 10.0) {
                    var115 = 0.0409224;
                } else {
                    var115 = -0.02504839;
                }
            } else {
                if (input[14] < 6.0) {
                    var115 = -0.00975317;
                } else {
                    var115 = 0.020222323;
                }
            }
        }
    }
    var var116;
    if (input[1] < 21.0) {
        if (input[1] < 10.0) {
            var116 = 0.048242595;
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 27.0) {
                    var116 = 0.037322465;
                } else {
                    var116 = 0.007453604;
                }
            } else {
                if (input[1] < 18.0) {
                    var116 = 0.043226372;
                } else {
                    var116 = 0.015074461;
                }
            }
        }
    } else {
        if (input[0] < 28.0) {
            if (input[0] < 18.0) {
                var116 = 0.04452184;
            } else {
                if (input[6] < 1.0) {
                    var116 = 0.002079247;
                } else {
                    var116 = 0.015911495;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[1] < 24.0) {
                    var116 = -0.0036132482;
                } else {
                    var116 = -0.022165848;
                }
            } else {
                if (input[3] < 1.0) {
                    var116 = -0.003495592;
                } else {
                    var116 = 0.02861175;
                }
            }
        }
    }
    var var117;
    if (input[8] < 1.0) {
        if (input[1] < 27.0) {
            if (input[0] < 30.0) {
                if (input[6] < 1.0) {
                    var117 = -0.0022325085;
                } else {
                    var117 = 0.008873204;
                }
            } else {
                if (input[9] < 1.0) {
                    var117 = -0.021903804;
                } else {
                    var117 = 0.0010669905;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[6] < 1.0) {
                    var117 = -0.03386927;
                } else {
                    var117 = 0.0013866796;
                }
            } else {
                if (input[14] < 6.0) {
                    var117 = -0.013236269;
                } else {
                    var117 = 0.021931095;
                }
            }
        }
    } else {
        if (input[0] < 25.0) {
            if (input[0] < 22.0) {
                var117 = 0.043143764;
            } else {
                if (input[14] < 6.0) {
                    var117 = 0.032919627;
                } else {
                    var117 = -0.003093297;
                }
            }
        } else {
            if (input[1] < 17.0) {
                if (input[14] < 2.0) {
                    var117 = 0.009575753;
                } else {
                    var117 = 0.042395502;
                }
            } else {
                if (input[10] < 1.0) {
                    var117 = 0.011751324;
                } else {
                    var117 = -0.0011504374;
                }
            }
        }
    }
    var var118;
    if (input[0] < 20.0) {
        if (input[14] < 1.0) {
            if (input[0] < 15.0) {
                var118 = 0.042341262;
            } else {
                if (input[0] < 18.0) {
                    var118 = 0.002828055;
                } else {
                    var118 = 0.00925234;
                }
            }
        } else {
            var118 = 0.044032868;
        }
    } else {
        if (input[9] < 1.0) {
            if (input[1] < 28.0) {
                if (input[0] < 30.0) {
                    var118 = -0.0009400739;
                } else {
                    var118 = -0.019240659;
                }
            } else {
                if (input[3] < 1.0) {
                    var118 = -0.0304303;
                } else {
                    var118 = 0.029502243;
                }
            }
        } else {
            if (input[1] < 18.0) {
                var118 = 0.041319825;
            } else {
                if (input[13] < 1.0) {
                    var118 = 0.0042193304;
                } else {
                    var118 = 0.017188512;
                }
            }
        }
    }
    var var119;
    if (input[2] < 1.0) {
        if (input[1] < 27.0) {
            if (input[0] < 30.0) {
                if (input[1] < 12.0) {
                    var119 = 0.038361587;
                } else {
                    var119 = 0.00017714982;
                }
            } else {
                if (input[4] < 1.0) {
                    var119 = -0.02127566;
                } else {
                    var119 = -0.0025575683;
                }
            }
        } else {
            if (input[14] < 4.0) {
                if (input[14] < 1.0) {
                    var119 = -0.03232085;
                } else {
                    var119 = -0.019553866;
                }
            } else {
                if (input[5] < 1.0) {
                    var119 = 0.013609848;
                } else {
                    var119 = -0.012701663;
                }
            }
        }
    } else {
        if (input[14] < 5.0) {
            if (input[0] < 28.0) {
                var119 = 0.046462413;
            } else {
                if (input[14] < 3.0) {
                    var119 = 0.008108749;
                } else {
                    var119 = 0.02711369;
                }
            }
        } else {
            if (input[0] < 21.0) {
                var119 = 0.04075726;
            } else {
                if (input[1] < 22.0) {
                    var119 = 0.025063014;
                } else {
                    var119 = 0.0070983465;
                }
            }
        }
    }
    var var120;
    if (input[0] < 23.0) {
        if (input[0] < 18.0) {
            var120 = 0.04479488;
        } else {
            if (input[14] < 3.0) {
                if (input[13] < 1.0) {
                    var120 = 0.009262812;
                } else {
                    var120 = -0.025998643;
                }
            } else {
                if (input[3] < 1.0) {
                    var120 = 0.034087103;
                } else {
                    var120 = 0.006964821;
                }
            }
        }
    } else {
        if (input[1] < 21.0) {
            if (input[1] < 10.0) {
                var120 = 0.045485966;
            } else {
                if (input[9] < 1.0) {
                    var120 = 0.00562817;
                } else {
                    var120 = 0.027925912;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[2] < 1.0) {
                    var120 = 0.0019844063;
                } else {
                    var120 = 0.023126937;
                }
            } else {
                if (input[14] < 1.0) {
                    var120 = -0.015893912;
                } else {
                    var120 = -0.0025489966;
                }
            }
        }
    }
    var var121;
    if (input[0] < 25.0) {
        if (input[0] < 19.0) {
            if (input[14] < 1.0) {
                if (input[0] < 16.0) {
                    var121 = 0.0392167;
                } else {
                    var121 = 0.0020110037;
                }
            } else {
                var121 = 0.045523506;
            }
        } else {
            if (input[8] < 1.0) {
                if (input[9] < 1.0) {
                    var121 = 0.0048818514;
                } else {
                    var121 = 0.03063932;
                }
            } else {
                if (input[14] < 9.0) {
                    var121 = 0.028354524;
                } else {
                    var121 = -0.001834589;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[1] < 10.0) {
                var121 = 0.045156356;
            } else {
                if (input[13] < 1.0) {
                    var121 = 0.0034215623;
                } else {
                    var121 = 0.015092822;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 28.0) {
                    var121 = -0.0022261683;
                } else {
                    var121 = -0.018710284;
                }
            } else {
                if (input[1] < 26.0) {
                    var121 = -0.008344246;
                } else {
                    var121 = 0.0014132004;
                }
            }
        }
    }
    var var122;
    if (input[3] < 1.0) {
        if (input[1] < 28.0) {
            if (input[0] < 19.0) {
                var122 = 0.041516572;
            } else {
                if (input[1] < 11.0) {
                    var122 = 0.042592537;
                } else {
                    var122 = -0.0007800308;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[1] < 29.0) {
                    var122 = -0.024341648;
                } else {
                    var122 = -0.037962954;
                }
            } else {
                if (input[9] < 1.0) {
                    var122 = -0.01377962;
                } else {
                    var122 = 0.0052125202;
                }
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[0] < 30.0) {
                if (input[0] < 29.0) {
                    var122 = 0.029675877;
                } else {
                    var122 = 0.05850727;
                }
            } else {
                if (input[10] < 1.0) {
                    var122 = -0.020208111;
                } else {
                    var122 = 0.014865358;
                }
            }
        } else {
            if (input[14] < 6.0) {
                var122 = 0.03511232;
            } else {
                if (input[9] < 1.0) {
                    var122 = -0.034762997;
                } else {
                    var122 = 0.011067404;
                }
            }
        }
    }
    var var123;
    if (input[11] < 1.0) {
        if (input[0] < 28.0) {
            if (input[0] < 17.0) {
                var123 = 0.042749386;
            } else {
                if (input[9] < 1.0) {
                    var123 = 0.00150564;
                } else {
                    var123 = 0.01658048;
                }
            }
        } else {
            if (input[1] < 24.0) {
                if (input[1] < 10.0) {
                    var123 = 0.046506464;
                } else {
                    var123 = 0.0027268012;
                }
            } else {
                if (input[14] < 1.0) {
                    var123 = -0.020056194;
                } else {
                    var123 = -0.005050804;
                }
            }
        }
    } else {
        if (input[10] < 1.0) {
            if (input[5] < 1.0) {
                if (input[13] < 1.0) {
                    var123 = 0.023258433;
                } else {
                    var123 = 0.043251753;
                }
            } else {
                if (input[0] < 29.0) {
                    var123 = 0.019554649;
                } else {
                    var123 = -0.01080177;
                }
            }
        } else {
            if (input[14] < 5.0) {
                if (input[1] < 20.0) {
                    var123 = 0.033537634;
                } else {
                    var123 = -0.014183538;
                }
            } else {
                if (input[0] < 25.0) {
                    var123 = 0.0338277;
                } else {
                    var123 = 0.009620613;
                }
            }
        }
    }
    var var124;
    if (input[0] < 23.0) {
        if (input[0] < 18.0) {
            var124 = 0.042757057;
        } else {
            if (input[8] < 1.0) {
                if (input[5] < 1.0) {
                    var124 = 0.008512007;
                } else {
                    var124 = 0.023426129;
                }
            } else {
                if (input[3] < 1.0) {
                    var124 = 0.03330284;
                } else {
                    var124 = -0.0037763626;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[1] < 22.0) {
                if (input[5] < 1.0) {
                    var124 = 0.00890795;
                } else {
                    var124 = -0.011180225;
                }
            } else {
                if (input[0] < 28.0) {
                    var124 = -0.00069300755;
                } else {
                    var124 = -0.009673117;
                }
            }
        } else {
            if (input[13] < 1.0) {
                if (input[0] < 28.0) {
                    var124 = 0.011335546;
                } else {
                    var124 = -0.00038507482;
                }
            } else {
                if (input[1] < 19.0) {
                    var124 = 0.04273771;
                } else {
                    var124 = 0.013088072;
                }
            }
        }
    }
    var var125;
    if (input[11] < 1.0) {
        if (input[1] < 27.0) {
            if (input[0] < 29.0) {
                if (input[2] < 1.0) {
                    var125 = 0.00056596723;
                } else {
                    var125 = 0.0211349;
                }
            } else {
                if (input[14] < 1.0) {
                    var125 = -0.019615464;
                } else {
                    var125 = -0.005680621;
                }
            }
        } else {
            if (input[14] < 1.0) {
                if (input[0] < 28.0) {
                    var125 = 0.0016011583;
                } else {
                    var125 = -0.0340436;
                }
            } else {
                if (input[1] < 30.0) {
                    var125 = -0.00836986;
                } else {
                    var125 = -0.0347449;
                }
            }
        }
    } else {
        if (input[10] < 1.0) {
            if (input[0] < 30.0) {
                if (input[7] < 1.0) {
                    var125 = 0.027996037;
                } else {
                    var125 = 0.0063912855;
                }
            } else {
                if (input[8] < 1.0) {
                    var125 = -0.012285306;
                } else {
                    var125 = 0.017547362;
                }
            }
        } else {
            if (input[0] < 25.0) {
                if (input[14] < 9.0) {
                    var125 = 0.040041283;
                } else {
                    var125 = 0.009324177;
                }
            } else {
                if (input[1] < 25.0) {
                    var125 = 0.019738656;
                } else {
                    var125 = -0.0016988451;
                }
            }
        }
    }
    var var126;
    if (input[3] < 1.0) {
        if (input[0] < 25.0) {
            if (input[8] < 1.0) {
                if (input[0] < 17.0) {
                    var126 = 0.039934292;
                } else {
                    var126 = 0.005191429;
                }
            } else {
                if (input[0] < 23.0) {
                    var126 = 0.038305294;
                } else {
                    var126 = 0.02013089;
                }
            }
        } else {
            if (input[1] < 24.0) {
                if (input[1] < 10.0) {
                    var126 = 0.043704905;
                } else {
                    var126 = 0.0029375616;
                }
            } else {
                if (input[14] < 1.0) {
                    var126 = -0.01030942;
                } else {
                    var126 = -0.0012092819;
                }
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[13] < 1.0) {
                if (input[14] < 7.0) {
                    var126 = 0.037962865;
                } else {
                    var126 = 0.006751317;
                }
            } else {
                if (input[2] < 1.0) {
                    var126 = 0.005181599;
                } else {
                    var126 = 0.0364844;
                }
            }
        } else {
            if (input[2] < 1.0) {
                if (input[0] < 28.0) {
                    var126 = -0.005143722;
                } else {
                    var126 = 0.025156556;
                }
            } else {
                if (input[1] < 25.0) {
                    var126 = -0.0005919605;
                } else {
                    var126 = -0.029082924;
                }
            }
        }
    }
    var var127;
    if (input[11] < 1.0) {
        if (input[0] < 30.0) {
            if (input[1] < 28.0) {
                if (input[2] < 1.0) {
                    var127 = -0.00014237655;
                } else {
                    var127 = 0.019440671;
                }
            } else {
                if (input[8] < 1.0) {
                    var127 = -0.028018504;
                } else {
                    var127 = -0.004299123;
                }
            }
        } else {
            if (input[13] < 1.0) {
                if (input[9] < 1.0) {
                    var127 = -0.021094663;
                } else {
                    var127 = -0.0017760355;
                }
            } else {
                if (input[8] < 1.0) {
                    var127 = -0.008130449;
                } else {
                    var127 = 0.011624032;
                }
            }
        }
    } else {
        if (input[0] < 25.0) {
            if (input[7] < 1.0) {
                var127 = 0.03898681;
            } else {
                if (input[0] < 22.0) {
                    var127 = 0.02265568;
                } else {
                    var127 = -0.00043598446;
                }
            }
        } else {
            if (input[1] < 22.0) {
                if (input[1] < 19.0) {
                    var127 = 0.035949152;
                } else {
                    var127 = 0.022611314;
                }
            } else {
                if (input[6] < 1.0) {
                    var127 = 0.0026232135;
                } else {
                    var127 = 0.013705504;
                }
            }
        }
    }
    var var128;
    if (input[4] < 1.0) {
        if (input[9] < 1.0) {
            if (input[1] < 27.0) {
                if (input[0] < 29.0) {
                    var128 = -0.0012205923;
                } else {
                    var128 = -0.012380505;
                }
            } else {
                if (input[1] < 30.0) {
                    var128 = -0.021872472;
                } else {
                    var128 = -0.03961588;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[10] < 1.0) {
                    var128 = 0.027345264;
                } else {
                    var128 = 0.009247654;
                }
            } else {
                if (input[1] < 19.0) {
                    var128 = 0.03544374;
                } else {
                    var128 = -0.004780254;
                }
            }
        }
    } else {
        if (input[1] < 18.0) {
            if (input[14] < 3.0) {
                if (input[1] < 15.0) {
                    var128 = -0.0070069456;
                } else {
                    var128 = 0.019374333;
                }
            } else {
                var128 = 0.03693292;
            }
        } else {
            if (input[0] < 22.0) {
                if (input[0] < 21.0) {
                    var128 = 0.038770724;
                } else {
                    var128 = 0.020372257;
                }
            } else {
                if (input[1] < 26.0) {
                    var128 = -0.0015234173;
                } else {
                    var128 = 0.0078074634;
                }
            }
        }
    }
    var var129;
    if (input[3] < 1.0) {
        if (input[1] < 28.0) {
            if (input[8] < 1.0) {
                if (input[1] < 21.0) {
                    var129 = 0.0062440815;
                } else {
                    var129 = -0.002800116;
                }
            } else {
                if (input[5] < 1.0) {
                    var129 = 0.017560275;
                } else {
                    var129 = -0.0016875932;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[1] < 29.0) {
                    var129 = -0.019010698;
                } else {
                    var129 = -0.033190727;
                }
            } else {
                if (input[5] < 1.0) {
                    var129 = 0.011854888;
                } else {
                    var129 = -0.023221163;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[2] < 1.0) {
                if (input[1] < 26.0) {
                    var129 = 0.027467653;
                } else {
                    var129 = 0.050269146;
                }
            } else {
                if (input[6] < 1.0) {
                    var129 = -0.0029734136;
                } else {
                    var129 = 0.016410124;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[2] < 1.0) {
                    var129 = 0.014695086;
                } else {
                    var129 = 0.037522297;
                }
            } else {
                if (input[11] < 1.0) {
                    var129 = 0.015485182;
                } else {
                    var129 = -0.024316844;
                }
            }
        }
    }
    var var130;
    if (input[3] < 1.0) {
        if (input[0] < 24.0) {
            if (input[0] < 17.0) {
                var130 = 0.042548046;
            } else {
                if (input[6] < 1.0) {
                    var130 = 0.006015584;
                } else {
                    var130 = 0.028446004;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[0] < 30.0) {
                    var130 = -0.0024260196;
                } else {
                    var130 = -0.016838804;
                }
            } else {
                if (input[13] < 1.0) {
                    var130 = 0.0024055252;
                } else {
                    var130 = 0.012616902;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[6] < 1.0) {
                if (input[11] < 1.0) {
                    var130 = 0.025369046;
                } else {
                    var130 = -0.001142854;
                }
            } else {
                if (input[4] < 1.0) {
                    var130 = 0.052170336;
                } else {
                    var130 = 0.024483493;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[0] < 28.0) {
                    var130 = 0.037713345;
                } else {
                    var130 = 0.016233219;
                }
            } else {
                if (input[11] < 1.0) {
                    var130 = 0.0036722792;
                } else {
                    var130 = 0.02285075;
                }
            }
        }
    }
    var var131;
    if (input[1] < 13.0) {
        if (input[1] < 10.0) {
            var131 = 0.046730522;
        } else {
            if (input[14] < 2.0) {
                if (input[14] < 1.0) {
                    var131 = 0.009725268;
                } else {
                    var131 = -0.0091152955;
                }
            } else {
                if (input[14] < 7.0) {
                    var131 = 0.04014599;
                } else {
                    var131 = -0.0024566355;
                }
            }
        }
    } else {
        if (input[2] < 1.0) {
            if (input[0] < 27.0) {
                if (input[0] < 18.0) {
                    var131 = 0.03902737;
                } else {
                    var131 = 0.0038409636;
                }
            } else {
                if (input[1] < 23.0) {
                    var131 = 0.0040781144;
                } else {
                    var131 = -0.005784525;
                }
            }
        } else {
            if (input[14] < 5.0) {
                if (input[1] < 26.0) {
                    var131 = 0.008112664;
                } else {
                    var131 = 0.03636708;
                }
            } else {
                if (input[0] < 21.0) {
                    var131 = 0.037919965;
                } else {
                    var131 = 0.009461719;
                }
            }
        }
    }
    var var132;
    if (input[9] < 1.0) {
        if (input[0] < 30.0) {
            if (input[0] < 17.0) {
                if (input[0] < 16.0) {
                    var132 = 0.043756943;
                } else {
                    var132 = 0.016913848;
                }
            } else {
                if (input[8] < 1.0) {
                    var132 = -0.00206131;
                } else {
                    var132 = 0.0058671036;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[10] < 1.0) {
                    var132 = -0.021443632;
                } else {
                    var132 = -0.0069711544;
                }
            } else {
                if (input[5] < 1.0) {
                    var132 = 0.025722265;
                } else {
                    var132 = -0.020365167;
                }
            }
        }
    } else {
        if (input[0] < 25.0) {
            if (input[0] < 22.0) {
                var132 = 0.042958017;
            } else {
                if (input[14] < 9.0) {
                    var132 = 0.025710499;
                } else {
                    var132 = -0.013514315;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[13] < 1.0) {
                    var132 = 0.01052408;
                } else {
                    var132 = 0.027757345;
                }
            } else {
                if (input[13] < 1.0) {
                    var132 = -0.00085551705;
                } else {
                    var132 = 0.010040992;
                }
            }
        }
    }
    var var133;
    if (input[1] < 10.0) {
        var133 = 0.046396796;
    } else {
        if (input[0] < 26.0) {
            if (input[0] < 18.0) {
                if (input[14] < 1.0) {
                    var133 = 0.026165828;
                } else {
                    var133 = 0.046194963;
                }
            } else {
                if (input[9] < 1.0) {
                    var133 = 0.004847327;
                } else {
                    var133 = 0.025049819;
                }
            }
        } else {
            if (input[1] < 24.0) {
                if (input[5] < 1.0) {
                    var133 = 0.00615742;
                } else {
                    var133 = -0.004192355;
                }
            } else {
                if (input[1] < 26.0) {
                    var133 = -0.016601052;
                } else {
                    var133 = -0.0020685024;
                }
            }
        }
    }
    var var134;
    if (input[1] < 28.0) {
        if (input[6] < 1.0) {
            if (input[8] < 1.0) {
                if (input[0] < 28.0) {
                    var134 = 0.0018001115;
                } else {
                    var134 = -0.005137841;
                }
            } else {
                if (input[5] < 1.0) {
                    var134 = 0.015977083;
                } else {
                    var134 = -0.003715387;
                }
            }
        } else {
            if (input[1] < 19.0) {
                if (input[5] < 1.0) {
                    var134 = 0.033776205;
                } else {
                    var134 = 0.01913215;
                }
            } else {
                if (input[0] < 28.0) {
                    var134 = 0.014841869;
                } else {
                    var134 = 0.0014962367;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[3] < 1.0) {
                if (input[1] < 30.0) {
                    var134 = -0.024374442;
                } else {
                    var134 = -0.0370488;
                }
            } else {
                if (input[12] < 1.0) {
                    var134 = 0.0017678026;
                } else {
                    var134 = 0.02034937;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var134 = 0.012829423;
                } else {
                    var134 = -0.010605664;
                }
            } else {
                if (input[2] < 1.0) {
                    var134 = -0.021329455;
                } else {
                    var134 = 0.008710275;
                }
            }
        }
    }
    var var135;
    if (input[3] < 1.0) {
        if (input[9] < 1.0) {
            if (input[1] < 28.0) {
                if (input[1] < 13.0) {
                    var135 = 0.031274226;
                } else {
                    var135 = -0.0014348719;
                }
            } else {
                if (input[1] < 30.0) {
                    var135 = -0.020147434;
                } else {
                    var135 = -0.036580633;
                }
            }
        } else {
            if (input[0] < 25.0) {
                if (input[13] < 1.0) {
                    var135 = 0.02768713;
                } else {
                    var135 = 0.04436686;
                }
            } else {
                if (input[1] < 18.0) {
                    var135 = 0.04136139;
                } else {
                    var135 = 0.0058674156;
                }
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[0] < 30.0) {
                if (input[0] < 29.0) {
                    var135 = 0.02496039;
                } else {
                    var135 = 0.05041718;
                }
            } else {
                if (input[12] < 1.0) {
                    var135 = -0.015408875;
                } else {
                    var135 = 0.014126233;
                }
            }
        } else {
            if (input[2] < 1.0) {
                if (input[1] < 27.0) {
                    var135 = 0.032170564;
                } else {
                    var135 = -0.0060366127;
                }
            } else {
                if (input[13] < 1.0) {
                    var135 = -0.04168656;
                } else {
                    var135 = 0.0102453595;
                }
            }
        }
    }
    var var136;
    if (input[11] < 1.0) {
        if (input[2] < 1.0) {
            if (input[0] < 30.0) {
                if (input[0] < 18.0) {
                    var136 = 0.037606634;
                } else {
                    var136 = -0.0010921357;
                }
            } else {
                if (input[8] < 1.0) {
                    var136 = -0.017376563;
                } else {
                    var136 = -0.0055929604;
                }
            }
        } else {
            if (input[14] < 8.0) {
                if (input[0] < 28.0) {
                    var136 = 0.025183102;
                } else {
                    var136 = 0.00893842;
                }
            } else {
                if (input[0] < 29.0) {
                    var136 = 0.04128005;
                } else {
                    var136 = 0.009151546;
                }
            }
        }
    } else {
        if (input[10] < 1.0) {
            if (input[5] < 1.0) {
                if (input[14] < 4.0) {
                    var136 = 0.021718895;
                } else {
                    var136 = 0.03336547;
                }
            } else {
                if (input[9] < 1.0) {
                    var136 = 0.0048476597;
                } else {
                    var136 = 0.0323718;
                }
            }
        } else {
            if (input[14] < 6.0) {
                if (input[0] < 26.0) {
                    var136 = 0.026449917;
                } else {
                    var136 = -0.009497408;
                }
            } else {
                if (input[12] < 1.0) {
                    var136 = 0.024333812;
                } else {
                    var136 = 0.00574031;
                }
            }
        }
    }
    var var137;
    if (input[3] < 1.0) {
        if (input[1] < 28.0) {
            if (input[1] < 10.0) {
                var137 = 0.04387289;
            } else {
                if (input[0] < 28.0) {
                    var137 = 0.0035147765;
                } else {
                    var137 = -0.0026907362;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[8] < 1.0) {
                    var137 = -0.03077813;
                } else {
                    var137 = -0.010777738;
                }
            } else {
                if (input[5] < 1.0) {
                    var137 = 0.0090682525;
                } else {
                    var137 = -0.011348159;
                }
            }
        }
    } else {
        if (input[2] < 1.0) {
            if (input[5] < 1.0) {
                if (input[1] < 26.0) {
                    var137 = 0.024730645;
                } else {
                    var137 = 0.046720058;
                }
            } else {
                if (input[11] < 1.0) {
                    var137 = 0.008340992;
                } else {
                    var137 = 0.027715987;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[0] < 25.0) {
                    var137 = 0.023477523;
                } else {
                    var137 = -0.015620989;
                }
            } else {
                if (input[9] < 1.0) {
                    var137 = 0.034303185;
                } else {
                    var137 = 0.0002672601;
                }
            }
        }
    }
    var var138;
    if (input[11] < 1.0) {
        if (input[1] < 27.0) {
            if (input[0] < 30.0) {
                if (input[9] < 1.0) {
                    var138 = -0.00038550288;
                } else {
                    var138 = 0.009839146;
                }
            } else {
                if (input[4] < 1.0) {
                    var138 = -0.015671028;
                } else {
                    var138 = -0.0013741745;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[14] < 1.0) {
                    var138 = -0.028220518;
                } else {
                    var138 = -0.011046822;
                }
            } else {
                if (input[1] < 30.0) {
                    var138 = 0.02710341;
                } else {
                    var138 = -0.0055577434;
                }
            }
        }
    } else {
        if (input[0] < 25.0) {
            if (input[14] < 9.0) {
                var138 = 0.035498995;
            } else {
                if (input[0] < 21.0) {
                    var138 = 0.01826991;
                } else {
                    var138 = -0.012507128;
                }
            }
        } else {
            if (input[1] < 25.0) {
                if (input[5] < 1.0) {
                    var138 = 0.027784778;
                } else {
                    var138 = 0.013113843;
                }
            } else {
                if (input[14] < 2.0) {
                    var138 = 0.03792139;
                } else {
                    var138 = 0.0038662876;
                }
            }
        }
    }
    var var139;
    if (input[0] < 25.0) {
        if (input[8] < 1.0) {
            if (input[9] < 1.0) {
                if (input[0] < 16.0) {
                    var139 = 0.04049357;
                } else {
                    var139 = 0.0043663974;
                }
            } else {
                var139 = 0.035517648;
            }
        } else {
            if (input[0] < 20.0) {
                var139 = 0.04474552;
            } else {
                if (input[5] < 1.0) {
                    var139 = 0.031867176;
                } else {
                    var139 = 0.016424112;
                }
            }
        }
    } else {
        if (input[1] < 12.0) {
            if (input[1] < 9.0) {
                var139 = 0.04477729;
            } else {
                if (input[8] < 1.0) {
                    var139 = 0.011174427;
                } else {
                    var139 = 0.037369546;
                }
            }
        } else {
            if (input[1] < 29.0) {
                if (input[9] < 1.0) {
                    var139 = -0.0022128536;
                } else {
                    var139 = 0.006133963;
                }
            } else {
                if (input[8] < 1.0) {
                    var139 = -0.03337566;
                } else {
                    var139 = -0.0058533954;
                }
            }
        }
    }
    var var140;
    if (input[3] < 1.0) {
        if (input[1] < 11.0) {
            if (input[1] < 9.0) {
                var140 = 0.04403414;
            } else {
                var140 = 0.022889147;
            }
        } else {
            if (input[0] < 25.0) {
                if (input[0] < 17.0) {
                    var140 = 0.04230274;
                } else {
                    var140 = 0.006128417;
                }
            } else {
                if (input[1] < 24.0) {
                    var140 = 0.0025699881;
                } else {
                    var140 = -0.0037803946;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[1] < 22.0) {
                if (input[12] < 1.0) {
                    var140 = -0.008881695;
                } else {
                    var140 = 0.028090894;
                }
            } else {
                if (input[6] < 1.0) {
                    var140 = 0.025934586;
                } else {
                    var140 = 0.04468478;
                }
            }
        } else {
            if (input[1] < 29.0) {
                if (input[1] < 18.0) {
                    var140 = 0.032967847;
                } else {
                    var140 = 0.012031377;
                }
            } else {
                if (input[13] < 1.0) {
                    var140 = -0.025515541;
                } else {
                    var140 = -0.00007902392;
                }
            }
        }
    }
    var var141;
    if (input[11] < 1.0) {
        if (input[1] < 21.0) {
            if (input[1] < 10.0) {
                if (input[1] < 9.0) {
                    var141 = 0.043147635;
                } else {
                    var141 = 0.017184539;
                }
            } else {
                if (input[5] < 1.0) {
                    var141 = 0.00857636;
                } else {
                    var141 = -0.007937454;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[0] < 18.0) {
                    var141 = 0.037457447;
                } else {
                    var141 = 0.0015832613;
                }
            } else {
                if (input[4] < 1.0) {
                    var141 = -0.0066617886;
                } else {
                    var141 = 0.0019017471;
                }
            }
        }
    } else {
        if (input[1] < 25.0) {
            if (input[4] < 1.0) {
                if (input[7] < 1.0) {
                    var141 = 0.017411424;
                } else {
                    var141 = -0.012807682;
                }
            } else {
                if (input[3] < 1.0) {
                    var141 = 0.030621532;
                } else {
                    var141 = 0.0075307684;
                }
            }
        } else {
            if (input[0] < 25.0) {
                if (input[7] < 1.0) {
                    var141 = 0.034002688;
                } else {
                    var141 = 0.008380963;
                }
            } else {
                if (input[10] < 1.0) {
                    var141 = 0.0139639815;
                } else {
                    var141 = -0.00065050664;
                }
            }
        }
    }
    var var142;
    if (input[3] < 1.0) {
        if (input[1] < 29.0) {
            if (input[1] < 11.0) {
                if (input[1] < 9.0) {
                    var142 = 0.04323497;
                } else {
                    var142 = 0.021666782;
                }
            } else {
                if (input[0] < 22.0) {
                    var142 = 0.0154011715;
                } else {
                    var142 = -0.0010539711;
                }
            }
        } else {
            if (input[8] < 1.0) {
                var142 = -0.03321715;
            } else {
                if (input[5] < 1.0) {
                    var142 = 0.025799954;
                } else {
                    var142 = -0.022801125;
                }
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[0] < 29.0) {
                if (input[6] < 1.0) {
                    var142 = 0.011420086;
                } else {
                    var142 = 0.028352572;
                }
            } else {
                if (input[0] < 30.0) {
                    var142 = 0.05701694;
                } else {
                    var142 = 0.0021142943;
                }
            }
        } else {
            if (input[2] < 1.0) {
                if (input[0] < 28.0) {
                    var142 = -0.01141149;
                } else {
                    var142 = 0.01877331;
                }
            } else {
                if (input[1] < 25.0) {
                    var142 = 0.0058025448;
                } else {
                    var142 = -0.023985628;
                }
            }
        }
    }
    var var143;
    if (input[8] < 1.0) {
        if (input[3] < 1.0) {
            if (input[12] < 1.0) {
                if (input[14] < 1.0) {
                    var143 = -0.0035758324;
                } else {
                    var143 = 0.0029274065;
                }
            } else {
                if (input[4] < 1.0) {
                    var143 = -0.011475668;
                } else {
                    var143 = 0.0024654556;
                }
            }
        } else {
            if (input[14] < 7.0) {
                if (input[13] < 1.0) {
                    var143 = 0.027511254;
                } else {
                    var143 = 0.013189721;
                }
            } else {
                if (input[9] < 1.0) {
                    var143 = 0.021319292;
                } else {
                    var143 = -0.020101195;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[10] < 1.0) {
                if (input[13] < 1.0) {
                    var143 = 0.018371632;
                } else {
                    var143 = 0.028447403;
                }
            } else {
                if (input[14] < 4.0) {
                    var143 = -0.0015191141;
                } else {
                    var143 = 0.011567834;
                }
            }
        } else {
            if (input[14] < 8.0) {
                if (input[10] < 1.0) {
                    var143 = 0.0010131827;
                } else {
                    var143 = -0.010689416;
                }
            } else {
                if (input[13] < 1.0) {
                    var143 = -0.0010919208;
                } else {
                    var143 = 0.016021814;
                }
            }
        }
    }
    var var144;
    if (input[1] < 27.0) {
        if (input[1] < 10.0) {
            var144 = 0.042941332;
        } else {
            if (input[0] < 18.0) {
                if (input[0] < 17.0) {
                    var144 = 0.04229767;
                } else {
                    var144 = 0.017231977;
                }
            } else {
                if (input[6] < 1.0) {
                    var144 = -0.0013347607;
                } else {
                    var144 = 0.005104765;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[7] < 1.0) {
                if (input[1] < 29.0) {
                    var144 = -0.015849657;
                } else {
                    var144 = -0.030124485;
                }
            } else {
                if (input[12] < 1.0) {
                    var144 = 0.026898375;
                } else {
                    var144 = -0.008676038;
                }
            }
        } else {
            if (input[1] < 30.0) {
                if (input[5] < 1.0) {
                    var144 = 0.011037807;
                } else {
                    var144 = -0.0045819306;
                }
            } else {
                if (input[11] < 1.0) {
                    var144 = -0.032668956;
                } else {
                    var144 = 0.02070242;
                }
            }
        }
    }
    var var145;
    if (input[1] < 14.0) {
        if (input[14] < 2.0) {
            if (input[1] < 9.0) {
                var145 = 0.04224504;
            } else {
                if (input[14] < 1.0) {
                    var145 = 0.00984469;
                } else {
                    var145 = -0.013031796;
                }
            }
        } else {
            var145 = 0.040528536;
        }
    } else {
        if (input[0] < 19.0) {
            if (input[14] < 1.0) {
                if (input[0] < 15.0) {
                    var145 = 0.03686048;
                } else {
                    var145 = 0.0010642074;
                }
            } else {
                var145 = 0.044088397;
            }
        } else {
            if (input[1] < 28.0) {
                if (input[9] < 1.0) {
                    var145 = -0.0012822369;
                } else {
                    var145 = 0.006945429;
                }
            } else {
                if (input[9] < 1.0) {
                    var145 = -0.02371329;
                } else {
                    var145 = -0.0027728619;
                }
            }
        }
    }
    var var146;
    if (input[4] < 1.0) {
        if (input[1] < 23.0) {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var146 = 0.005778337;
                } else {
                    var146 = 0.023054188;
                }
            } else {
                if (input[13] < 1.0) {
                    var146 = -0.01622281;
                } else {
                    var146 = 0.009231905;
                }
            }
        } else {
            if (input[0] < 28.0) {
                if (input[2] < 1.0) {
                    var146 = 0.0010640108;
                } else {
                    var146 = 0.029133646;
                }
            } else {
                if (input[14] < 1.0) {
                    var146 = -0.0142362835;
                } else {
                    var146 = -0.0036975562;
                }
            }
        }
    } else {
        if (input[13] < 1.0) {
            if (input[9] < 1.0) {
                if (input[7] < 1.0) {
                    var146 = 0.0070856744;
                } else {
                    var146 = -0.015121183;
                }
            } else {
                if (input[1] < 26.0) {
                    var146 = -0.021433212;
                } else {
                    var146 = 0.00007582621;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[14] < 3.0) {
                    var146 = -0.01015098;
                } else {
                    var146 = 0.024404481;
                }
            } else {
                if (input[1] < 23.0) {
                    var146 = 0.024886165;
                } else {
                    var146 = 0.004988305;
                }
            }
        }
    }
    var var147;
    if (input[1] < 24.0) {
        if (input[1] < 10.0) {
            var147 = 0.042207412;
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var147 = 0.0049105887;
                } else {
                    var147 = 0.017113842;
                }
            } else {
                if (input[13] < 1.0) {
                    var147 = -0.009396022;
                } else {
                    var147 = 0.00918252;
                }
            }
        }
    } else {
        if (input[1] < 26.0) {
            if (input[1] < 25.0) {
                if (input[6] < 1.0) {
                    var147 = -0.0058630942;
                } else {
                    var147 = 0.0074585597;
                }
            } else {
                if (input[13] < 1.0) {
                    var147 = -0.029227627;
                } else {
                    var147 = -0.015784392;
                }
            }
        } else {
            if (input[2] < 1.0) {
                if (input[0] < 30.0) {
                    var147 = 0.00023172561;
                } else {
                    var147 = -0.01154276;
                }
            } else {
                if (input[10] < 1.0) {
                    var147 = 0.02835822;
                } else {
                    var147 = 0.0096247755;
                }
            }
        }
    }
    var var148;
    if (input[1] < 20.0) {
        if (input[14] < 2.0) {
            if (input[1] < 9.0) {
                var148 = 0.03686081;
            } else {
                if (input[6] < 1.0) {
                    var148 = 0.0026159354;
                } else {
                    var148 = 0.024296412;
                }
            }
        } else {
            if (input[1] < 18.0) {
                if (input[1] < 16.0) {
                    var148 = 0.036944248;
                } else {
                    var148 = 0.021894913;
                }
            } else {
                if (input[13] < 1.0) {
                    var148 = -0.0024997594;
                } else {
                    var148 = 0.019105028;
                }
            }
        }
    } else {
        if (input[1] < 28.0) {
            if (input[11] < 1.0) {
                if (input[2] < 1.0) {
                    var148 = -0.0016981947;
                } else {
                    var148 = 0.014529749;
                }
            } else {
                if (input[10] < 1.0) {
                    var148 = 0.018543644;
                } else {
                    var148 = 0.0035375808;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[1] < 29.0) {
                    var148 = -0.015345424;
                } else {
                    var148 = -0.03259879;
                }
            } else {
                if (input[6] < 1.0) {
                    var148 = -0.0042344998;
                } else {
                    var148 = -0.017660467;
                }
            }
        }
    }
    var var149;
    if (input[3] < 1.0) {
        if (input[0] < 30.0) {
            if (input[0] < 16.0) {
                var149 = 0.042056087;
            } else {
                if (input[8] < 1.0) {
                    var149 = -0.000640855;
                } else {
                    var149 = 0.005383737;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[13] < 1.0) {
                    var149 = -0.015095129;
                } else {
                    var149 = -0.0013057304;
                }
            } else {
                if (input[7] < 1.0) {
                    var149 = -0.003923628;
                } else {
                    var149 = 0.0202066;
                }
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[6] < 1.0) {
                if (input[13] < 1.0) {
                    var149 = 0.022537023;
                } else {
                    var149 = -0.0045165773;
                }
            } else {
                if (input[1] < 22.0) {
                    var149 = 0.008937716;
                } else {
                    var149 = 0.030496527;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[1] < 28.0) {
                    var149 = -0.009394343;
                } else {
                    var149 = 0.028519077;
                }
            } else {
                if (input[13] < 1.0) {
                    var149 = -0.040979978;
                } else {
                    var149 = -0.0036282365;
                }
            }
        }
    }
    var var150;
    if (input[0] < 17.0) {
        var150 = 0.04362496;
    } else {
        if (input[1] < 10.0) {
            var150 = 0.041693415;
        } else {
            if (input[6] < 1.0) {
                if (input[8] < 1.0) {
                    var150 = -0.0031459;
                } else {
                    var150 = 0.0046850042;
                }
            } else {
                if (input[0] < 30.0) {
                    var150 = 0.005012971;
                } else {
                    var150 = -0.012999537;
                }
            }
        }
    }
    var var151;
    if (input[1] < 27.0) {
        if (input[11] < 1.0) {
            if (input[3] < 1.0) {
                if (input[0] < 29.0) {
                    var151 = 0.00042339085;
                } else {
                    var151 = -0.006252009;
                }
            } else {
                if (input[7] < 1.0) {
                    var151 = 0.022034356;
                } else {
                    var151 = -0.018520754;
                }
            }
        } else {
            if (input[0] < 25.0) {
                if (input[14] < 9.0) {
                    var151 = 0.034901608;
                } else {
                    var151 = -0.0005523284;
                }
            } else {
                if (input[1] < 17.0) {
                    var151 = 0.035979655;
                } else {
                    var151 = 0.0073628724;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            if (input[0] < 29.0) {
                if (input[1] < 29.0) {
                    var151 = -0.021683408;
                } else {
                    var151 = -0.03420716;
                }
            } else {
                var151 = 0.013576078;
            }
        } else {
            if (input[1] < 28.0) {
                if (input[7] < 1.0) {
                    var151 = -0.0038752854;
                } else {
                    var151 = 0.020411003;
                }
            } else {
                if (input[8] < 1.0) {
                    var151 = -0.021920826;
                } else {
                    var151 = -0.003538393;
                }
            }
        }
    }
    var var152;
    if (input[9] < 1.0) {
        if (input[2] < 1.0) {
            if (input[5] < 1.0) {
                if (input[8] < 1.0) {
                    var152 = -0.001111028;
                } else {
                    var152 = 0.013413218;
                }
            } else {
                if (input[4] < 1.0) {
                    var152 = -0.00796967;
                } else {
                    var152 = 0.0009900338;
                }
            }
        } else {
            if (input[12] < 1.0) {
                if (input[13] < 1.0) {
                    var152 = 0.02459569;
                } else {
                    var152 = 0.010101068;
                }
            } else {
                if (input[13] < 1.0) {
                    var152 = -0.0037857622;
                } else {
                    var152 = 0.015952693;
                }
            }
        }
    } else {
        if (input[13] < 1.0) {
            if (input[14] < 4.0) {
                if (input[14] < 2.0) {
                    var152 = 0.020126168;
                } else {
                    var152 = 0.01055803;
                }
            } else {
                if (input[14] < 7.0) {
                    var152 = -0.0010912529;
                } else {
                    var152 = -0.013313557;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[11] < 1.0) {
                    var152 = 0.018877601;
                } else {
                    var152 = 0.03710941;
                }
            } else {
                if (input[8] < 1.0) {
                    var152 = 0.0036296677;
                } else {
                    var152 = 0.014886277;
                }
            }
        }
    }
    var var153;
    if (input[11] < 1.0) {
        if (input[2] < 1.0) {
            if (input[5] < 1.0) {
                if (input[14] < 1.0) {
                    var153 = -0.0026404269;
                } else {
                    var153 = 0.0049728714;
                }
            } else {
                if (input[0] < 23.0) {
                    var153 = 0.023311403;
                } else {
                    var153 = -0.0070886365;
                }
            }
        } else {
            if (input[14] < 5.0) {
                if (input[0] < 28.0) {
                    var153 = 0.03646984;
                } else {
                    var153 = 0.01466621;
                }
            } else {
                if (input[13] < 1.0) {
                    var153 = -0.0022218775;
                } else {
                    var153 = 0.017700981;
                }
            }
        }
    } else {
        if (input[10] < 1.0) {
            if (input[13] < 1.0) {
                if (input[7] < 1.0) {
                    var153 = 0.017559323;
                } else {
                    var153 = -0.008207551;
                }
            } else {
                if (input[5] < 1.0) {
                    var153 = 0.040005267;
                } else {
                    var153 = 0.017157294;
                }
            }
        } else {
            if (input[0] < 25.0) {
                if (input[7] < 1.0) {
                    var153 = 0.031520784;
                } else {
                    var153 = -0.003987504;
                }
            } else {
                if (input[14] < 5.0) {
                    var153 = -0.014497732;
                } else {
                    var153 = 0.0034459592;
                }
            }
        }
    }
    var var154;
    if (input[0] < 28.0) {
        if (input[0] < 16.0) {
            var154 = 0.044699624;
        } else {
            if (input[12] < 1.0) {
                if (input[6] < 1.0) {
                    var154 = 0.0029523713;
                } else {
                    var154 = 0.015682686;
                }
            } else {
                if (input[8] < 1.0) {
                    var154 = -0.009965681;
                } else {
                    var154 = 0.007852243;
                }
            }
        }
    } else {
        if (input[1] < 24.0) {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var154 = 0.0033483848;
                } else {
                    var154 = 0.017384687;
                }
            } else {
                if (input[1] < 17.0) {
                    var154 = 0.02013765;
                } else {
                    var154 = -0.00893773;
                }
            }
        } else {
            if (input[1] < 26.0) {
                if (input[1] < 25.0) {
                    var154 = -0.0024285926;
                } else {
                    var154 = -0.026267353;
                }
            } else {
                if (input[8] < 1.0) {
                    var154 = -0.0056217243;
                } else {
                    var154 = 0.0050138547;
                }
            }
        }
    }
    var var155;
    if (input[0] < 30.0) {
        if (input[0] < 19.0) {
            if (input[0] < 15.0) {
                var155 = 0.04367521;
            } else {
                if (input[14] < 1.0) {
                    var155 = 0.00043850276;
                } else {
                    var155 = 0.030504508;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var155 = 0.00039352445;
                } else {
                    var155 = -0.0060001365;
                }
            } else {
                if (input[13] < 1.0) {
                    var155 = 0.0020403569;
                } else {
                    var155 = 0.0103988685;
                }
            }
        }
    } else {
        if (input[14] < 1.0) {
            var155 = -0.016585635;
        } else {
            if (input[5] < 1.0) {
                if (input[8] < 1.0) {
                    var155 = -0.006828215;
                } else {
                    var155 = 0.014685713;
                }
            } else {
                if (input[6] < 1.0) {
                    var155 = -0.0058597005;
                } else {
                    var155 = -0.021638108;
                }
            }
        }
    }
    var var156;
    if (input[9] < 1.0) {
        if (input[1] < 28.0) {
            if (input[1] < 10.0) {
                var156 = 0.039901584;
            } else {
                if (input[3] < 1.0) {
                    var156 = -0.001256848;
                } else {
                    var156 = 0.018022846;
                }
            }
        } else {
            if (input[1] < 30.0) {
                if (input[2] < 1.0) {
                    var156 = -0.01587072;
                } else {
                    var156 = 0.010866696;
                }
            } else {
                var156 = -0.03290492;
            }
        }
    } else {
        if (input[1] < 18.0) {
            var156 = 0.037994698;
        } else {
            if (input[0] < 25.0) {
                if (input[5] < 1.0) {
                    var156 = 0.035202324;
                } else {
                    var156 = 0.013952889;
                }
            } else {
                if (input[10] < 1.0) {
                    var156 = 0.011290795;
                } else {
                    var156 = 0.00064931146;
                }
            }
        }
    }
    var var157;
    if (input[1] < 21.0) {
        if (input[1] < 10.0) {
            var157 = 0.04054498;
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var157 = 0.0059973663;
                } else {
                    var157 = 0.0218471;
                }
            } else {
                if (input[1] < 17.0) {
                    var157 = 0.015043266;
                } else {
                    var157 = -0.009277116;
                }
            }
        }
    } else {
        if (input[0] < 28.0) {
            if (input[0] < 16.0) {
                var157 = 0.041287597;
            } else {
                if (input[2] < 1.0) {
                    var157 = 0.002116159;
                } else {
                    var157 = 0.019036552;
                }
            }
        } else {
            if (input[13] < 1.0) {
                if (input[3] < 1.0) {
                    var157 = -0.005435857;
                } else {
                    var157 = 0.019820537;
                }
            } else {
                if (input[4] < 1.0) {
                    var157 = 0.00038928966;
                } else {
                    var157 = 0.01189123;
                }
            }
        }
    }
    var var158;
    if (input[0] < 19.0) {
        if (input[14] < 1.0) {
            if (input[0] < 15.0) {
                var158 = 0.03416225;
            } else {
                if (input[0] < 18.0) {
                    var158 = -0.011671527;
                } else {
                    var158 = 0.011854344;
                }
            }
        } else {
            var158 = 0.040298264;
        }
    } else {
        if (input[1] < 19.0) {
            if (input[14] < 2.0) {
                if (input[0] < 27.0) {
                    var158 = 0.038798403;
                } else {
                    var158 = 0.00081647746;
                }
            } else {
                if (input[1] < 17.0) {
                    var158 = 0.035831526;
                } else {
                    var158 = 0.0067137578;
                }
            }
        } else {
            if (input[1] < 27.0) {
                if (input[5] < 1.0) {
                    var158 = 0.0006641054;
                } else {
                    var158 = -0.003848045;
                }
            } else {
                if (input[14] < 1.0) {
                    var158 = -0.02084618;
                } else {
                    var158 = -0.007160706;
                }
            }
        }
    }
    var var159;
    if (input[4] < 1.0) {
        if (input[5] < 1.0) {
            if (input[8] < 1.0) {
                if (input[1] < 23.0) {
                    var159 = 0.0067182775;
                } else {
                    var159 = -0.002743567;
                }
            } else {
                if (input[10] < 1.0) {
                    var159 = 0.01600003;
                } else {
                    var159 = 0.0018667305;
                }
            }
        } else {
            if (input[12] < 1.0) {
                if (input[1] < 26.0) {
                    var159 = -0.008780711;
                } else {
                    var159 = -0.00033254462;
                }
            } else {
                if (input[0] < 27.0) {
                    var159 = -0.030217102;
                } else {
                    var159 = -0.009626773;
                }
            }
        }
    } else {
        if (input[0] < 22.0) {
            var159 = 0.035441384;
        } else {
            if (input[1] < 18.0) {
                if (input[12] < 1.0) {
                    var159 = 0.033171363;
                } else {
                    var159 = 0.015321511;
                }
            } else {
                if (input[1] < 26.0) {
                    var159 = -0.0028051825;
                } else {
                    var159 = 0.006781456;
                }
            }
        }
    }
    var var160;
    if (input[1] < 10.0) {
        var160 = 0.042682894;
    } else {
        if (input[0] < 22.0) {
            if (input[6] < 1.0) {
                if (input[0] < 15.0) {
                    var160 = 0.04015876;
                } else {
                    var160 = 0.0075514033;
                }
            } else {
                if (input[0] < 21.0) {
                    var160 = 0.03789425;
                } else {
                    var160 = 0.0181918;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[4] < 1.0) {
                    var160 = -0.002543478;
                } else {
                    var160 = 0.004702882;
                }
            } else {
                if (input[1] < 18.0) {
                    var160 = 0.0355825;
                } else {
                    var160 = 0.0045312727;
                }
            }
        }
    }
    var var161;
    if (input[0] < 26.0) {
        if (input[0] < 17.0) {
            var161 = 0.039257795;
        } else {
            if (input[8] < 1.0) {
                if (input[1] < 19.0) {
                    var161 = 0.040608365;
                } else {
                    var161 = 0.0035354735;
                }
            } else {
                if (input[0] < 24.0) {
                    var161 = 0.025639338;
                } else {
                    var161 = 0.0086511215;
                }
            }
        }
    } else {
        if (input[1] < 25.0) {
            if (input[1] < 9.0) {
                var161 = 0.040751707;
            } else {
                if (input[13] < 1.0) {
                    var161 = 0.0012771159;
                } else {
                    var161 = 0.010080867;
                }
            }
        } else {
            if (input[1] < 26.0) {
                if (input[13] < 1.0) {
                    var161 = -0.02747657;
                } else {
                    var161 = -0.013042956;
                }
            } else {
                if (input[14] < 1.0) {
                    var161 = -0.0057113897;
                } else {
                    var161 = 0.0022382285;
                }
            }
        }
    }
    var var162;
    if (input[4] < 1.0) {
        if (input[9] < 1.0) {
            if (input[0] < 27.0) {
                if (input[12] < 1.0) {
                    var162 = 0.0045504416;
                } else {
                    var162 = -0.013087188;
                }
            } else {
                if (input[1] < 25.0) {
                    var162 = 0.0012081441;
                } else {
                    var162 = -0.007455616;
                }
            }
        } else {
            if (input[1] < 19.0) {
                if (input[14] < 7.0) {
                    var162 = 0.04436163;
                } else {
                    var162 = 0.0025603957;
                }
            } else {
                if (input[1] < 26.0) {
                    var162 = -0.0014310778;
                } else {
                    var162 = 0.01274123;
                }
            }
        }
    } else {
        if (input[1] < 18.0) {
            if (input[8] < 1.0) {
                if (input[1] < 16.0) {
                    var162 = 0.008520469;
                } else {
                    var162 = 0.027917141;
                }
            } else {
                if (input[1] < 17.0) {
                    var162 = 0.042517003;
                } else {
                    var162 = 0.013583367;
                }
            }
        } else {
            if (input[1] < 26.0) {
                if (input[1] < 25.0) {
                    var162 = 0.0016418865;
                } else {
                    var162 = -0.023880899;
                }
            } else {
                if (input[0] < 22.0) {
                    var162 = 0.027669085;
                } else {
                    var162 = 0.006388776;
                }
            }
        }
    }
    var var163;
    if (input[1] < 13.0) {
        if (input[14] < 2.0) {
            if (input[1] < 8.0) {
                var163 = 0.037173193;
            } else {
                if (input[1] < 12.0) {
                    var163 = 0.0077780597;
                } else {
                    var163 = -0.0039279917;
                }
            }
        } else {
            var163 = 0.039951023;
        }
    } else {
        if (input[8] < 1.0) {
            if (input[3] < 1.0) {
                if (input[1] < 29.0) {
                    var163 = -0.0012489182;
                } else {
                    var163 = -0.027363649;
                }
            } else {
                if (input[14] < 8.0) {
                    var163 = 0.024388263;
                } else {
                    var163 = -0.013751059;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[14] < 10.0) {
                    var163 = 0.013527158;
                } else {
                    var163 = -0.04285107;
                }
            } else {
                if (input[10] < 1.0) {
                    var163 = 0.0022736406;
                } else {
                    var163 = -0.0069633177;
                }
            }
        }
    }
    var var164;
    if (input[5] < 1.0) {
        if (input[8] < 1.0) {
            if (input[6] < 1.0) {
                if (input[0] < 27.0) {
                    var164 = 0.0029075646;
                } else {
                    var164 = -0.0027825432;
                }
            } else {
                if (input[12] < 1.0) {
                    var164 = 0.011589708;
                } else {
                    var164 = -0.004002201;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[1] < 16.0) {
                    var164 = 0.03931763;
                } else {
                    var164 = 0.015122473;
                }
            } else {
                if (input[14] < 4.0) {
                    var164 = -0.005107343;
                } else {
                    var164 = 0.010519038;
                }
            }
        }
    } else {
        if (input[0] < 20.0) {
            var164 = 0.04243767;
        } else {
            if (input[1] < 17.0) {
                if (input[14] < 2.0) {
                    var164 = -0.03217029;
                } else {
                    var164 = 0.030983105;
                }
            } else {
                if (input[1] < 26.0) {
                    var164 = -0.008977684;
                } else {
                    var164 = -0.0025971865;
                }
            }
        }
    }
    var var165;
    if (input[0] < 25.0) {
        if (input[8] < 1.0) {
            if (input[2] < 1.0) {
                if (input[12] < 1.0) {
                    var165 = 0.005621739;
                } else {
                    var165 = -0.012162116;
                }
            } else {
                var165 = 0.036862474;
            }
        } else {
            if (input[0] < 20.0) {
                var165 = 0.041969515;
            } else {
                if (input[14] < 6.0) {
                    var165 = 0.023236258;
                } else {
                    var165 = 0.0013465325;
                }
            }
        }
    } else {
        if (input[1] < 29.0) {
            if (input[1] < 9.0) {
                var165 = 0.03963422;
            } else {
                if (input[4] < 1.0) {
                    var165 = -0.0011587072;
                } else {
                    var165 = 0.0039618537;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[14] < 1.0) {
                    var165 = -0.03456981;
                } else {
                    var165 = -0.017807769;
                }
            } else {
                if (input[14] < 3.0) {
                    var165 = 0.027470255;
                } else {
                    var165 = -0.010664421;
                }
            }
        }
    }
    var var166;
    if (input[1] < 28.0) {
        if (input[0] < 16.0) {
            var166 = 0.043052003;
        } else {
            if (input[5] < 1.0) {
                if (input[8] < 1.0) {
                    var166 = 0.0002917386;
                } else {
                    var166 = 0.0126601895;
                }
            } else {
                if (input[4] < 1.0) {
                    var166 = -0.0054647718;
                } else {
                    var166 = 0.002052323;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[10] < 1.0) {
                if (input[11] < 1.0) {
                    var166 = -0.023769405;
                } else {
                    var166 = 0.017400429;
                }
            } else {
                if (input[11] < 1.0) {
                    var166 = -0.0014993891;
                } else {
                    var166 = -0.028900927;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[1] < 29.0) {
                    var166 = -0.0058381404;
                } else {
                    var166 = 0.024499113;
                }
            } else {
                if (input[14] < 8.0) {
                    var166 = -0.025887145;
                } else {
                    var166 = 0.011480491;
                }
            }
        }
    }
    var var167;
    if (input[1] < 29.0) {
        if (input[0] < 26.0) {
            if (input[0] < 15.0) {
                var167 = 0.041711718;
            } else {
                if (input[1] < 21.0) {
                    var167 = 0.03486135;
                } else {
                    var167 = 0.0038343247;
                }
            }
        } else {
            if (input[1] < 25.0) {
                if (input[1] < 9.0) {
                    var167 = 0.039599612;
                } else {
                    var167 = 0.0022798663;
                }
            } else {
                if (input[1] < 26.0) {
                    var167 = -0.023514194;
                } else {
                    var167 = -0.00012929706;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[11] < 1.0) {
                if (input[1] < 30.0) {
                    var167 = -0.019967047;
                } else {
                    var167 = -0.03287253;
                }
            } else {
                if (input[10] < 1.0) {
                    var167 = 0.012900146;
                } else {
                    var167 = -0.011342941;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[14] < 3.0) {
                    var167 = 0.02414632;
                } else {
                    var167 = 0.002946519;
                }
            } else {
                if (input[14] < 8.0) {
                    var167 = -0.0269366;
                } else {
                    var167 = 0.0058664563;
                }
            }
        }
    }
    var var168;
    if (input[2] < 1.0) {
        if (input[9] < 1.0) {
            if (input[5] < 1.0) {
                if (input[14] < 4.0) {
                    var168 = -0.0009816875;
                } else {
                    var168 = 0.015725113;
                }
            } else {
                if (input[0] < 22.0) {
                    var168 = 0.025842393;
                } else {
                    var168 = -0.005778573;
                }
            }
        } else {
            if (input[13] < 1.0) {
                if (input[4] < 1.0) {
                    var168 = 0.008932053;
                } else {
                    var168 = -0.0076267794;
                }
            } else {
                if (input[7] < 1.0) {
                    var168 = 0.009317836;
                } else {
                    var168 = 0.023635415;
                }
            }
        }
    } else {
        if (input[14] < 5.0) {
            if (input[3] < 1.0) {
                if (input[0] < 28.0) {
                    var168 = 0.029869517;
                } else {
                    var168 = 0.015783882;
                }
            } else {
                if (input[6] < 1.0) {
                    var168 = -0.011585336;
                } else {
                    var168 = 0.0099638;
                }
            }
        } else {
            if (input[13] < 1.0) {
                if (input[7] < 1.0) {
                    var168 = 0.0012401639;
                } else {
                    var168 = -0.023880469;
                }
            } else {
                if (input[6] < 1.0) {
                    var168 = -0.0047882744;
                } else {
                    var168 = 0.019328443;
                }
            }
        }
    }
    var var169;
    if (input[0] < 25.0) {
        if (input[8] < 1.0) {
            if (input[2] < 1.0) {
                if (input[12] < 1.0) {
                    var169 = 0.004779999;
                } else {
                    var169 = -0.014165503;
                }
            } else {
                if (input[6] < 1.0) {
                    var169 = 0.039909985;
                } else {
                    var169 = 0.012139073;
                }
            }
        } else {
            if (input[14] < 6.0) {
                if (input[14] < 2.0) {
                    var169 = 0.015229531;
                } else {
                    var169 = 0.030193496;
                }
            } else {
                if (input[0] < 22.0) {
                    var169 = 0.029428858;
                } else {
                    var169 = -0.020122802;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[5] < 1.0) {
                if (input[14] < 1.0) {
                    var169 = -0.0029201645;
                } else {
                    var169 = 0.0033790804;
                }
            } else {
                if (input[12] < 1.0) {
                    var169 = -0.0035738547;
                } else {
                    var169 = -0.011767878;
                }
            }
        } else {
            if (input[10] < 1.0) {
                if (input[13] < 1.0) {
                    var169 = 0.005457524;
                } else {
                    var169 = 0.020661507;
                }
            } else {
                if (input[14] < 8.0) {
                    var169 = -0.00070695265;
                } else {
                    var169 = 0.008422928;
                }
            }
        }
    }
    var var170;
    if (input[1] < 27.0) {
        if (input[1] < 10.0) {
            var170 = 0.03816171;
        } else {
            if (input[0] < 18.0) {
                if (input[14] < 1.0) {
                    var170 = 0.014799734;
                } else {
                    var170 = 0.042196378;
                }
            } else {
                if (input[2] < 1.0) {
                    var170 = -0.00033436538;
                } else {
                    var170 = 0.010037593;
                }
            }
        }
    } else {
        if (input[14] < 4.0) {
            if (input[14] < 1.0) {
                if (input[1] < 29.0) {
                    var170 = -0.016968794;
                } else {
                    var170 = -0.033259895;
                }
            } else {
                if (input[13] < 1.0) {
                    var170 = -0.009278185;
                } else {
                    var170 = -0.030520592;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[14] < 7.0) {
                    var170 = 0.014172337;
                } else {
                    var170 = -0.0039573903;
                }
            } else {
                if (input[14] < 7.0) {
                    var170 = -0.015145465;
                } else {
                    var170 = -0.0019965114;
                }
            }
        }
    }
    var var171;
    if (input[5] < 1.0) {
        if (input[14] < 1.0) {
            var171 = -0.00165189;
        } else {
            if (input[10] < 1.0) {
                if (input[8] < 1.0) {
                    var171 = 0.0043873983;
                } else {
                    var171 = 0.014334634;
                }
            } else {
                if (input[14] < 10.0) {
                    var171 = 0.0014513324;
                } else {
                    var171 = -0.036293004;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[2] < 1.0) {
                if (input[6] < 1.0) {
                    var171 = -0.008764998;
                } else {
                    var171 = -0.002046485;
                }
            } else {
                if (input[11] < 1.0) {
                    var171 = 0.019055633;
                } else {
                    var171 = -0.015172749;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[7] < 1.0) {
                    var171 = 0.0063690143;
                } else {
                    var171 = -0.007301309;
                }
            } else {
                if (input[13] < 1.0) {
                    var171 = -0.007371917;
                } else {
                    var171 = 0.0032204352;
                }
            }
        }
    }
    var var172;
    if (input[0] < 28.0) {
        if (input[6] < 1.0) {
            if (input[2] < 1.0) {
                if (input[13] < 1.0) {
                    var172 = 0.00174992;
                } else {
                    var172 = -0.0075777806;
                }
            } else {
                if (input[14] < 7.0) {
                    var172 = 0.025803423;
                } else {
                    var172 = -0.033794742;
                }
            }
        } else {
            if (input[12] < 1.0) {
                if (input[13] < 1.0) {
                    var172 = 0.018373013;
                } else {
                    var172 = 0.0034966078;
                }
            } else {
                if (input[14] < 5.0) {
                    var172 = -0.01315619;
                } else {
                    var172 = 0.009291035;
                }
            }
        }
    } else {
        if (input[13] < 1.0) {
            if (input[3] < 1.0) {
                if (input[12] < 1.0) {
                    var172 = -0.0020403855;
                } else {
                    var172 = -0.007116659;
                }
            } else {
                if (input[14] < 7.0) {
                    var172 = 0.027305812;
                } else {
                    var172 = -0.018889587;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[0] < 30.0) {
                    var172 = -0.013701329;
                } else {
                    var172 = -0.0058016046;
                }
            } else {
                if (input[10] < 1.0) {
                    var172 = 0.012673343;
                } else {
                    var172 = 0.0011181487;
                }
            }
        }
    }
    var var173;
    if (input[1] < 30.0) {
        if (input[1] < 24.0) {
            if (input[1] < 10.0) {
                var173 = 0.03780138;
            } else {
                if (input[5] < 1.0) {
                    var173 = 0.0052488307;
                } else {
                    var173 = -0.0022663928;
                }
            }
        } else {
            if (input[1] < 26.0) {
                if (input[1] < 25.0) {
                    var173 = -0.00027066303;
                } else {
                    var173 = -0.020830086;
                }
            } else {
                if (input[8] < 1.0) {
                    var173 = -0.00083349383;
                } else {
                    var173 = 0.005345542;
                }
            }
        }
    } else {
        if (input[11] < 1.0) {
            if (input[7] < 1.0) {
                var173 = -0.0403496;
            } else {
                var173 = 0.0023224389;
            }
        } else {
            if (input[9] < 1.0) {
                var173 = -0.01905375;
            } else {
                var173 = 0.025569752;
            }
        }
    }
    var var174;
    if (input[0] < 30.0) {
        if (input[0] < 16.0) {
            var174 = 0.042214543;
        } else {
            if (input[3] < 1.0) {
                if (input[0] < 25.0) {
                    var174 = 0.004985975;
                } else {
                    var174 = -0.0008030263;
                }
            } else {
                if (input[5] < 1.0) {
                    var174 = 0.02349079;
                } else {
                    var174 = 0.0047961;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[9] < 1.0) {
                if (input[10] < 1.0) {
                    var174 = -0.017107755;
                } else {
                    var174 = -0.006895788;
                }
            } else {
                if (input[14] < 2.0) {
                    var174 = 0.029249473;
                } else {
                    var174 = -0.006229115;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[9] < 1.0) {
                    var174 = 0.016774882;
                } else {
                    var174 = -0.003582737;
                }
            } else {
                if (input[13] < 1.0) {
                    var174 = -0.015523756;
                } else {
                    var174 = 0.0042272373;
                }
            }
        }
    }
    var var175;
    if (input[1] < 9.0) {
        var175 = 0.038345296;
    } else {
        if (input[6] < 1.0) {
            if (input[7] < 1.0) {
                if (input[1] < 27.0) {
                    var175 = -0.001005724;
                } else {
                    var175 = -0.010554547;
                }
            } else {
                if (input[5] < 1.0) {
                    var175 = 0.022429442;
                } else {
                    var175 = -0.005673795;
                }
            }
        } else {
            if (input[14] < 2.0) {
                if (input[1] < 23.0) {
                    var175 = 0.022126017;
                } else {
                    var175 = 0.012013941;
                }
            } else {
                if (input[13] < 1.0) {
                    var175 = -0.00086782564;
                } else {
                    var175 = 0.007146062;
                }
            }
        }
    }
    var var176;
    if (input[0] < 30.0) {
        if (input[0] < 17.0) {
            var176 = 0.039957363;
        } else {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var176 = 0.0002875246;
                } else {
                    var176 = -0.004456869;
                }
            } else {
                if (input[14] < 3.0) {
                    var176 = 0.010361523;
                } else {
                    var176 = 0.0018762079;
                }
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[2] < 1.0) {
                if (input[14] < 8.0) {
                    var176 = -0.011601661;
                } else {
                    var176 = 0.016307348;
                }
            } else {
                if (input[14] < 9.0) {
                    var176 = 0.018973114;
                } else {
                    var176 = -0.022704376;
                }
            }
        } else {
            if (input[11] < 1.0) {
                if (input[5] < 1.0) {
                    var176 = 0.015362205;
                } else {
                    var176 = -0.03033076;
                }
            } else {
                if (input[6] < 1.0) {
                    var176 = 0.04524978;
                } else {
                    var176 = -0.0010584218;
                }
            }
        }
    }
    var var177;
    if (input[0] < 30.0) {
        if (input[6] < 1.0) {
            if (input[8] < 1.0) {
                if (input[9] < 1.0) {
                    var177 = -0.0019017261;
                } else {
                    var177 = 0.0068612345;
                }
            } else {
                if (input[10] < 1.0) {
                    var177 = 0.010130113;
                } else {
                    var177 = -0.004291315;
                }
            }
        } else {
            if (input[13] < 1.0) {
                if (input[0] < 25.0) {
                    var177 = 0.016416773;
                } else {
                    var177 = 0.000113569586;
                }
            } else {
                if (input[10] < 1.0) {
                    var177 = 0.016273266;
                } else {
                    var177 = 0.0077590607;
                }
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[2] < 1.0) {
                if (input[9] < 1.0) {
                    var177 = -0.011197477;
                } else {
                    var177 = 0.0006792223;
                }
            } else {
                if (input[9] < 1.0) {
                    var177 = 0.043418024;
                } else {
                    var177 = -0.013857841;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[14] < 6.0) {
                    var177 = 0.030236214;
                } else {
                    var177 = 0.0028070714;
                }
            } else {
                if (input[8] < 1.0) {
                    var177 = 0.0055204174;
                } else {
                    var177 = -0.019221151;
                }
            }
        }
    }
    var var178;
    if (input[11] < 1.0) {
        if (input[0] < 30.0) {
            if (input[1] < 27.0) {
                if (input[0] < 18.0) {
                    var178 = 0.031841632;
                } else {
                    var178 = 0.000579992;
                }
            } else {
                if (input[14] < 1.0) {
                    var178 = -0.022530057;
                } else {
                    var178 = -0.0037374676;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[12] < 1.0) {
                    var178 = -0.007394755;
                } else {
                    var178 = -0.020638872;
                }
            } else {
                if (input[5] < 1.0) {
                    var178 = 0.011927987;
                } else {
                    var178 = -0.010509677;
                }
            }
        }
    } else {
        if (input[10] < 1.0) {
            if (input[1] < 22.0) {
                if (input[7] < 1.0) {
                    var178 = 0.03465419;
                } else {
                    var178 = -0.0054130587;
                }
            } else {
                if (input[1] < 26.0) {
                    var178 = 0.00087032525;
                } else {
                    var178 = 0.016758405;
                }
            }
        } else {
            if (input[14] < 10.0) {
                if (input[6] < 1.0) {
                    var178 = -0.00377272;
                } else {
                    var178 = 0.009429108;
                }
            } else {
                if (input[1] < 25.0) {
                    var178 = 0.019963324;
                } else {
                    var178 = -0.033655632;
                }
            }
        }
    }
    var var179;
    if (input[0] < 18.0) {
        var179 = 0.036506437;
    } else {
        if (input[3] < 1.0) {
            if (input[0] < 26.0) {
                if (input[6] < 1.0) {
                    var179 = 0.002281508;
                } else {
                    var179 = 0.009559731;
                }
            } else {
                if (input[2] < 1.0) {
                    var179 = -0.0010557706;
                } else {
                    var179 = 0.0075580887;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[13] < 1.0) {
                    var179 = 0.020045182;
                } else {
                    var179 = 0.003273711;
                }
            } else {
                if (input[2] < 1.0) {
                    var179 = 0.016447365;
                } else {
                    var179 = -0.042131644;
                }
            }
        }
    }
    var var180;
    var180 = sigmoid(var0 + var1 + var2 + var3 + var4 + var5 + var6 + var7 + var8 + var9 + var10 + var11 + var12 + var13 + var14 + var15 + var16 + var17 + var18 + var19 + var20 + var21 + var22 + var23 + var24 + var25 + var26 + var27 + var28 + var29 + var30 + var31 + var32 + var33 + var34 + var35 + var36 + var37 + var38 + var39 + var40 + var41 + var42 + var43 + var44 + var45 + var46 + var47 + var48 + var49 + var50 + var51 + var52 + var53 + var54 + var55 + var56 + var57 + var58 + var59 + var60 + var61 + var62 + var63 + var64 + var65 + var66 + var67 + var68 + var69 + var70 + var71 + var72 + var73 + var74 + var75 + var76 + var77 + var78 + var79 + var80 + var81 + var82 + var83 + var84 + var85 + var86 + var87 + var88 + var89 + var90 + var91 + var92 + var93 + var94 + var95 + var96 + var97 + var98 + var99 + var100 + var101 + var102 + var103 + var104 + var105 + var106 + var107 + var108 + var109 + var110 + var111 + var112 + var113 + var114 + var115 + var116 + var117 + var118 + var119 + var120 + var121 + var122 + var123 + var124 + var125 + var126 + var127 + var128 + var129 + var130 + var131 + var132 + var133 + var134 + var135 + var136 + var137 + var138 + var139 + var140 + var141 + var142 + var143 + var144 + var145 + var146 + var147 + var148 + var149 + var150 + var151 + var152 + var153 + var154 + var155 + var156 + var157 + var158 + var159 + var160 + var161 + var162 + var163 + var164 + var165 + var166 + var167 + var168 + var169 + var170 + var171 + var172 + var173 + var174 + var175 + var176 + var177 + var178 + var179);
    return [1.0 - var180, var180];
}
function sigmoid(x) {
    if (x < 0.0) {
        var z = Math.exp(x);
        return z / (1.0 + z);
    }
    return 1.0 / (1.0 + Math.exp(-x));
}
export const MODEL_FEATURES = [
  "MMSE",
  "MOCA",
  "NPI_DEL",
  "NPI_HALL",
  "NPI_AGIT",
  "NPI_DEPD",
  "NPI_ANX",
  "NPI_ELAT",
  "NPI_APA",
  "NPI_DISN",
  "NPI_IRR",
  "NPI_MOT",
  "NPI_NITE",
  "NPI_APP",
  "NPI_COUNT"
];
export function predictOffline(input) {
  const vector = MODEL_FEATURES.map((key) => Number(input[key] ?? 0));
  const raw = scoreRaw(vector);
  const probability = Array.isArray(raw) ? raw[1] : sigmoid(raw);
  const prediction = probability >= 0.45 ? 1 : 0;
  let riskLevel = 'Low';
  if (probability >= 0.65) riskLevel = 'High';
  else if (probability >= 0.35) riskLevel = 'Moderate';
  return { probability: Number(probability.toFixed(4)), prediction, riskLevel };
}
