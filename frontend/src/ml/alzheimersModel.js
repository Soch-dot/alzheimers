// AUTO-GENERATED OFFLINE MODEL — DO NOT EDIT MANUALLY
// Features expected in exact order: ["MMSE", "FunctionalAssessment", "ADL", "MemoryComplaints", "BehavioralProblems", "Age", "EducationLevel", "SleepQuality", "PhysicalActivity", "FamilyHistoryAlzheimers"]

function scoreRaw(input) {
    var var0;
    if (input[1] < 4.9006696) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.15719) {
                if (input[2] < 5.0417285) {
                    var0 = 0.14451613;
                } else {
                    var0 = 0.043636363;
                }
            } else {
                if (input[3] < 1.0) {
                    var0 = -0.096;
                } else {
                    var0 = 0.14144927;
                }
            }
        } else {
            if (input[5] < 61.0) {
                var0 = -0.053333335;
            } else {
                var0 = -0.14582278;
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[2] < 5.3544254) {
                if (input[1] < 5.02181) {
                    var0 = 0.022857143;
                } else {
                    var0 = -0.12020725;
                }
            } else {
                if (input[8] < 0.2145742) {
                    var0 = -0.06153846;
                } else {
                    var0 = -0.14798927;
                }
            }
        } else {
            if (input[2] < 4.972397) {
                if (input[0] < 23.789999) {
                    var0 = 0.12586667;
                } else {
                    var0 = -0.1344;
                }
            } else {
                if (input[2] < 8.769208) {
                    var0 = -0.09831325;
                } else {
                    var0 = -0.029629627;
                }
            }
        }
    }
    var var1;
    if (input[1] < 5.02181) {
        if (input[0] < 24.023436) {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var1 = 0.006384217;
                } else {
                    var1 = 0.14148952;
                }
            } else {
                var1 = 0.1382581;
            }
        } else {
            if (input[5] < 61.0) {
                var1 = -0.05051349;
            } else {
                var1 = -0.1363097;
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[4] < 1.0) {
                if (input[1] < 9.874924) {
                    var1 = -0.1380366;
                } else {
                    var1 = -0.07169073;
                }
            } else {
                if (input[0] < 23.656693) {
                    var1 = -0.0130337225;
                } else {
                    var1 = -0.1276277;
                }
            }
        } else {
            if (input[0] < 22.818237) {
                if (input[4] < 1.0) {
                    var1 = 0.009752383;
                } else {
                    var1 = 0.13598701;
                }
            } else {
                var1 = -0.13360667;
            }
        }
    }
    var var2;
    if (input[2] < 5.0417285) {
        if (input[0] < 24.023436) {
            if (input[4] < 1.0) {
                if (input[0] < 18.662651) {
                    var2 = 0.040889096;
                } else {
                    var2 = 0.002500562;
                }
            } else {
                var2 = 0.13500611;
            }
        } else {
            if (input[5] < 61.0) {
                var2 = -0.044914756;
            } else {
                var2 = -0.124808386;
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[0] < 29.795692) {
                if (input[0] < 22.818237) {
                    var2 = -0.10153093;
                } else {
                    var2 = -0.12608905;
                }
            } else {
                var2 = -0.005243866;
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[7] < 4.857394) {
                    var2 = 0.10442837;
                } else {
                    var2 = 0.0179479;
                }
            } else {
                var2 = -0.119322106;
            }
        }
    }
    var var3;
    if (input[1] < 4.961577) {
        if (input[2] < 5.0417285) {
            if (input[0] < 24.023436) {
                if (input[0] < 0.5305209) {
                    var3 = 0.030755932;
                } else {
                    var3 = 0.12958029;
                }
            } else {
                if (input[4] < 1.0) {
                    var3 = -0.11485196;
                } else {
                    var3 = -0.045222558;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var3 = -0.12900287;
                } else {
                    var3 = 0.06282154;
                }
            } else {
                if (input[0] < 23.789999) {
                    var3 = 0.13051663;
                } else {
                    var3 = -0.07829985;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[4] < 1.0) {
                if (input[0] < 29.795692) {
                    var3 = -0.12395403;
                } else {
                    var3 = -0.004185799;
                }
            } else {
                if (input[2] < 5.0417285) {
                    var3 = 0.0638257;
                } else {
                    var3 = -0.11451418;
                }
            }
        } else {
            if (input[2] < 4.972397) {
                if (input[0] < 23.202215) {
                    var3 = 0.118337646;
                } else {
                    var3 = -0.11225738;
                }
            } else {
                if (input[4] < 1.0) {
                    var3 = -0.11726871;
                } else {
                    var3 = 0.077077076;
                }
            }
        }
    }
    var var4;
    if (input[1] < 4.961577) {
        if (input[2] < 4.6853714) {
            if (input[0] < 24.023436) {
                if (input[0] < 0.5305209) {
                    var4 = 0.037476946;
                } else {
                    var4 = 0.1230451;
                }
            } else {
                if (input[3] < 1.0) {
                    var4 = -0.11012815;
                } else {
                    var4 = -0.049331974;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var4 = -0.117629185;
                } else {
                    var4 = 0.06324804;
                }
            } else {
                if (input[0] < 23.789999) {
                    var4 = 0.12692523;
                } else {
                    var4 = -0.08278722;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[4] < 1.0) {
                if (input[0] < 29.795692) {
                    var4 = -0.117981516;
                } else {
                    var4 = -0.0040032472;
                }
            } else {
                if (input[2] < 5.15719) {
                    var4 = 0.047651872;
                } else {
                    var4 = -0.10669817;
                }
            }
        } else {
            if (input[2] < 4.972397) {
                if (input[0] < 23.789999) {
                    var4 = 0.11013546;
                } else {
                    var4 = -0.108555146;
                }
            } else {
                if (input[4] < 1.0) {
                    var4 = -0.11955747;
                } else {
                    var4 = 0.072525084;
                }
            }
        }
    }
    var var5;
    if (input[1] < 5.02181) {
        if (input[2] < 5.0417285) {
            if (input[0] < 24.023436) {
                if (input[0] < 0.5305209) {
                    var5 = 0.0170687;
                } else {
                    var5 = 0.11493569;
                }
            } else {
                if (input[8] < 0.95959884) {
                    var5 = -0.024007775;
                } else {
                    var5 = -0.100665994;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var5 = -0.11715315;
                } else {
                    var5 = 0.04757849;
                }
            } else {
                if (input[0] < 23.789999) {
                    var5 = 0.11925797;
                } else {
                    var5 = -0.06734628;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[4] < 1.0) {
                if (input[1] < 5.2220235) {
                    var5 = -0.06267815;
                } else {
                    var5 = -0.1131461;
                }
            } else {
                if (input[2] < 5.15719) {
                    var5 = 0.061181758;
                } else {
                    var5 = -0.101920746;
                }
            }
        } else {
            if (input[2] < 4.972397) {
                if (input[0] < 23.202215) {
                    var5 = 0.10480808;
                } else {
                    var5 = -0.10385344;
                }
            } else {
                if (input[4] < 1.0) {
                    var5 = -0.107449025;
                } else {
                    var5 = 0.067960694;
                }
            }
        }
    }
    var var6;
    if (input[1] < 4.9336305) {
        if (input[2] < 5.0417285) {
            if (input[0] < 24.023436) {
                if (input[0] < 0.5305209) {
                    var6 = 0.014553693;
                } else {
                    var6 = 0.1112895;
                }
            } else {
                if (input[3] < 1.0) {
                    var6 = -0.102043465;
                } else {
                    var6 = -0.046747852;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[0] < 22.169922) {
                    var6 = -0.071018815;
                } else {
                    var6 = -0.106931716;
                }
            } else {
                if (input[0] < 23.789999) {
                    var6 = 0.10761607;
                } else {
                    var6 = -0.084859945;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[2] < 5.0417285) {
                if (input[1] < 6.032089) {
                    var6 = -0.046440654;
                } else {
                    var6 = -0.08963682;
                }
            } else {
                if (input[0] < 29.269283) {
                    var6 = -0.1022699;
                } else {
                    var6 = 0.005631553;
                }
            }
        } else {
            if (input[2] < 4.972397) {
                if (input[0] < 22.943277) {
                    var6 = 0.09610502;
                } else {
                    var6 = -0.096376285;
                }
            } else {
                if (input[2] < 8.769208) {
                    var6 = -0.07835012;
                } else {
                    var6 = -0.011876316;
                }
            }
        }
    }
    var var7;
    if (input[1] < 5.02181) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.15719) {
                if (input[2] < 5.0417285) {
                    var7 = 0.10253075;
                } else {
                    var7 = 0.024952743;
                }
            } else {
                if (input[3] < 1.0) {
                    var7 = -0.0620097;
                } else {
                    var7 = 0.10518589;
                }
            }
        } else {
            if (input[2] < 0.46861696) {
                if (input[7] < 7.8903985) {
                    var7 = -0.06708158;
                } else {
                    var7 = 0.014182964;
                }
            } else {
                var7 = -0.1067245;
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[2] < 0.27784798) {
                if (input[7] < 5.9759564) {
                    var7 = 0.040409062;
                } else {
                    var7 = -0.0749619;
                }
            } else {
                if (input[0] < 8.41241) {
                    var7 = -0.07374215;
                } else {
                    var7 = -0.09744203;
                }
            }
        } else {
            if (input[2] < 4.972397) {
                if (input[0] < 23.202215) {
                    var7 = 0.09502689;
                } else {
                    var7 = -0.09171363;
                }
            } else {
                if (input[2] < 8.538603) {
                    var7 = -0.07410713;
                } else {
                    var7 = -0.019384952;
                }
            }
        }
    }
    var var8;
    if (input[1] < 5.178873) {
        if (input[2] < 5.0417285) {
            if (input[1] < 5.02181) {
                if (input[2] < 4.460944) {
                    var8 = 0.06749648;
                } else {
                    var8 = 0.030995695;
                }
            } else {
                if (input[3] < 1.0) {
                    var8 = -0.04849806;
                } else {
                    var8 = 0.06315788;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var8 = -0.10134333;
                } else {
                    var8 = 0.039867263;
                }
            } else {
                if (input[7] < 9.225078) {
                    var8 = 0.07985843;
                } else {
                    var8 = -0.020646762;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[1] < 9.874924) {
                    var8 = -0.10173077;
                } else {
                    var8 = -0.038797587;
                }
            } else {
                if (input[2] < 4.972397) {
                    var8 = 0.04449149;
                } else {
                    var8 = -0.09264878;
                }
            }
        } else {
            if (input[2] < 5.0417285) {
                if (input[1] < 7.0313168) {
                    var8 = 0.07920941;
                } else {
                    var8 = 0.025972392;
                }
            } else {
                if (input[3] < 1.0) {
                    var8 = -0.09074591;
                } else {
                    var8 = 0.07350036;
                }
            }
        }
    }
    var var9;
    if (input[2] < 5.0417285) {
        if (input[0] < 24.023436) {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var9 = -0.0009694483;
                } else {
                    var9 = 0.10620805;
                }
            } else {
                var9 = 0.09697667;
            }
        } else {
            if (input[5] < 61.0) {
                var9 = -0.02795624;
            } else {
                var9 = -0.09677391;
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[0] < 29.269283) {
                    var9 = -0.09712527;
                } else {
                    var9 = -0.0074735205;
                }
            } else {
                if (input[0] < 23.202215) {
                    var9 = 0.0031130891;
                } else {
                    var9 = -0.1004084;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[3] < 1.0) {
                    var9 = 0.025495404;
                } else {
                    var9 = 0.107685655;
                }
            } else {
                if (input[7] < 4.9881477) {
                    var9 = -0.029704131;
                } else {
                    var9 = -0.11054632;
                }
            }
        }
    }
    var var10;
    if (input[1] < 5.02181) {
        if (input[3] < 1.0) {
            if (input[4] < 1.0) {
                if (input[8] < 5.957519) {
                    var10 = -0.0024237374;
                } else {
                    var10 = -0.028047541;
                }
            } else {
                if (input[8] < 0.6627993) {
                    var10 = -0.014071779;
                } else {
                    var10 = 0.061846275;
                }
            }
        } else {
            if (input[5] < 63.0) {
                if (input[5] < 62.0) {
                    var10 = 0.03519955;
                } else {
                    var10 = -0.027892806;
                }
            } else {
                if (input[8] < 1.4914707) {
                    var10 = 0.027679114;
                } else {
                    var10 = 0.08588956;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[1] < 9.874924) {
                    var10 = -0.09257539;
                } else {
                    var10 = -0.037724894;
                }
            } else {
                if (input[8] < 3.3462806) {
                    var10 = -0.046007276;
                } else {
                    var10 = -0.012388639;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[5] < 79.0) {
                    var10 = 0.0074768458;
                } else {
                    var10 = -0.04997025;
                }
            } else {
                if (input[7] < 5.541336) {
                    var10 = 0.019548934;
                } else {
                    var10 = 0.087759785;
                }
            }
        }
    }
    var var11;
    if (input[1] < 5.178873) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.15719) {
                if (input[1] < 5.02181) {
                    var11 = 0.093290634;
                } else {
                    var11 = 0.011726874;
                }
            } else {
                if (input[4] < 1.0) {
                    var11 = -0.059306826;
                } else {
                    var11 = 0.097894035;
                }
            }
        } else {
            if (input[1] < 4.961577) {
                if (input[5] < 61.0) {
                    var11 = -0.029673195;
                } else {
                    var11 = -0.09403612;
                }
            } else {
                var11 = -0.019764157;
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[4] < 1.0) {
                if (input[8] < 0.2145742) {
                    var11 = -0.03205941;
                } else {
                    var11 = -0.0902645;
                }
            } else {
                if (input[2] < 5.0417285) {
                    var11 = 0.04672022;
                } else {
                    var11 = -0.08306732;
                }
            }
        } else {
            if (input[0] < 22.943277) {
                if (input[2] < 4.972397) {
                    var11 = 0.08482944;
                } else {
                    var11 = -0.034148462;
                }
            } else {
                if (input[2] < 8.723437) {
                    var11 = -0.09959126;
                } else {
                    var11 = -0.017921513;
                }
            }
        }
    }
    var var12;
    if (input[1] < 5.1437044) {
        if (input[2] < 5.0417285) {
            if (input[1] < 4.0469975) {
                if (input[8] < 5.957519) {
                    var12 = 0.07303254;
                } else {
                    var12 = 0.03948405;
                }
            } else {
                if (input[5] < 62.0) {
                    var12 = -0.0451212;
                } else {
                    var12 = 0.03953781;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var12 = -0.09288939;
                } else {
                    var12 = 0.04717434;
                }
            } else {
                if (input[2] < 9.570045) {
                    var12 = 0.08514336;
                } else {
                    var12 = -0.009053134;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[1] < 5.2220235) {
                    var12 = 0.00020371538;
                } else {
                    var12 = -0.08960167;
                }
            } else {
                if (input[2] < 4.972397) {
                    var12 = 0.036275413;
                } else {
                    var12 = -0.090937756;
                }
            }
        } else {
            if (input[2] < 4.7130737) {
                if (input[8] < 3.0767796) {
                    var12 = 0.081201434;
                } else {
                    var12 = 0.033283196;
                }
            } else {
                if (input[3] < 1.0) {
                    var12 = -0.0728058;
                } else {
                    var12 = 0.06052491;
                }
            }
        }
    }
    var var13;
    if (input[0] < 24.023436) {
        if (input[2] < 5.0417285) {
            if (input[4] < 1.0) {
                if (input[3] < 1.0) {
                    var13 = 0.0072200513;
                } else {
                    var13 = 0.076597184;
                }
            } else {
                var13 = 0.09555947;
            }
        } else {
            if (input[4] < 1.0) {
                if (input[3] < 1.0) {
                    var13 = -0.08817258;
                } else {
                    var13 = 0.0044595804;
                }
            } else {
                if (input[3] < 1.0) {
                    var13 = 0.018078815;
                } else {
                    var13 = 0.09698251;
                }
            }
        }
    } else {
        if (input[2] < 9.892824) {
            if (input[2] < 0.31446156) {
                if (input[5] < 74.0) {
                    var13 = 0.017462205;
                } else {
                    var13 = -0.0674983;
                }
            } else {
                var13 = -0.09465432;
            }
        } else {
            var13 = -0.012484363;
        }
    }
    var var14;
    if (input[1] < 5.178873) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.0856853) {
                if (input[1] < 4.980887) {
                    var14 = 0.087571464;
                } else {
                    var14 = 0.0052452693;
                }
            } else {
                if (input[4] < 1.0) {
                    var14 = -0.052082684;
                } else {
                    var14 = 0.09327477;
                }
            }
        } else {
            if (input[6] < 2.0) {
                if (input[5] < 63.0) {
                    var14 = -0.035167;
                } else {
                    var14 = -0.10257307;
                }
            } else {
                if (input[5] < 82.0) {
                    var14 = -0.08422015;
                } else {
                    var14 = -0.0016993021;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[0] < 29.553549) {
                    var14 = -0.08532665;
                } else {
                    var14 = 0.011295239;
                }
            } else {
                if (input[2] < 4.851018) {
                    var14 = 0.03211745;
                } else {
                    var14 = -0.08567712;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[2] < 5.0417285) {
                    var14 = 0.088853106;
                } else {
                    var14 = -0.032549217;
                }
            } else {
                var14 = -0.09979377;
            }
        }
    }
    var var15;
    if (input[1] < 5.1437044) {
        if (input[0] < 24.023436) {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var15 = 0.0025092857;
                } else {
                    var15 = 0.100619696;
                }
            } else {
                if (input[1] < 4.0469975) {
                    var15 = 0.10042886;
                } else {
                    var15 = 0.06292086;
                }
            }
        } else {
            if (input[1] < 4.7992725) {
                if (input[5] < 61.0) {
                    var15 = -0.031832192;
                } else {
                    var15 = -0.09057099;
                }
            } else {
                var15 = -0.025401749;
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[0] < 26.503284) {
                    var15 = -0.08625283;
                } else {
                    var15 = -0.037006214;
                }
            } else {
                if (input[0] < 23.202215) {
                    var15 = -0.0074751466;
                } else {
                    var15 = -0.080223486;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[3] < 1.0) {
                    var15 = 0.00542483;
                } else {
                    var15 = 0.09775553;
                }
            } else {
                var15 = -0.09834178;
            }
        }
    }
    var var16;
    if (input[1] < 5.0395193) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.0856853) {
                if (input[8] < 9.660247) {
                    var16 = 0.08600182;
                } else {
                    var16 = 0.006992726;
                }
            } else {
                if (input[3] < 1.0) {
                    var16 = -0.047825273;
                } else {
                    var16 = 0.09552835;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[2] < 1.5809308) {
                    var16 = -0.03791937;
                } else {
                    var16 = -0.09136031;
                }
            } else {
                if (input[6] < 2.0) {
                    var16 = -0.07429127;
                } else {
                    var16 = 0.009561716;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[8] < 0.2145742) {
                var16 = 0.017718049;
            } else {
                if (input[2] < 0.7304917) {
                    var16 = -0.026197223;
                } else {
                    var16 = -0.07063357;
                }
            }
        } else {
            if (input[0] < 23.202215) {
                if (input[2] < 4.972397) {
                    var16 = 0.06724866;
                } else {
                    var16 = -0.03659487;
                }
            } else {
                if (input[1] < 9.4469385) {
                    var16 = -0.09069342;
                } else {
                    var16 = -0.012078652;
                }
            }
        }
    }
    var var17;
    if (input[1] < 5.02181) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.0417285) {
                if (input[0] < 2.02475) {
                    var17 = 0.037459463;
                } else {
                    var17 = 0.08784465;
                }
            } else {
                if (input[3] < 1.0) {
                    var17 = -0.044884127;
                } else {
                    var17 = 0.08751283;
                }
            }
        } else {
            if (input[0] < 25.847956) {
                if (input[5] < 85.0) {
                    var17 = -0.07989875;
                } else {
                    var17 = 0.062438853;
                }
            } else {
                var17 = -0.09170944;
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[1] < 9.874924) {
                    var17 = -0.078548774;
                } else {
                    var17 = -0.012124356;
                }
            } else {
                if (input[2] < 4.776381) {
                    var17 = 0.03903035;
                } else {
                    var17 = -0.07360892;
                }
            }
        } else {
            if (input[2] < 5.0417285) {
                if (input[0] < 23.656693) {
                    var17 = 0.092420444;
                } else {
                    var17 = -0.08446269;
                }
            } else {
                if (input[3] < 1.0) {
                    var17 = -0.07806704;
                } else {
                    var17 = 0.051863708;
                }
            }
        }
    }
    var var18;
    if (input[2] < 5.0417285) {
        if (input[0] < 24.023436) {
            if (input[4] < 1.0) {
                if (input[2] < 0.8050797) {
                    var18 = 0.03940737;
                } else {
                    var18 = 0.012710401;
                }
            } else {
                var18 = 0.084354214;
            }
        } else {
            if (input[2] < 0.46861696) {
                if (input[7] < 8.137761) {
                    var18 = -0.05322924;
                } else {
                    var18 = 0.02102035;
                }
            } else {
                if (input[8] < 0.95959884) {
                    var18 = -0.017474826;
                } else {
                    var18 = -0.08242729;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[7] < 8.5629635) {
                if (input[8] < 4.120716) {
                    var18 = -0.0666902;
                } else {
                    var18 = -0.045444526;
                }
            } else {
                if (input[8] < 1.2821596) {
                    var18 = -0.030829262;
                } else {
                    var18 = -0.07780291;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[8] < 4.434328) {
                    var18 = 0.0020549388;
                } else {
                    var18 = 0.05179062;
                }
            } else {
                if (input[7] < 4.9881477) {
                    var18 = -0.023111979;
                } else {
                    var18 = -0.09305722;
                }
            }
        }
    }
    var var19;
    if (input[1] < 5.02181) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.15719) {
                if (input[0] < 0.5305209) {
                    var19 = 0.00041844673;
                } else {
                    var19 = 0.07917821;
                }
            } else {
                if (input[4] < 1.0) {
                    var19 = -0.043885622;
                } else {
                    var19 = 0.10540076;
                }
            }
        } else {
            if (input[6] < 2.0) {
                if (input[5] < 62.0) {
                    var19 = -0.017013043;
                } else {
                    var19 = -0.091607586;
                }
            } else {
                if (input[5] < 82.0) {
                    var19 = -0.07186593;
                } else {
                    var19 = 0.011350659;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[1] < 5.2220235) {
                    var19 = -0.022232663;
                } else {
                    var19 = -0.07640075;
                }
            } else {
                if (input[2] < 3.9627795) {
                    var19 = 0.043064073;
                } else {
                    var19 = -0.06419524;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[2] < 5.0417285) {
                    var19 = 0.08970303;
                } else {
                    var19 = -0.028089894;
                }
            } else {
                var19 = -0.08655883;
            }
        }
    }
    var var20;
    if (input[1] < 5.2220235) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.0417285) {
                if (input[1] < 4.980887) {
                    var20 = 0.07582734;
                } else {
                    var20 = 0.0059413845;
                }
            } else {
                if (input[3] < 1.0) {
                    var20 = -0.03869046;
                } else {
                    var20 = 0.0855777;
                }
            }
        } else {
            if (input[2] < 2.6739366) {
                if (input[0] < 26.436045) {
                    var20 = 0.006583568;
                } else {
                    var20 = -0.0640577;
                }
            } else {
                var20 = -0.08081397;
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[0] < 26.503284) {
                    var20 = -0.07562613;
                } else {
                    var20 = -0.008047376;
                }
            } else {
                if (input[2] < 4.972397) {
                    var20 = 0.02787207;
                } else {
                    var20 = -0.0774164;
                }
            }
        } else {
            if (input[2] < 4.128421) {
                if (input[0] < 23.656693) {
                    var20 = 0.086544566;
                } else {
                    var20 = -0.061863218;
                }
            } else {
                if (input[3] < 1.0) {
                    var20 = -0.06531926;
                } else {
                    var20 = 0.05858739;
                }
            }
        }
    }
    var var21;
    if (input[1] < 5.2220235) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.0417285) {
                if (input[1] < 4.980887) {
                    var21 = 0.07307066;
                } else {
                    var21 = 0.0018571356;
                }
            } else {
                if (input[4] < 1.0) {
                    var21 = -0.038139094;
                } else {
                    var21 = 0.08289156;
                }
            }
        } else {
            if (input[1] < 4.7992725) {
                if (input[6] < 2.0) {
                    var21 = -0.08472279;
                } else {
                    var21 = -0.049077127;
                }
            } else {
                var21 = -0.013486473;
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[0] < 29.42136) {
                    var21 = -0.06868192;
                } else {
                    var21 = 0.02466197;
                }
            } else {
                if (input[2] < 4.972397) {
                    var21 = 0.023158656;
                } else {
                    var21 = -0.073964015;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[2] < 5.0417285) {
                    var21 = 0.07851652;
                } else {
                    var21 = -0.016510129;
                }
            } else {
                var21 = -0.08497425;
            }
        }
    }
    var var22;
    if (input[1] < 5.178873) {
        if (input[2] < 5.0417285) {
            if (input[2] < 2.9597259) {
                if (input[5] < 88.0) {
                    var22 = 0.057465475;
                } else {
                    var22 = 0.012635542;
                }
            } else {
                if (input[5] < 68.0) {
                    var22 = -0.020723965;
                } else {
                    var22 = 0.04014409;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var22 = -0.075982645;
                } else {
                    var22 = 0.033939164;
                }
            } else {
                if (input[5] < 65.0) {
                    var22 = -0.009903209;
                } else {
                    var22 = 0.07690402;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[4] < 1.0) {
                if (input[1] < 9.874924) {
                    var22 = -0.07039423;
                } else {
                    var22 = 0.014409662;
                }
            } else {
                if (input[2] < 4.7130737) {
                    var22 = 0.04986267;
                } else {
                    var22 = -0.07270547;
                }
            }
        } else {
            if (input[2] < 4.972397) {
                if (input[8] < 3.2116446) {
                    var22 = -0.014241132;
                } else {
                    var22 = 0.045468282;
                }
            } else {
                if (input[4] < 1.0) {
                    var22 = -0.066468015;
                } else {
                    var22 = 0.057229187;
                }
            }
        }
    }
    var var23;
    if (input[0] < 24.023436) {
        if (input[1] < 4.961577) {
            if (input[2] < 5.0856853) {
                if (input[0] < 0.5305209) {
                    var23 = -0.014930099;
                } else {
                    var23 = 0.07210183;
                }
            } else {
                if (input[3] < 1.0) {
                    var23 = -0.04211283;
                } else {
                    var23 = 0.08179014;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[5] < 66.0) {
                    var23 = -0.009679807;
                } else {
                    var23 = -0.061035756;
                }
            } else {
                if (input[2] < 4.972397) {
                    var23 = 0.06512196;
                } else {
                    var23 = -0.017817615;
                }
            }
        }
    } else {
        if (input[1] < 9.636353) {
            if (input[1] < 3.136569) {
                if (input[1] < 2.5354044) {
                    var23 = -0.064373165;
                } else {
                    var23 = 0.013771688;
                }
            } else {
                if (input[0] < 29.42136) {
                    var23 = -0.0838404;
                } else {
                    var23 = -0.014177912;
                }
            }
        } else {
            if (input[2] < 3.3539808) {
                var23 = -0.011292119;
            } else {
                var23 = 0.03349832;
            }
        }
    }
    var var24;
    if (input[1] < 5.2220235) {
        if (input[0] < 23.789999) {
            if (input[2] < 5.0856853) {
                if (input[0] < 2.02475) {
                    var24 = 0.0197505;
                } else {
                    var24 = 0.06844742;
                }
            } else {
                if (input[4] < 1.0) {
                    var24 = -0.030327577;
                } else {
                    var24 = 0.08018928;
                }
            }
        } else {
            if (input[5] < 85.0) {
                if (input[2] < 0.46861696) {
                    var24 = -0.00041730743;
                } else {
                    var24 = -0.0750588;
                }
            } else {
                if (input[3] < 1.0) {
                    var24 = -0.05291186;
                } else {
                    var24 = 0.06229961;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[0] < 26.503284) {
                    var24 = -0.070525214;
                } else {
                    var24 = -0.006982981;
                }
            } else {
                if (input[2] < 4.972397) {
                    var24 = 0.019107021;
                } else {
                    var24 = -0.05434088;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[2] < 5.0417285) {
                    var24 = 0.071863554;
                } else {
                    var24 = -0.010305261;
                }
            } else {
                var24 = -0.08198667;
            }
        }
    }
    var var25;
    if (input[0] < 24.023436) {
        if (input[1] < 5.02181) {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var25 = -0.00336992;
                } else {
                    var25 = 0.08578401;
                }
            } else {
                if (input[1] < 4.0941887) {
                    var25 = 0.0902049;
                } else {
                    var25 = 0.046475966;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var25 = -0.06214812;
                } else {
                    var25 = -0.0020565926;
                }
            } else {
                if (input[4] < 1.0) {
                    var25 = 0.0038014613;
                } else {
                    var25 = 0.08853667;
                }
            }
        }
    } else {
        if (input[1] < 9.821632) {
            if (input[0] < 29.795692) {
                if (input[8] < 0.95959884) {
                    var25 = -0.031317815;
                } else {
                    var25 = -0.07191211;
                }
            } else {
                var25 = 0.012427544;
            }
        } else {
            var25 = 0.024877321;
        }
    }
    var var26;
    if (input[2] < 4.547586) {
        if (input[0] < 24.023436) {
            if (input[3] < 1.0) {
                if (input[0] < 9.666452) {
                    var26 = 0.037460443;
                } else {
                    var26 = 0.0067930566;
                }
            } else {
                if (input[8] < 3.6465592) {
                    var26 = 0.0032991292;
                } else {
                    var26 = 0.08734182;
                }
            }
        } else {
            if (input[7] < 8.137761) {
                if (input[2] < 4.128421) {
                    var26 = -0.081444144;
                } else {
                    var26 = -0.015303545;
                }
            } else {
                if (input[7] < 8.665081) {
                    var26 = 0.034533802;
                } else {
                    var26 = -0.056205377;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[7] < 4.652419) {
                if (input[8] < 1.6674339) {
                    var26 = 0.043483894;
                } else {
                    var26 = -0.020585846;
                }
            } else {
                if (input[2] < 5.0417285) {
                    var26 = -0.015970983;
                } else {
                    var26 = -0.056697216;
                }
            }
        } else {
            if (input[0] < 23.789999) {
                if (input[7] < 9.225078) {
                    var26 = 0.04153642;
                } else {
                    var26 = -0.03806853;
                }
            } else {
                if (input[8] < 1.360667) {
                    var26 = -0.010696062;
                } else {
                    var26 = -0.07437676;
                }
            }
        }
    }
    var var27;
    if (input[0] < 24.023436) {
        if (input[2] < 4.4781265) {
            if (input[4] < 1.0) {
                if (input[3] < 1.0) {
                    var27 = 0.009520594;
                } else {
                    var27 = 0.059820488;
                }
            } else {
                if (input[7] < 5.028807) {
                    var27 = 0.027061595;
                } else {
                    var27 = 0.081528746;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[3] < 1.0) {
                    var27 = -0.058561467;
                } else {
                    var27 = 0.015247315;
                }
            } else {
                if (input[3] < 1.0) {
                    var27 = 0.021007929;
                } else {
                    var27 = 0.08052693;
                }
            }
        }
    } else {
        if (input[2] < 6.1358604) {
            if (input[2] < 2.224361) {
                if (input[7] < 8.642362) {
                    var27 = -0.06290258;
                } else {
                    var27 = 0.011658285;
                }
            } else {
                if (input[6] < 3.0) {
                    var27 = -0.086641386;
                } else {
                    var27 = -0.029385682;
                }
            }
        } else {
            if (input[7] < 4.604547) {
                var27 = 0.044323325;
            } else {
                if (input[2] < 6.559179) {
                    var27 = 0.029096749;
                } else {
                    var27 = -0.059458442;
                }
            }
        }
    }
    var var28;
    if (input[1] < 5.2220235) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.0417285) {
                if (input[1] < 2.7244422) {
                    var28 = 0.07670613;
                } else {
                    var28 = 0.037305072;
                }
            } else {
                if (input[3] < 1.0) {
                    var28 = -0.029631207;
                } else {
                    var28 = 0.07093894;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[2] < 0.46861696) {
                    var28 = -0.011850929;
                } else {
                    var28 = -0.07325199;
                }
            } else {
                if (input[5] < 81.0) {
                    var28 = -0.05265589;
                } else {
                    var28 = 0.045962937;
                }
            }
        }
    } else {
        if (input[5] < 80.0) {
            if (input[0] < 3.1470141) {
                if (input[9] < 1.0) {
                    var28 = 0.05848756;
                } else {
                    var28 = -0.052490864;
                }
            } else {
                if (input[2] < 1.5098366) {
                    var28 = 0.0049396213;
                } else {
                    var28 = -0.038108073;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[1] < 9.551638) {
                    var28 = -0.07460866;
                } else {
                    var28 = -0.014257606;
                }
            } else {
                if (input[2] < 4.851018) {
                    var28 = 0.040593844;
                } else {
                    var28 = -0.031136887;
                }
            }
        }
    }
    var var29;
    if (input[1] < 5.2220235) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.15719) {
                if (input[5] < 70.0) {
                    var29 = 0.027243134;
                } else {
                    var29 = 0.07096011;
                }
            } else {
                if (input[4] < 1.0) {
                    var29 = -0.037183948;
                } else {
                    var29 = 0.0825942;
                }
            }
        } else {
            if (input[6] < 2.0) {
                if (input[0] < 29.269283) {
                    var29 = -0.08243793;
                } else {
                    var29 = -0.025136076;
                }
            } else {
                if (input[5] < 82.0) {
                    var29 = -0.053062413;
                } else {
                    var29 = 0.01901983;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[0] < 2.7819626) {
                if (input[5] < 72.0) {
                    var29 = 0.04521079;
                } else {
                    var29 = -0.048847802;
                }
            } else {
                if (input[2] < 0.27784798) {
                    var29 = 0.008491677;
                } else {
                    var29 = -0.05694919;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[3] < 1.0) {
                    var29 = -0.0060774;
                } else {
                    var29 = 0.085778676;
                }
            } else {
                var29 = -0.074404426;
            }
        }
    }
    var var30;
    if (input[1] < 5.2220235) {
        if (input[0] < 24.023436) {
            if (input[2] < 4.4781265) {
                if (input[1] < 4.980887) {
                    var30 = 0.0698246;
                } else {
                    var30 = -0.0069027147;
                }
            } else {
                if (input[3] < 1.0) {
                    var30 = -0.02371669;
                } else {
                    var30 = 0.06530219;
                }
            }
        } else {
            if (input[5] < 61.0) {
                var30 = 0.024139477;
            } else {
                if (input[6] < 2.0) {
                    var30 = -0.07460611;
                } else {
                    var30 = -0.026563857;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[5] < 74.0) {
                if (input[0] < 5.507832) {
                    var30 = 0.009574381;
                } else {
                    var30 = -0.03584504;
                }
            } else {
                if (input[6] < 1.0) {
                    var30 = -0.026194083;
                } else {
                    var30 = -0.0686897;
                }
            }
        } else {
            if (input[0] < 23.202215) {
                if (input[2] < 4.972397) {
                    var30 = 0.05727278;
                } else {
                    var30 = -0.016979024;
                }
            } else {
                if (input[2] < 7.876961) {
                    var30 = -0.07786754;
                } else {
                    var30 = -0.006684951;
                }
            }
        }
    }
    var var31;
    if (input[1] < 4.961577) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.0417285) {
                if (input[0] < 0.8221607) {
                    var31 = -0.012051889;
                } else {
                    var31 = 0.0643165;
                }
            } else {
                if (input[4] < 1.0) {
                    var31 = -0.031858653;
                } else {
                    var31 = 0.08389164;
                }
            }
        } else {
            if (input[2] < 2.6739366) {
                if (input[1] < 2.6540544) {
                    var31 = 0.029786283;
                } else {
                    var31 = -0.043015692;
                }
            } else {
                if (input[2] < 6.51713) {
                    var31 = -0.08005474;
                } else {
                    var31 = -0.029391719;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[0] < 26.872707) {
                    var31 = -0.060278714;
                } else {
                    var31 = -0.007645473;
                }
            } else {
                if (input[2] < 4.851018) {
                    var31 = 0.03058855;
                } else {
                    var31 = -0.05570543;
                }
            }
        } else {
            if (input[2] < 5.15719) {
                if (input[0] < 23.656693) {
                    var31 = 0.06700051;
                } else {
                    var31 = -0.058176067;
                }
            } else {
                if (input[3] < 1.0) {
                    var31 = -0.05976156;
                } else {
                    var31 = 0.05514133;
                }
            }
        }
    }
    var var32;
    if (input[0] < 24.023436) {
        if (input[4] < 1.0) {
            if (input[2] < 4.615061) {
                if (input[8] < 9.660247) {
                    var32 = 0.01528198;
                } else {
                    var32 = -0.04331267;
                }
            } else {
                if (input[7] < 9.305303) {
                    var32 = -0.027906684;
                } else {
                    var32 = -0.07388379;
                }
            }
        } else {
            if (input[6] < 2.0) {
                if (input[2] < 5.15719) {
                    var32 = 0.08171401;
                } else {
                    var32 = 0.045017984;
                }
            } else {
                if (input[0] < 10.362395) {
                    var32 = -0.0082767205;
                } else {
                    var32 = 0.048565086;
                }
            }
        }
    } else {
        if (input[0] < 29.269283) {
            if (input[7] < 9.50808) {
                if (input[2] < 9.003759) {
                    var32 = -0.072408825;
                } else {
                    var32 = -0.02011522;
                }
            } else {
                if (input[7] < 9.723904) {
                    var32 = 0.028176248;
                } else {
                    var32 = -0.050758258;
                }
            }
        } else {
            if (input[8] < 5.7381105) {
                var32 = 0.056833923;
            } else {
                var32 = -0.056486323;
            }
        }
    }
    var var33;
    if (input[1] < 4.9006696) {
        if (input[0] < 24.023436) {
            if (input[2] < 5.0417285) {
                if (input[0] < 0.6093405) {
                    var33 = -0.02454071;
                } else {
                    var33 = 0.060747527;
                }
            } else {
                if (input[3] < 1.0) {
                    var33 = -0.02470496;
                } else {
                    var33 = 0.08954326;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[0] < 26.022099) {
                    var33 = -0.023159556;
                } else {
                    var33 = -0.079394534;
                }
            } else {
                if (input[4] < 1.0) {
                    var33 = -0.047868066;
                } else {
                    var33 = 0.09946501;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[0] < 26.503284) {
                    var33 = -0.05873979;
                } else {
                    var33 = 0.012664775;
                }
            } else {
                if (input[2] < 5.021113) {
                    var33 = 0.020305425;
                } else {
                    var33 = -0.057686914;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[2] < 5.3544254) {
                    var33 = 0.05417867;
                } else {
                    var33 = -0.014717762;
                }
            } else {
                var33 = -0.06874241;
            }
        }
    }
    var var34;
    if (input[1] < 5.02181) {
        if (input[0] < 24.023436) {
            if (input[2] < 4.4781265) {
                if (input[5] < 64.0) {
                    var34 = 0.012243505;
                } else {
                    var34 = 0.06647429;
                }
            } else {
                if (input[4] < 1.0) {
                    var34 = -0.02348713;
                } else {
                    var34 = 0.081047006;
                }
            }
        } else {
            if (input[6] < 2.0) {
                if (input[5] < 63.0) {
                    var34 = 0.031610887;
                } else {
                    var34 = -0.07842528;
                }
            } else {
                if (input[5] < 82.0) {
                    var34 = -0.044868782;
                } else {
                    var34 = 0.044295978;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[5] < 80.0) {
                if (input[0] < 26.872707) {
                    var34 = -0.027442364;
                } else {
                    var34 = 0.043790154;
                }
            } else {
                if (input[1] < 9.551638) {
                    var34 = -0.06941971;
                } else {
                    var34 = -0.0047729686;
                }
            }
        } else {
            if (input[0] < 23.202215) {
                if (input[4] < 1.0) {
                    var34 = 0.0044005127;
                } else {
                    var34 = 0.07959652;
                }
            } else {
                if (input[2] < 7.026943) {
                    var34 = -0.074856795;
                } else {
                    var34 = -0.0075207213;
                }
            }
        }
    }
    var var35;
    if (input[1] < 5.2220235) {
        if (input[0] < 23.789999) {
            if (input[2] < 5.15719) {
                if (input[5] < 64.0) {
                    var35 = -0.01086288;
                } else {
                    var35 = 0.057300143;
                }
            } else {
                if (input[4] < 1.0) {
                    var35 = -0.028377298;
                } else {
                    var35 = 0.068842225;
                }
            }
        } else {
            if (input[1] < 4.7992725) {
                if (input[2] < 1.5809308) {
                    var35 = 0.0066286963;
                } else {
                    var35 = -0.06244641;
                }
            } else {
                var35 = 0.025122367;
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[0] < 2.9147844) {
                if (input[5] < 66.0) {
                    var35 = 0.08571227;
                } else {
                    var35 = -0.025937434;
                }
            } else {
                if (input[1] < 9.874924) {
                    var35 = -0.048055988;
                } else {
                    var35 = 0.034238312;
                }
            }
        } else {
            if (input[2] < 4.128421) {
                if (input[0] < 23.656693) {
                    var35 = 0.062078554;
                } else {
                    var35 = -0.049381956;
                }
            } else {
                if (input[3] < 1.0) {
                    var35 = -0.04611566;
                } else {
                    var35 = 0.051193193;
                }
            }
        }
    }
    var var36;
    if (input[3] < 1.0) {
        if (input[2] < 5.0417285) {
            if (input[1] < 4.65033) {
                if (input[0] < 22.943277) {
                    var36 = 0.052336406;
                } else {
                    var36 = -0.050444424;
                }
            } else {
                if (input[4] < 1.0) {
                    var36 = -0.050318643;
                } else {
                    var36 = 0.027241616;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[0] < 28.656517) {
                    var36 = -0.05649913;
                } else {
                    var36 = 0.054109238;
                }
            } else {
                if (input[1] < 4.961577) {
                    var36 = 0.043412164;
                } else {
                    var36 = -0.04997005;
                }
            }
        }
    } else {
        if (input[0] < 23.789999) {
            if (input[1] < 4.0469975) {
                var36 = 0.0848928;
            } else {
                if (input[1] < 4.28457) {
                    var36 = -0.10214885;
                } else {
                    var36 = 0.03312111;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[2] < 8.326004) {
                    var36 = -0.07724484;
                } else {
                    var36 = -0.004496487;
                }
            } else {
                var36 = 0.03355372;
            }
        }
    }
    var var37;
    if (input[3] < 1.0) {
        if (input[4] < 1.0) {
            if (input[2] < 5.0856853) {
                if (input[8] < 5.2336473) {
                    var37 = 0.0011819681;
                } else {
                    var37 = -0.022567365;
                }
            } else {
                if (input[5] < 66.0) {
                    var37 = 0.017433282;
                } else {
                    var37 = -0.066084184;
                }
            }
        } else {
            if (input[2] < 5.0417285) {
                if (input[5] < 85.0) {
                    var37 = 0.063859046;
                } else {
                    var37 = -0.0039242245;
                }
            } else {
                if (input[7] < 4.318298) {
                    var37 = 0.06446543;
                } else {
                    var37 = -0.014911451;
                }
            }
        }
    } else {
        if (input[8] < 3.8577268) {
            if (input[8] < 3.3767855) {
                if (input[8] < 1.7470002) {
                    var37 = -0.01348193;
                } else {
                    var37 = 0.026880495;
                }
            } else {
                var37 = -0.07152662;
            }
        } else {
            if (input[7] < 5.344279) {
                if (input[7] < 4.3823013) {
                    var37 = 0.020247385;
                } else {
                    var37 = 0.09632979;
                }
            } else {
                if (input[2] < 4.5757937) {
                    var37 = 0.062060475;
                } else {
                    var37 = 0.008176304;
                }
            }
        }
    }
    var var38;
    if (input[3] < 1.0) {
        if (input[4] < 1.0) {
            if (input[1] < 4.65033) {
                if (input[8] < 5.957519) {
                    var38 = 0.00936009;
                } else {
                    var38 = -0.038665477;
                }
            } else {
                if (input[0] < 26.503284) {
                    var38 = -0.048980642;
                } else {
                    var38 = 0.013082343;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[1] < 5.0395193) {
                    var38 = 0.079000376;
                } else {
                    var38 = -0.003599574;
                }
            } else {
                var38 = -0.07743238;
            }
        }
    } else {
        if (input[0] < 23.086323) {
            if (input[1] < 4.0941887) {
                if (input[5] < 63.0) {
                    var38 = 0.01433269;
                } else {
                    var38 = 0.08251092;
                }
            } else {
                if (input[1] < 4.28457) {
                    var38 = -0.08567245;
                } else {
                    var38 = 0.027554095;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[7] < 8.681632) {
                    var38 = -0.06946658;
                } else {
                    var38 = -0.009102652;
                }
            } else {
                var38 = 0.023907417;
            }
        }
    }
    var var39;
    if (input[1] < 4.961577) {
        if (input[0] < 24.023436) {
            if (input[2] < 4.615061) {
                if (input[5] < 64.0) {
                    var39 = -0.004760462;
                } else {
                    var39 = 0.061876267;
                }
            } else {
                if (input[4] < 1.0) {
                    var39 = -0.018390574;
                } else {
                    var39 = 0.06492154;
                }
            }
        } else {
            if (input[6] < 2.0) {
                if (input[5] < 64.0) {
                    var39 = -0.014090266;
                } else {
                    var39 = -0.0746496;
                }
            } else {
                if (input[5] < 78.0) {
                    var39 = -0.047463942;
                } else {
                    var39 = 0.03098365;
                }
            }
        }
    } else {
        if (input[5] < 68.0) {
            if (input[7] < 7.551696) {
                if (input[9] < 1.0) {
                    var39 = 0.04269502;
                } else {
                    var39 = -0.034706548;
                }
            } else {
                if (input[2] < 4.1090894) {
                    var39 = 0.004573779;
                } else {
                    var39 = -0.06042462;
                }
            }
        } else {
            if (input[1] < 7.8162975) {
                if (input[2] < 1.5506747) {
                    var39 = 0.015269752;
                } else {
                    var39 = -0.03031886;
                }
            } else {
                if (input[4] < 1.0) {
                    var39 = -0.056898516;
                } else {
                    var39 = -0.0086882515;
                }
            }
        }
    }
    var var40;
    if (input[3] < 1.0) {
        if (input[2] < 5.0417285) {
            if (input[1] < 4.65033) {
                if (input[8] < 6.3239894) {
                    var40 = 0.06371821;
                } else {
                    var40 = 0.000530325;
                }
            } else {
                if (input[4] < 1.0) {
                    var40 = -0.043625057;
                } else {
                    var40 = 0.027374543;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[5] < 66.0) {
                    var40 = -0.0013697479;
                } else {
                    var40 = -0.058230545;
                }
            } else {
                if (input[1] < 5.02181) {
                    var40 = 0.037914976;
                } else {
                    var40 = -0.05174561;
                }
            }
        }
    } else {
        if (input[1] < 2.588563) {
            if (input[8] < 2.0091064) {
                var40 = -0.007659177;
            } else {
                var40 = 0.07738699;
            }
        } else {
            if (input[7] < 9.1620865) {
                if (input[1] < 8.507318) {
                    var40 = 0.03639152;
                } else {
                    var40 = -0.0069854506;
                }
            } else {
                if (input[8] < 4.8676405) {
                    var40 = -0.091217436;
                } else {
                    var40 = 0.016876236;
                }
            }
        }
    }
    var var41;
    if (input[1] < 5.02181) {
        if (input[2] < 2.9597259) {
            if (input[5] < 88.0) {
                if (input[6] < 3.0) {
                    var41 = 0.055455994;
                } else {
                    var41 = -0.005734225;
                }
            } else {
                if (input[7] < 7.2941628) {
                    var41 = -0.04845114;
                } else {
                    var41 = 0.03716009;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var41 = -0.036953866;
                } else {
                    var41 = 0.03436297;
                }
            } else {
                if (input[7] < 9.225078) {
                    var41 = 0.06289934;
                } else {
                    var41 = -0.06239902;
                }
            }
        }
    } else {
        if (input[7] < 9.1620865) {
            if (input[4] < 1.0) {
                if (input[7] < 4.7429748) {
                    var41 = 0.007020088;
                } else {
                    var41 = -0.03565588;
                }
            } else {
                if (input[1] < 7.8965235) {
                    var41 = -0.0109112365;
                } else {
                    var41 = 0.051319573;
                }
            }
        } else {
            if (input[2] < 1.8238978) {
                if (input[5] < 77.0) {
                    var41 = -0.051117726;
                } else {
                    var41 = 0.009595754;
                }
            } else {
                if (input[6] < 1.0) {
                    var41 = -0.023917314;
                } else {
                    var41 = -0.08327433;
                }
            }
        }
    }
    var var42;
    if (input[3] < 1.0) {
        if (input[2] < 4.4781265) {
            if (input[1] < 4.65033) {
                if (input[0] < 26.022099) {
                    var42 = 0.0485226;
                } else {
                    var42 = -0.05959743;
                }
            } else {
                if (input[5] < 73.0) {
                    var42 = 0.006527836;
                } else {
                    var42 = -0.044569746;
                }
            }
        } else {
            if (input[8] < 0.2145742) {
                var42 = 0.05981902;
            } else {
                if (input[7] < 7.8088565) {
                    var42 = -0.017535318;
                } else {
                    var42 = -0.050119042;
                }
            }
        }
    } else {
        if (input[0] < 23.789999) {
            if (input[1] < 4.0941887) {
                var42 = 0.08032646;
            } else {
                if (input[1] < 4.28457) {
                    var42 = -0.074071065;
                } else {
                    var42 = 0.032382905;
                }
            }
        } else {
            if (input[6] < 2.0) {
                var42 = -0.07286908;
            } else {
                if (input[1] < 4.826436) {
                    var42 = 0.054336753;
                } else {
                    var42 = -0.031160137;
                }
            }
        }
    }
    var var43;
    if (input[4] < 1.0) {
        if (input[3] < 1.0) {
            if (input[2] < 8.578097) {
                if (input[1] < 8.612849) {
                    var43 = -0.0078329565;
                } else {
                    var43 = -0.059496608;
                }
            } else {
                if (input[1] < 7.5469813) {
                    var43 = -0.07849679;
                } else {
                    var43 = -0.014743873;
                }
            }
        } else {
            if (input[1] < 5.1437044) {
                if (input[2] < 6.833601) {
                    var43 = 0.011295799;
                } else {
                    var43 = 0.07285935;
                }
            } else {
                if (input[2] < 3.9627795) {
                    var43 = 0.022854254;
                } else {
                    var43 = -0.045716885;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[1] < 5.5355473) {
                if (input[2] < 6.51713) {
                    var43 = 0.0096486285;
                } else {
                    var43 = 0.05403797;
                }
            } else {
                if (input[1] < 8.612849) {
                    var43 = -0.028015912;
                } else {
                    var43 = 0.04254866;
                }
            }
        } else {
            if (input[7] < 6.489012) {
                var43 = 0.08939771;
            } else {
                if (input[5] < 74.0) {
                    var43 = -0.005135316;
                } else {
                    var43 = 0.036087845;
                }
            }
        }
    }
    var var44;
    if (input[0] < 24.023436) {
        if (input[4] < 1.0) {
            if (input[3] < 1.0) {
                if (input[2] < 4.8787413) {
                    var44 = 0.0002486102;
                } else {
                    var44 = -0.045631092;
                }
            } else {
                if (input[2] < 2.9597259) {
                    var44 = 0.06116394;
                } else {
                    var44 = 0.007201589;
                }
            }
        } else {
            if (input[2] < 9.570045) {
                if (input[2] < 8.910499) {
                    var44 = 0.031931587;
                } else {
                    var44 = 0.08262283;
                }
            } else {
                var44 = -0.025595672;
            }
        }
    } else {
        if (input[7] < 4.7429748) {
            if (input[0] < 27.568163) {
                if (input[0] < 25.847956) {
                    var44 = -0.01634117;
                } else {
                    var44 = 0.11251396;
                }
            } else {
                var44 = -0.05985819;
            }
        } else {
            if (input[5] < 61.0) {
                var44 = 0.005717166;
            } else {
                if (input[7] < 7.673755) {
                    var44 = -0.072054215;
                } else {
                    var44 = -0.032337178;
                }
            }
        }
    }
    var var45;
    if (input[1] < 5.2220235) {
        if (input[2] < 2.9597259) {
            if (input[1] < 3.938135) {
                if (input[2] < 0.34336644) {
                    var45 = 0.014423251;
                } else {
                    var45 = 0.060491607;
                }
            } else {
                if (input[7] < 6.396638) {
                    var45 = 0.044893045;
                } else {
                    var45 = -0.01503981;
                }
            }
        } else {
            if (input[7] < 9.305303) {
                if (input[3] < 1.0) {
                    var45 = -0.0045661647;
                } else {
                    var45 = 0.051366776;
                }
            } else {
                if (input[7] < 9.624311) {
                    var45 = -0.08302491;
                } else {
                    var45 = 0.0049488684;
                }
            }
        }
    } else {
        if (input[5] < 68.0) {
            if (input[7] < 4.7429748) {
                var45 = 0.06787811;
            } else {
                if (input[1] < 6.8049364) {
                    var45 = -0.036710627;
                } else {
                    var45 = 0.018273149;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[7] < 6.543545) {
                    var45 = -0.0155846905;
                } else {
                    var45 = -0.04961176;
                }
            } else {
                if (input[2] < 4.6499643) {
                    var45 = 0.031565335;
                } else {
                    var45 = -0.02913878;
                }
            }
        }
    }
    var var46;
    if (input[4] < 1.0) {
        if (input[1] < 8.612849) {
            if (input[3] < 1.0) {
                if (input[1] < 7.3160586) {
                    var46 = -0.014758279;
                } else {
                    var46 = 0.033051807;
                }
            } else {
                if (input[8] < 4.050716) {
                    var46 = -0.004947561;
                } else {
                    var46 = 0.039153744;
                }
            }
        } else {
            if (input[1] < 9.908791) {
                if (input[3] < 1.0) {
                    var46 = -0.076779485;
                } else {
                    var46 = -0.014011428;
                }
            } else {
                var46 = 0.018159632;
            }
        }
    } else {
        if (input[1] < 6.152059) {
            if (input[5] < 71.0) {
                if (input[2] < 5.0856853) {
                    var46 = 0.052839506;
                } else {
                    var46 = -0.023812635;
                }
            } else {
                if (input[3] < 1.0) {
                    var46 = 0.044989187;
                } else {
                    var46 = 0.09566209;
                }
            }
        } else {
            if (input[1] < 8.612849) {
                if (input[5] < 69.0) {
                    var46 = 0.020181173;
                } else {
                    var46 = -0.044166215;
                }
            } else {
                if (input[8] < 5.0999255) {
                    var46 = -0.0041597392;
                } else {
                    var46 = 0.08655486;
                }
            }
        }
    }
    var var47;
    if (input[0] < 24.023436) {
        if (input[3] < 1.0) {
            if (input[1] < 4.826436) {
                if (input[2] < 5.0856853) {
                    var47 = 0.03683162;
                } else {
                    var47 = -0.015346156;
                }
            } else {
                if (input[8] < 0.2915419) {
                    var47 = 0.06982264;
                } else {
                    var47 = -0.027004236;
                }
            }
        } else {
            if (input[8] < 3.8577268) {
                if (input[1] < 4.0469975) {
                    var47 = 0.05916153;
                } else {
                    var47 = -0.02558568;
                }
            } else {
                if (input[2] < 5.021113) {
                    var47 = 0.081134185;
                } else {
                    var47 = 0.029378392;
                }
            }
        }
    } else {
        if (input[1] < 9.636353) {
            if (input[2] < 0.46861696) {
                if (input[1] < 3.6557333) {
                    var47 = 0.028570605;
                } else {
                    var47 = -0.009233309;
                }
            } else {
                if (input[8] < 0.95959884) {
                    var47 = 0.0074119656;
                } else {
                    var47 = -0.054335184;
                }
            }
        } else {
            var47 = 0.074392505;
        }
    }
    var var48;
    if (input[1] < 7.640097) {
        if (input[0] < 24.023436) {
            if (input[3] < 1.0) {
                if (input[2] < 5.0417285) {
                    var48 = 0.02598551;
                } else {
                    var48 = -0.014104951;
                }
            } else {
                if (input[1] < 5.1437044) {
                    var48 = 0.07086612;
                } else {
                    var48 = 0.017795078;
                }
            }
        } else {
            if (input[5] < 63.0) {
                if (input[6] < 2.0) {
                    var48 = 0.09417899;
                } else {
                    var48 = -0.04966915;
                }
            } else {
                if (input[6] < 2.0) {
                    var48 = -0.077250436;
                } else {
                    var48 = 0.00031689307;
                }
            }
        }
    } else {
        if (input[5] < 69.0) {
            if (input[1] < 9.2925825) {
                if (input[6] < 2.0) {
                    var48 = -0.056700468;
                } else {
                    var48 = 0.028617881;
                }
            } else {
                if (input[5] < 66.0) {
                    var48 = 0.002000825;
                } else {
                    var48 = 0.08962866;
                }
            }
        } else {
            if (input[0] < 1.6832788) {
                var48 = 0.02924547;
            } else {
                if (input[2] < 9.517992) {
                    var48 = -0.06003101;
                } else {
                    var48 = 0.018421112;
                }
            }
        }
    }
    var var49;
    if (input[4] < 1.0) {
        if (input[1] < 8.612849) {
            if (input[1] < 7.1605663) {
                if (input[1] < 5.2220235) {
                    var49 = 0.0015382982;
                } else {
                    var49 = -0.027940005;
                }
            } else {
                if (input[7] < 8.003549) {
                    var49 = 0.058255557;
                } else {
                    var49 = -0.025834026;
                }
            }
        } else {
            if (input[0] < 26.436045) {
                if (input[3] < 1.0) {
                    var49 = -0.07411216;
                } else {
                    var49 = -0.009276237;
                }
            } else {
                var49 = 0.0315192;
            }
        }
    } else {
        if (input[0] < 23.656693) {
            if (input[1] < 5.0395193) {
                if (input[6] < 2.0) {
                    var49 = 0.08179222;
                } else {
                    var49 = 0.023816127;
                }
            } else {
                if (input[3] < 1.0) {
                    var49 = 0.0018863898;
                } else {
                    var49 = 0.06987822;
                }
            }
        } else {
            if (input[3] < 1.0) {
                var49 = -0.07399109;
            } else {
                if (input[7] < 6.5016146) {
                    var49 = 0.06151253;
                } else {
                    var49 = -0.013953379;
                }
            }
        }
    }
    var var50;
    if (input[1] < 3.136569) {
        if (input[2] < 5.0417285) {
            if (input[0] < 26.436045) {
                if (input[6] < 3.0) {
                    var50 = 0.068357565;
                } else {
                    var50 = 0.0033481114;
                }
            } else {
                var50 = -0.062006854;
            }
        } else {
            if (input[3] < 1.0) {
                if (input[5] < 66.0) {
                    var50 = 0.025081245;
                } else {
                    var50 = -0.03757435;
                }
            } else {
                if (input[5] < 69.0) {
                    var50 = 0.00082024006;
                } else {
                    var50 = 0.05585792;
                }
            }
        }
    } else {
        if (input[0] < 24.023436) {
            if (input[2] < 4.2126513) {
                if (input[1] < 4.961577) {
                    var50 = 0.042702697;
                } else {
                    var50 = -0.002786476;
                }
            } else {
                if (input[1] < 3.4013736) {
                    var50 = -0.08962575;
                } else {
                    var50 = -0.01385166;
                }
            }
        } else {
            if (input[8] < 2.9205813) {
                if (input[2] < 6.2134542) {
                    var50 = -0.04025194;
                } else {
                    var50 = 0.096211374;
                }
            } else {
                if (input[2] < 0.34336644) {
                    var50 = -0.008474469;
                } else {
                    var50 = -0.071746625;
                }
            }
        }
    }
    var var51;
    if (input[7] < 9.305303) {
        if (input[0] < 24.023436) {
            if (input[3] < 1.0) {
                if (input[4] < 1.0) {
                    var51 = -0.009416689;
                } else {
                    var51 = 0.026541067;
                }
            } else {
                if (input[8] < 3.9746518) {
                    var51 = 0.0060527436;
                } else {
                    var51 = 0.057787377;
                }
            }
        } else {
            if (input[2] < 6.1358604) {
                if (input[7] < 8.137761) {
                    var51 = -0.059058215;
                } else {
                    var51 = 0.0076541263;
                }
            } else {
                if (input[2] < 6.6666665) {
                    var51 = 0.08115876;
                } else {
                    var51 = -0.017413668;
                }
            }
        }
    } else {
        if (input[2] < 2.5632932) {
            if (input[9] < 1.0) {
                if (input[7] < 9.782373) {
                    var51 = 0.03888929;
                } else {
                    var51 = -0.026318911;
                }
            } else {
                var51 = -0.025669077;
            }
        } else {
            if (input[8] < 3.2769508) {
                if (input[2] < 7.2053576) {
                    var51 = 0.035229888;
                } else {
                    var51 = -0.02650026;
                }
            } else {
                if (input[7] < 9.624311) {
                    var51 = -0.08792523;
                } else {
                    var51 = -0.03232204;
                }
            }
        }
    }
    var var52;
    if (input[3] < 1.0) {
        if (input[4] < 1.0) {
            if (input[1] < 9.874924) {
                if (input[1] < 8.612849) {
                    var52 = -0.0101957;
                } else {
                    var52 = -0.07318265;
                }
            } else {
                var52 = 0.076134495;
            }
        } else {
            if (input[1] < 5.0395193) {
                if (input[5] < 66.0) {
                    var52 = -0.012938349;
                } else {
                    var52 = 0.045134645;
                }
            } else {
                if (input[1] < 8.668179) {
                    var52 = -0.023397539;
                } else {
                    var52 = 0.031715024;
                }
            }
        }
    } else {
        if (input[1] < 5.1437044) {
            if (input[5] < 63.0) {
                var52 = -0.014108152;
            } else {
                if (input[5] < 88.0) {
                    var52 = 0.06018306;
                } else {
                    var52 = -0.003697763;
                }
            }
        } else {
            if (input[7] < 7.8193073) {
                if (input[7] < 6.042252) {
                    var52 = 0.022997834;
                } else {
                    var52 = -0.040793203;
                }
            } else {
                if (input[1] < 7.514933) {
                    var52 = 0.054014895;
                } else {
                    var52 = -0.01097599;
                }
            }
        }
    }
    var var53;
    if (input[0] < 24.023436) {
        if (input[1] < 5.02181) {
            if (input[2] < 1.8056294) {
                if (input[8] < 6.5097814) {
                    var53 = 0.07516873;
                } else {
                    var53 = 0.014383906;
                }
            } else {
                if (input[3] < 1.0) {
                    var53 = -0.0032607778;
                } else {
                    var53 = 0.04149853;
                }
            }
        } else {
            if (input[5] < 67.0) {
                if (input[0] < 17.907148) {
                    var53 = 0.04405412;
                } else {
                    var53 = -0.023209192;
                }
            } else {
                if (input[8] < 4.935869) {
                    var53 = -0.0406696;
                } else {
                    var53 = -0.0070732213;
                }
            }
        }
    } else {
        if (input[1] < 9.620305) {
            if (input[0] < 29.269283) {
                if (input[1] < 2.9520197) {
                    var53 = -0.0140753575;
                } else {
                    var53 = -0.06740125;
                }
            } else {
                if (input[2] < 6.309786) {
                    var53 = -0.027131092;
                } else {
                    var53 = 0.06508378;
                }
            }
        } else {
            var53 = 0.07191781;
        }
    }
    var var54;
    if (input[0] < 24.023436) {
        if (input[4] < 1.0) {
            if (input[2] < 4.615061) {
                if (input[8] < 4.8676405) {
                    var54 = -0.0053432523;
                } else {
                    var54 = 0.03364818;
                }
            } else {
                if (input[0] < 22.101469) {
                    var54 = -0.025088735;
                } else {
                    var54 = 0.039820008;
                }
            }
        } else {
            if (input[2] < 4.547586) {
                if (input[7] < 4.541606) {
                    var54 = 0.014837506;
                } else {
                    var54 = 0.07500486;
                }
            } else {
                if (input[7] < 8.488847) {
                    var54 = 0.0003671601;
                } else {
                    var54 = 0.057281632;
                }
            }
        }
    } else {
        if (input[2] < 6.1358604) {
            if (input[7] < 8.137761) {
                if (input[8] < 0.95959884) {
                    var54 = 0.023128398;
                } else {
                    var54 = -0.07649624;
                }
            } else {
                if (input[2] < 2.6739366) {
                    var54 = 0.04500323;
                } else {
                    var54 = -0.054926295;
                }
            }
        } else {
            if (input[2] < 6.6666665) {
                var54 = 0.06538145;
            } else {
                if (input[8] < 1.6674339) {
                    var54 = 0.045394022;
                } else {
                    var54 = -0.052016683;
                }
            }
        }
    }
    var var55;
    if (input[1] < 2.7244422) {
        if (input[0] < 26.436045) {
            if (input[8] < 2.8327944) {
                if (input[8] < 2.3810067) {
                    var55 = 0.016950345;
                } else {
                    var55 = -0.039140996;
                }
            } else {
                if (input[1] < 0.72532314) {
                    var55 = 0.0076365885;
                } else {
                    var55 = 0.04975009;
                }
            }
        } else {
            var55 = -0.06599327;
        }
    } else {
        if (input[8] < 0.3596054) {
            if (input[5] < 78.0) {
                if (input[8] < 0.2145742) {
                    var55 = 0.076855056;
                } else {
                    var55 = 0.012515862;
                }
            } else {
                var55 = 0.002343326;
            }
        } else {
            if (input[8] < 4.1407127) {
                if (input[4] < 1.0) {
                    var55 = -0.044213608;
                } else {
                    var55 = 0.0015516786;
                }
            } else {
                if (input[0] < 5.6698656) {
                    var55 = 0.033601776;
                } else {
                    var55 = -0.011838663;
                }
            }
        }
    }
    var var56;
    if (input[4] < 1.0) {
        if (input[2] < 4.615061) {
            if (input[0] < 27.568163) {
                if (input[3] < 1.0) {
                    var56 = -0.005582351;
                } else {
                    var56 = 0.02818343;
                }
            } else {
                var56 = -0.06557001;
            }
        } else {
            if (input[5] < 67.0) {
                if (input[2] < 7.9978504) {
                    var56 = -0.019729022;
                } else {
                    var56 = 0.050221577;
                }
            } else {
                if (input[3] < 1.0) {
                    var56 = -0.054034248;
                } else {
                    var56 = -0.011179843;
                }
            }
        }
    } else {
        if (input[0] < 23.656693) {
            if (input[2] < 4.7130737) {
                if (input[0] < 3.0710936) {
                    var56 = 0.011648044;
                } else {
                    var56 = 0.08304879;
                }
            } else {
                if (input[2] < 6.2748275) {
                    var56 = -0.023980362;
                } else {
                    var56 = 0.036404394;
                }
            }
        } else {
            if (input[3] < 1.0) {
                var56 = -0.06908508;
            } else {
                var56 = 0.021540718;
            }
        }
    }
    var var57;
    if (input[7] < 9.305303) {
        if (input[8] < 0.3596054) {
            if (input[5] < 66.0) {
                var57 = 0.08055818;
            } else {
                if (input[7] < 7.6889324) {
                    var57 = -0.0012285113;
                } else {
                    var57 = 0.053750794;
                }
            }
        } else {
            if (input[8] < 4.191477) {
                if (input[7] < 9.116392) {
                    var57 = -0.014864224;
                } else {
                    var57 = 0.06718717;
                }
            } else {
                if (input[8] < 5.7842937) {
                    var57 = 0.033372782;
                } else {
                    var57 = 0.001508831;
                }
            }
        }
    } else {
        if (input[5] < 79.0) {
            if (input[2] < 3.3789463) {
                if (input[5] < 72.0) {
                    var57 = 0.024784999;
                } else {
                    var57 = -0.04070819;
                }
            } else {
                if (input[9] < 1.0) {
                    var57 = -0.09583265;
                } else {
                    var57 = -0.014415632;
                }
            }
        } else {
            if (input[5] < 86.0) {
                if (input[6] < 1.0) {
                    var57 = 0.06474047;
                } else {
                    var57 = -0.0027396886;
                }
            } else {
                if (input[8] < 5.812779) {
                    var57 = -0.047085274;
                } else {
                    var57 = 0.0012970521;
                }
            }
        }
    }
    var var58;
    if (input[7] < 8.029711) {
        if (input[5] < 67.0) {
            if (input[8] < 2.4903054) {
                if (input[8] < 0.37922752) {
                    var58 = 0.059771236;
                } else {
                    var58 = -0.037135225;
                }
            } else {
                if (input[5] < 61.0) {
                    var58 = -0.027064629;
                } else {
                    var58 = 0.061022718;
                }
            }
        } else {
            if (input[1] < 5.02181) {
                if (input[4] < 1.0) {
                    var58 = 0.0060888105;
                } else {
                    var58 = 0.058946747;
                }
            } else {
                if (input[1] < 5.341809) {
                    var58 = -0.06825075;
                } else {
                    var58 = -0.009772736;
                }
            }
        }
    } else {
        if (input[5] < 69.0) {
            if (input[2] < 2.7153344) {
                if (input[1] < 5.178873) {
                    var58 = 0.04284907;
                } else {
                    var58 = -0.019555021;
                }
            } else {
                if (input[1] < 2.4694407) {
                    var58 = 0.009276271;
                } else {
                    var58 = -0.094732635;
                }
            }
        } else {
            if (input[1] < 6.565321) {
                if (input[2] < 6.1185284) {
                    var58 = 0.035536207;
                } else {
                    var58 = -0.016788412;
                }
            } else {
                if (input[5] < 80.0) {
                    var58 = -0.0065154294;
                } else {
                    var58 = -0.04807517;
                }
            }
        }
    }
    var var59;
    if (input[3] < 1.0) {
        if (input[5] < 65.0) {
            if (input[8] < 2.0415893) {
                if (input[0] < 13.993797) {
                    var59 = -0.0014263369;
                } else {
                    var59 = -0.076445945;
                }
            } else {
                if (input[7] < 7.551696) {
                    var59 = 0.061714415;
                } else {
                    var59 = -0.019831883;
                }
            }
        } else {
            if (input[1] < 6.1972766) {
                if (input[0] < 25.406921) {
                    var59 = 0.0042674127;
                } else {
                    var59 = -0.07005949;
                }
            } else {
                if (input[8] < 7.338881) {
                    var59 = -0.046634246;
                } else {
                    var59 = 0.012727188;
                }
            }
        }
    } else {
        if (input[0] < 23.789999) {
            if (input[1] < 4.0941887) {
                var59 = 0.07546356;
            } else {
                if (input[1] < 4.2197766) {
                    var59 = -0.062673144;
                } else {
                    var59 = 0.025189472;
                }
            }
        } else {
            if (input[1] < 2.9520197) {
                if (input[5] < 81.0) {
                    var59 = -0.026025806;
                } else {
                    var59 = 0.05355846;
                }
            } else {
                if (input[1] < 8.872868) {
                    var59 = -0.06667601;
                } else {
                    var59 = -0.005826506;
                }
            }
        }
    }
    var var60;
    if (input[4] < 1.0) {
        if (input[2] < 1.7049888) {
            if (input[1] < 6.1972766) {
                if (input[8] < 5.71461) {
                    var60 = 0.06731614;
                } else {
                    var60 = -0.005439241;
                }
            } else {
                if (input[7] < 8.549868) {
                    var60 = -0.03911712;
                } else {
                    var60 = 0.018010419;
                }
            }
        } else {
            if (input[7] < 5.6894445) {
                if (input[7] < 5.1468863) {
                    var60 = -0.0089216465;
                } else {
                    var60 = -0.06265887;
                }
            } else {
                if (input[7] < 6.042252) {
                    var60 = 0.05746346;
                } else {
                    var60 = -0.008454528;
                }
            }
        }
    } else {
        if (input[0] < 23.656693) {
            if (input[1] < 5.0395193) {
                if (input[5] < 66.0) {
                    var60 = 0.004470795;
                } else {
                    var60 = 0.069195025;
                }
            } else {
                if (input[2] < 4.460944) {
                    var60 = 0.04933407;
                } else {
                    var60 = -0.00046268644;
                }
            }
        } else {
            if (input[5] < 83.0) {
                var60 = -0.06697558;
            } else {
                if (input[2] < 4.776381) {
                    var60 = 0.023811761;
                } else {
                    var60 = -0.016249944;
                }
            }
        }
    }
    var var61;
    if (input[7] < 9.305303) {
        if (input[5] < 89.0) {
            if (input[0] < 4.8978624) {
                if (input[0] < 2.128907) {
                    var61 = 0.008465183;
                } else {
                    var61 = 0.056336403;
                }
            } else {
                if (input[1] < 5.5355473) {
                    var61 = 0.01774916;
                } else {
                    var61 = -0.007895593;
                }
            }
        } else {
            if (input[7] < 6.420329) {
                if (input[7] < 4.652419) {
                    var61 = -0.008707522;
                } else {
                    var61 = -0.076019555;
                }
            } else {
                if (input[0] < 20.883474) {
                    var61 = 0.0342529;
                } else {
                    var61 = -0.037858177;
                }
            }
        }
    } else {
        if (input[2] < 3.3789463) {
            if (input[7] < 9.804054) {
                if (input[0] < 6.2567987) {
                    var61 = -0.026488192;
                } else {
                    var61 = 0.058743138;
                }
            } else {
                var61 = -0.036985517;
            }
        } else {
            if (input[5] < 79.0) {
                if (input[1] < 2.135625) {
                    var61 = 0.0014311133;
                } else {
                    var61 = -0.089665614;
                }
            } else {
                if (input[5] < 86.0) {
                    var61 = 0.033490818;
                } else {
                    var61 = -0.027259089;
                }
            }
        }
    }
    var var62;
    if (input[4] < 1.0) {
        if (input[7] < 9.352337) {
            if (input[7] < 9.116392) {
                if (input[8] < 4.1407127) {
                    var62 = -0.01829806;
                } else {
                    var62 = 0.0060140467;
                }
            } else {
                if (input[5] < 71.0) {
                    var62 = 0.08099065;
                } else {
                    var62 = 0.002334603;
                }
            }
        } else {
            if (input[7] < 9.624311) {
                if (input[2] < 2.5971084) {
                    var62 = -0.0019024427;
                } else {
                    var62 = -0.09408951;
                }
            } else {
                if (input[3] < 1.0) {
                    var62 = -0.028785342;
                } else {
                    var62 = 0.041720975;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[2] < 4.128421) {
                if (input[5] < 85.0) {
                    var62 = 0.05430597;
                } else {
                    var62 = -0.011408585;
                }
            } else {
                if (input[7] < 8.488847) {
                    var62 = -0.01699855;
                } else {
                    var62 = 0.037154183;
                }
            }
        } else {
            if (input[5] < 74.0) {
                var62 = 0.0056170053;
            } else {
                var62 = 0.08475493;
            }
        }
    }
    var var63;
    if (input[0] < 24.023436) {
        if (input[1] < 2.1040506) {
            if (input[0] < 2.02475) {
                var63 = -0.03922844;
            } else {
                if (input[1] < 1.0761118) {
                    var63 = 0.016564189;
                } else {
                    var63 = 0.051159527;
                }
            }
        } else {
            if (input[8] < 0.3596054) {
                if (input[5] < 80.0) {
                    var63 = 0.065055095;
                } else {
                    var63 = 0.0092581725;
                }
            } else {
                if (input[8] < 1.7470002) {
                    var63 = -0.061819375;
                } else {
                    var63 = -0.0021337175;
                }
            }
        }
    } else {
        if (input[0] < 29.269283) {
            if (input[7] < 9.116392) {
                if (input[8] < 6.9652643) {
                    var63 = -0.06903153;
                } else {
                    var63 = -0.016492363;
                }
            } else {
                if (input[0] < 26.32991) {
                    var63 = -0.046027277;
                } else {
                    var63 = 0.058043435;
                }
            }
        } else {
            if (input[8] < 2.9205813) {
                var63 = 0.05709059;
            } else {
                var63 = -0.015978163;
            }
        }
    }
    var var64;
    if (input[4] < 1.0) {
        if (input[1] < 7.7696514) {
            if (input[1] < 7.5469813) {
                if (input[2] < 1.7049888) {
                    var64 = 0.016284406;
                } else {
                    var64 = -0.013549034;
                }
            } else {
                var64 = 0.10450566;
            }
        } else {
            if (input[6] < 1.0) {
                if (input[5] < 79.0) {
                    var64 = -0.048853606;
                } else {
                    var64 = 0.0553106;
                }
            } else {
                if (input[1] < 9.365947) {
                    var64 = -0.06623904;
                } else {
                    var64 = -0.01615895;
                }
            }
        }
    } else {
        if (input[1] < 5.02181) {
            if (input[5] < 63.0) {
                var64 = 0.0015349976;
            } else {
                var64 = 0.05978554;
            }
        } else {
            if (input[2] < 5.15719) {
                if (input[8] < 8.107131) {
                    var64 = 0.05630432;
                } else {
                    var64 = -0.009838177;
                }
            } else {
                if (input[3] < 1.0) {
                    var64 = -0.052377794;
                } else {
                    var64 = 0.05184677;
                }
            }
        }
    }
    var var65;
    if (input[6] < 1.0) {
        if (input[0] < 9.806597) {
            if (input[5] < 67.0) {
                var65 = 0.07626542;
            } else {
                if (input[4] < 1.0) {
                    var65 = 0.0027880727;
                } else {
                    var65 = 0.06996775;
                }
            }
        } else {
            if (input[5] < 74.0) {
                if (input[5] < 66.0) {
                    var65 = 0.013883531;
                } else {
                    var65 = -0.055854075;
                }
            } else {
                if (input[0] < 25.192438) {
                    var65 = 0.033291996;
                } else {
                    var65 = -0.01977685;
                }
            }
        }
    } else {
        if (input[0] < 28.029884) {
            if (input[3] < 1.0) {
                if (input[8] < 0.2145742) {
                    var65 = 0.058183476;
                } else {
                    var65 = -0.012474328;
                }
            } else {
                if (input[8] < 3.8577268) {
                    var65 = -0.012412435;
                } else {
                    var65 = 0.03417487;
                }
            }
        } else {
            if (input[0] < 29.42136) {
                var65 = -0.064985655;
            } else {
                var65 = -0.013429142;
            }
        }
    }
    var var66;
    if (input[7] < 9.305303) {
        if (input[7] < 5.5853715) {
            if (input[7] < 4.778164) {
                if (input[0] < 27.568163) {
                    var66 = 0.022912802;
                } else {
                    var66 = -0.05173374;
                }
            } else {
                if (input[2] < 4.517712) {
                    var66 = -0.007805435;
                } else {
                    var66 = -0.058674164;
                }
            }
        } else {
            if (input[8] < 9.660247) {
                if (input[7] < 6.042252) {
                    var66 = 0.048547037;
                } else {
                    var66 = 0.012046107;
                }
            } else {
                if (input[8] < 9.803097) {
                    var66 = -0.07287944;
                } else {
                    var66 = -0.007527618;
                }
            }
        }
    } else {
        if (input[2] < 2.5632932) {
            if (input[9] < 1.0) {
                if (input[7] < 9.765965) {
                    var66 = 0.036086004;
                } else {
                    var66 = -0.0051105255;
                }
            } else {
                var66 = -0.024503462;
            }
        } else {
            if (input[8] < 3.2769508) {
                if (input[2] < 5.654018) {
                    var66 = 0.032629114;
                } else {
                    var66 = -0.027613813;
                }
            } else {
                if (input[2] < 8.967548) {
                    var66 = -0.071749344;
                } else {
                    var66 = 0.0023460293;
                }
            }
        }
    }
    var var67;
    if (input[7] < 4.778164) {
        if (input[0] < 27.568163) {
            if (input[0] < 25.367712) {
                if (input[0] < 2.9147844) {
                    var67 = 0.06335652;
                } else {
                    var67 = 0.007424487;
                }
            } else {
                var67 = 0.096642844;
            }
        } else {
            var67 = -0.05002012;
        }
    } else {
        if (input[1] < 0.35718608) {
            if (input[7] < 8.44061) {
                if (input[7] < 6.7292438) {
                    var67 = 0.010904387;
                } else {
                    var67 = 0.07425632;
                }
            } else {
                var67 = -0.0053157792;
            }
        } else {
            if (input[7] < 5.5853715) {
                if (input[1] < 4.2501073) {
                    var67 = 0.00053447764;
                } else {
                    var67 = -0.054802578;
                }
            } else {
                if (input[7] < 6.042252) {
                    var67 = 0.028069202;
                } else {
                    var67 = -0.009951647;
                }
            }
        }
    }
    var var68;
    if (input[3] < 1.0) {
        if (input[8] < 0.37922752) {
            if (input[0] < 23.522058) {
                if (input[7] < 7.749787) {
                    var68 = 0.06017444;
                } else {
                    var68 = 0.0063073016;
                }
            } else {
                var68 = -0.018709697;
            }
        } else {
            if (input[2] < 4.4781265) {
                if (input[7] < 7.4204345) {
                    var68 = -0.017370803;
                } else {
                    var68 = 0.020015538;
                }
            } else {
                if (input[5] < 65.0) {
                    var68 = 0.006496239;
                } else {
                    var68 = -0.033119995;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[0] < 23.789999) {
                if (input[5] < 66.0) {
                    var68 = -0.018456368;
                } else {
                    var68 = 0.027729034;
                }
            } else {
                if (input[5] < 68.0) {
                    var68 = -0.004149358;
                } else {
                    var68 = -0.06405016;
                }
            }
        } else {
            if (input[5] < 74.0) {
                var68 = 0.0041048364;
            } else {
                var68 = 0.073935084;
            }
        }
    }
    var var69;
    if (input[2] < 0.31446156) {
        if (input[5] < 71.0) {
            if (input[7] < 7.9719796) {
                var69 = 0.10611964;
            } else {
                var69 = 0.017494062;
            }
        } else {
            if (input[8] < 4.050716) {
                var69 = -0.019922443;
            } else {
                var69 = 0.024212228;
            }
        }
    } else {
        if (input[7] < 9.352337) {
            if (input[8] < 9.723538) {
                if (input[7] < 5.6894445) {
                    var69 = -0.009813407;
                } else {
                    var69 = 0.01280051;
                }
            } else {
                if (input[5] < 81.0) {
                    var69 = -0.070624776;
                } else {
                    var69 = -0.002636951;
                }
            }
        } else {
            if (input[5] < 77.0) {
                if (input[0] < 7.7442117) {
                    var69 = -0.08393016;
                } else {
                    var69 = -0.015892372;
                }
            } else {
                if (input[7] < 9.782373) {
                    var69 = 0.02594878;
                } else {
                    var69 = -0.02940263;
                }
            }
        }
    }
    var var70;
    if (input[4] < 1.0) {
        if (input[7] < 8.665081) {
            if (input[8] < 4.191477) {
                if (input[6] < 3.0) {
                    var70 = -0.022209436;
                } else {
                    var70 = 0.046580862;
                }
            } else {
                if (input[2] < 8.827239) {
                    var70 = 0.017598575;
                } else {
                    var70 = -0.053058952;
                }
            }
        } else {
            if (input[1] < 2.7244422) {
                if (input[2] < 4.6499643) {
                    var70 = 0.056190982;
                } else {
                    var70 = -0.032323852;
                }
            } else {
                if (input[2] < 8.866404) {
                    var70 = -0.04714621;
                } else {
                    var70 = 0.036242116;
                }
            }
        }
    } else {
        if (input[0] < 23.656693) {
            if (input[7] < 6.85658) {
                if (input[7] < 5.2429953) {
                    var70 = 0.04285674;
                } else {
                    var70 = -0.024899976;
                }
            } else {
                if (input[8] < 5.275822) {
                    var70 = 0.0705328;
                } else {
                    var70 = 0.015333807;
                }
            }
        } else {
            if (input[3] < 1.0) {
                var70 = -0.06792611;
            } else {
                var70 = 0.030436577;
            }
        }
    }
    var var71;
    if (input[4] < 1.0) {
        if (input[2] < 1.6570553) {
            if (input[1] < 6.1972766) {
                if (input[5] < 80.0) {
                    var71 = 0.05458846;
                } else {
                    var71 = 0.00006242893;
                }
            } else {
                if (input[1] < 8.546096) {
                    var71 = -0.047386464;
                } else {
                    var71 = 0.02024306;
                }
            }
        } else {
            if (input[2] < 1.9754429) {
                if (input[3] < 1.0) {
                    var71 = -0.06682191;
                } else {
                    var71 = 0.0023197867;
                }
            } else {
                if (input[1] < 8.56231) {
                    var71 = 0.00043545844;
                } else {
                    var71 = -0.03469075;
                }
            }
        }
    } else {
        if (input[2] < 4.460944) {
            if (input[7] < 8.875351) {
                var71 = 0.065550774;
            } else {
                var71 = -0.007785761;
            }
        } else {
            if (input[2] < 8.350759) {
                if (input[7] < 4.857394) {
                    var71 = 0.037308175;
                } else {
                    var71 = -0.027070485;
                }
            } else {
                if (input[2] < 9.570045) {
                    var71 = 0.07115783;
                } else {
                    var71 = -0.031207973;
                }
            }
        }
    }
    var var72;
    if (input[4] < 1.0) {
        if (input[1] < 8.612849) {
            if (input[6] < 1.0) {
                if (input[1] < 5.725601) {
                    var72 = 0.039137278;
                } else {
                    var72 = -0.016370486;
                }
            } else {
                if (input[1] < 6.6012616) {
                    var72 = -0.014814736;
                } else {
                    var72 = 0.021218112;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[1] < 9.821632) {
                    var72 = -0.06984163;
                } else {
                    var72 = -0.0029469128;
                }
            } else {
                if (input[5] < 68.0) {
                    var72 = 0.025476646;
                } else {
                    var72 = -0.027669983;
                }
            }
        }
    } else {
        if (input[1] < 5.0395193) {
            if (input[1] < 0.48806012) {
                var72 = -0.029737212;
            } else {
                if (input[5] < 63.0) {
                    var72 = 0.010302669;
                } else {
                    var72 = 0.056602143;
                }
            }
        } else {
            if (input[1] < 8.668179) {
                if (input[2] < 5.15719) {
                    var72 = 0.02763411;
                } else {
                    var72 = -0.0441493;
                }
            } else {
                if (input[1] < 9.4469385) {
                    var72 = 0.084891975;
                } else {
                    var72 = -0.028451301;
                }
            }
        }
    }
    var var73;
    if (input[0] < 24.023436) {
        if (input[1] < 5.02181) {
            if (input[2] < 1.8056294) {
                if (input[5] < 89.0) {
                    var73 = 0.076447286;
                } else {
                    var73 = 0.0048364694;
                }
            } else {
                if (input[4] < 1.0) {
                    var73 = -0.0014479863;
                } else {
                    var73 = 0.05873159;
                }
            }
        } else {
            if (input[5] < 80.0) {
                if (input[2] < 8.017734) {
                    var73 = -0.0017639167;
                } else {
                    var73 = 0.042999048;
                }
            } else {
                if (input[1] < 8.310636) {
                    var73 = -0.05377032;
                } else {
                    var73 = 0.00073266885;
                }
            }
        }
    } else {
        if (input[2] < 6.1185284) {
            if (input[7] < 8.5629635) {
                if (input[1] < 2.9520197) {
                    var73 = -0.022287296;
                } else {
                    var73 = -0.07266559;
                }
            } else {
                if (input[2] < 2.0365126) {
                    var73 = 0.045811243;
                } else {
                    var73 = -0.050129194;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[1] < 3.1079626) {
                    var73 = -0.009111485;
                } else {
                    var73 = 0.092813775;
                }
            } else {
                var73 = -0.038153138;
            }
        }
    }
    var var74;
    if (input[4] < 1.0) {
        if (input[1] < 5.5355473) {
            if (input[8] < 7.052473) {
                if (input[2] < 4.615061) {
                    var74 = 0.034815572;
                } else {
                    var74 = -0.00828828;
                }
            } else {
                if (input[3] < 1.0) {
                    var74 = -0.03693072;
                } else {
                    var74 = 0.03407108;
                }
            }
        } else {
            if (input[8] < 7.372272) {
                if (input[1] < 9.661794) {
                    var74 = -0.041998968;
                } else {
                    var74 = 0.038187806;
                }
            } else {
                if (input[1] < 7.2782607) {
                    var74 = -0.044422884;
                } else {
                    var74 = 0.040422294;
                }
            }
        }
    } else {
        if (input[7] < 4.498255) {
            if (input[5] < 69.0) {
                var74 = 0.07355587;
            } else {
                var74 = 0.019734282;
            }
        } else {
            if (input[8] < 1.1497642) {
                if (input[2] < 5.0856853) {
                    var74 = 0.005943414;
                } else {
                    var74 = -0.051101558;
                }
            } else {
                if (input[1] < 8.668179) {
                    var74 = 0.008636127;
                } else {
                    var74 = 0.05644174;
                }
            }
        }
    }
    var var75;
    if (input[2] < 0.31446156) {
        if (input[5] < 72.0) {
            if (input[7] < 7.1565924) {
                var75 = 0.10471038;
            } else {
                var75 = 0.019916063;
            }
        } else {
            if (input[1] < 4.3809056) {
                var75 = 0.016315727;
            } else {
                var75 = -0.018198472;
            }
        }
    } else {
        if (input[7] < 9.352337) {
            if (input[0] < 6.4882674) {
                if (input[2] < 1.5809308) {
                    var75 = -0.04657262;
                } else {
                    var75 = 0.029416872;
                }
            } else {
                if (input[1] < 5.2220235) {
                    var75 = 0.00804627;
                } else {
                    var75 = -0.016579531;
                }
            }
        } else {
            if (input[0] < 11.478553) {
                if (input[1] < 1.9658134) {
                    var75 = 0.015543653;
                } else {
                    var75 = -0.068365976;
                }
            } else {
                if (input[0] < 18.375643) {
                    var75 = 0.033590734;
                } else {
                    var75 = -0.012915352;
                }
            }
        }
    }
    var var76;
    if (input[7] < 4.8317156) {
        if (input[7] < 4.137893) {
            if (input[0] < 10.362395) {
                var76 = -0.006796756;
            } else {
                var76 = -0.03427088;
            }
        } else {
            if (input[0] < 2.9147844) {
                var76 = 0.09840326;
            } else {
                if (input[8] < 4.191477) {
                    var76 = -0.013826046;
                } else {
                    var76 = 0.0503233;
                }
            }
        }
    } else {
        if (input[0] < 22.818237) {
            if (input[7] < 5.6894445) {
                if (input[8] < 2.8033512) {
                    var76 = 0.012699077;
                } else {
                    var76 = -0.043971393;
                }
            } else {
                if (input[4] < 1.0) {
                    var76 = 0.0004155879;
                } else {
                    var76 = 0.03741323;
                }
            }
        } else {
            if (input[2] < 2.0365126) {
                if (input[5] < 79.0) {
                    var76 = 0.03862726;
                } else {
                    var76 = -0.043526452;
                }
            } else {
                if (input[0] < 28.656517) {
                    var76 = -0.0566926;
                } else {
                    var76 = 0.022211019;
                }
            }
        }
    }
    var var77;
    if (input[0] < 27.763306) {
        if (input[3] < 1.0) {
            if (input[2] < 0.31446156) {
                if (input[7] < 5.9759564) {
                    var77 = 0.076124094;
                } else {
                    var77 = -0.008738566;
                }
            } else {
                if (input[4] < 1.0) {
                    var77 = -0.011823778;
                } else {
                    var77 = 0.011153823;
                }
            }
        } else {
            if (input[7] < 5.1770296) {
                if (input[7] < 4.421061) {
                    var77 = 0.0098543065;
                } else {
                    var77 = 0.069272615;
                }
            } else {
                if (input[0] < 23.789999) {
                    var77 = 0.014502395;
                } else {
                    var77 = -0.034783114;
                }
            }
        }
    } else {
        if (input[2] < 6.309786) {
            var77 = -0.0666145;
        } else {
            if (input[2] < 7.4636326) {
                var77 = 0.074052796;
            } else {
                var77 = -0.04306504;
            }
        }
    }
    var var78;
    if (input[7] < 9.352337) {
        if (input[3] < 1.0) {
            if (input[7] < 9.116392) {
                if (input[8] < 0.3596054) {
                    var78 = 0.038382836;
                } else {
                    var78 = -0.0075396397;
                }
            } else {
                if (input[8] < 2.8033512) {
                    var78 = 0.07560967;
                } else {
                    var78 = 0.012422647;
                }
            }
        } else {
            if (input[0] < 23.202215) {
                if (input[8] < 3.8577268) {
                    var78 = 0.005259727;
                } else {
                    var78 = 0.050041914;
                }
            } else {
                if (input[8] < 1.1041716) {
                    var78 = 0.021303678;
                } else {
                    var78 = -0.051831815;
                }
            }
        }
    } else {
        if (input[7] < 9.485172) {
            if (input[2] < 6.7358994) {
                var78 = -0.105289705;
            } else {
                var78 = -0.02039862;
            }
        } else {
            if (input[6] < 1.0) {
                if (input[8] < 6.4207745) {
                    var78 = 0.052950103;
                } else {
                    var78 = 0.00469426;
                }
            } else {
                if (input[2] < 2.5632932) {
                    var78 = 0.01602341;
                } else {
                    var78 = -0.04190036;
                }
            }
        }
    }
    var var79;
    if (input[3] < 1.0) {
        if (input[1] < 9.874924) {
            if (input[1] < 7.7696514) {
                if (input[1] < 7.3160586) {
                    var79 = -0.0019038775;
                } else {
                    var79 = 0.04893742;
                }
            } else {
                if (input[6] < 3.0) {
                    var79 = -0.04406763;
                } else {
                    var79 = 0.04940957;
                }
            }
        } else {
            var79 = 0.0637403;
        }
    } else {
        if (input[0] < 23.789999) {
            if (input[0] < 11.673872) {
                if (input[5] < 76.0) {
                    var79 = -0.020683931;
                } else {
                    var79 = 0.027651863;
                }
            } else {
                if (input[2] < 6.3703117) {
                    var79 = 0.07251638;
                } else {
                    var79 = 0.011263325;
                }
            }
        } else {
            if (input[5] < 85.0) {
                if (input[5] < 68.0) {
                    var79 = -0.001334952;
                } else {
                    var79 = -0.059589844;
                }
            } else {
                var79 = 0.026870817;
            }
        }
    }
    var var80;
    if (input[2] < 4.128421) {
        if (input[1] < 6.378229) {
            if (input[5] < 66.0) {
                if (input[2] < 2.9597259) {
                    var80 = 0.00902361;
                } else {
                    var80 = -0.052739166;
                }
            } else {
                if (input[6] < 2.0) {
                    var80 = 0.010908712;
                } else {
                    var80 = 0.060913194;
                }
            }
        } else {
            if (input[2] < 3.157427) {
                if (input[2] < 0.27784798) {
                    var80 = 0.028208429;
                } else {
                    var80 = -0.037173115;
                }
            } else {
                if (input[2] < 3.3789463) {
                    var80 = 0.0993473;
                } else {
                    var80 = 0.004551804;
                }
            }
        }
    } else {
        if (input[5] < 88.0) {
            if (input[7] < 9.305303) {
                if (input[7] < 5.5675163) {
                    var80 = -0.021308305;
                } else {
                    var80 = 0.007857108;
                }
            } else {
                if (input[6] < 1.0) {
                    var80 = 0.034938514;
                } else {
                    var80 = -0.05399932;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[1] < 3.9701655) {
                    var80 = -0.022632428;
                } else {
                    var80 = -0.07611927;
                }
            } else {
                if (input[7] < 6.5202427) {
                    var80 = -0.029226432;
                } else {
                    var80 = 0.027276;
                }
            }
        }
    }
    var var81;
    if (input[2] < 0.5244288) {
        if (input[1] < 6.1972766) {
            if (input[8] < 4.050716) {
                if (input[8] < 2.0415893) {
                    var81 = -0.0004255519;
                } else {
                    var81 = 0.011225582;
                }
            } else {
                if (input[5] < 79.0) {
                    var81 = 0.09193063;
                } else {
                    var81 = 0.011550356;
                }
            }
        } else {
            if (input[1] < 8.546096) {
                var81 = -0.025878437;
            } else {
                var81 = 0.025571475;
            }
        }
    } else {
        if (input[2] < 7.9978504) {
            if (input[5] < 66.0) {
                if (input[7] < 4.9452143) {
                    var81 = 0.028397016;
                } else {
                    var81 = -0.042621303;
                }
            } else {
                if (input[7] < 7.673755) {
                    var81 = -0.01012685;
                } else {
                    var81 = 0.017963268;
                }
            }
        } else {
            if (input[5] < 66.0) {
                if (input[9] < 1.0) {
                    var81 = 0.12792015;
                } else {
                    var81 = -0.02148792;
                }
            } else {
                if (input[5] < 71.0) {
                    var81 = -0.036565825;
                } else {
                    var81 = 0.006130624;
                }
            }
        }
    }
    var var82;
    if (input[4] < 1.0) {
        if (input[1] < 8.612849) {
            if (input[2] < 8.910499) {
                if (input[2] < 8.017734) {
                    var82 = -0.002485374;
                } else {
                    var82 = 0.035862982;
                }
            } else {
                if (input[8] < 8.316492) {
                    var82 = -0.040813208;
                } else {
                    var82 = 0.0047391085;
                }
            }
        } else {
            if (input[0] < 26.436045) {
                if (input[2] < 0.8529604) {
                    var82 = 0.0013788184;
                } else {
                    var82 = -0.051249787;
                }
            } else {
                var82 = 0.061902035;
            }
        }
    } else {
        if (input[0] < 23.656693) {
            if (input[2] < 9.570045) {
                if (input[0] < 20.796738) {
                    var82 = 0.02791769;
                } else {
                    var82 = 0.068469934;
                }
            } else {
                var82 = -0.03098412;
            }
        } else {
            if (input[3] < 1.0) {
                var82 = -0.06560867;
            } else {
                var82 = 0.027136518;
            }
        }
    }
    var var83;
    if (input[2] < 4.6853714) {
        if (input[0] < 21.3413) {
            if (input[5] < 70.0) {
                if (input[0] < 12.956055) {
                    var83 = -0.023017244;
                } else {
                    var83 = 0.029078802;
                }
            } else {
                if (input[2] < 3.157427) {
                    var83 = 0.013532822;
                } else {
                    var83 = 0.059229594;
                }
            }
        } else {
            if (input[2] < 3.0574474) {
                if (input[5] < 72.0) {
                    var83 = 0.038754158;
                } else {
                    var83 = -0.018550642;
                }
            } else {
                if (input[5] < 79.0) {
                    var83 = -0.0756273;
                } else {
                    var83 = -0.010644806;
                }
            }
        }
    } else {
        if (input[0] < 22.101469) {
            if (input[4] < 1.0) {
                if (input[5] < 64.0) {
                    var83 = 0.020754153;
                } else {
                    var83 = -0.036452446;
                }
            } else {
                if (input[8] < 4.8108664) {
                    var83 = -0.010438297;
                } else {
                    var83 = 0.035993498;
                }
            }
        } else {
            if (input[4] < 1.0) {
                if (input[5] < 84.0) {
                    var83 = 0.011895619;
                } else {
                    var83 = 0.123317055;
                }
            } else {
                if (input[8] < 7.9046817) {
                    var83 = -0.054743223;
                } else {
                    var83 = 0.0016812774;
                }
            }
        }
    }
    var var84;
    if (input[0] < 24.023436) {
        if (input[1] < 5.02181) {
            if (input[4] < 1.0) {
                if (input[0] < 14.234836) {
                    var84 = -0.00322066;
                } else {
                    var84 = 0.036196407;
                }
            } else {
                if (input[8] < 1.458035) {
                    var84 = 0.008693098;
                } else {
                    var84 = 0.07567709;
                }
            }
        } else {
            if (input[0] < 8.533312) {
                if (input[8] < 4.490351) {
                    var84 = -0.024957607;
                } else {
                    var84 = 0.043030765;
                }
            } else {
                if (input[0] < 22.71516) {
                    var84 = -0.02555674;
                } else {
                    var84 = 0.030359477;
                }
            }
        }
    } else {
        if (input[1] < 4.7992725) {
            if (input[5] < 62.0) {
                var84 = 0.017287513;
            } else {
                if (input[1] < 0.31124806) {
                    var84 = -0.006724109;
                } else {
                    var84 = -0.06655085;
                }
            }
        } else {
            if (input[0] < 26.503284) {
                if (input[8] < 6.7467556) {
                    var84 = -0.05648584;
                } else {
                    var84 = -0.002419261;
                }
            } else {
                if (input[8] < 2.9205813) {
                    var84 = 0.0933424;
                } else {
                    var84 = 0.0063793603;
                }
            }
        }
    }
    var var85;
    if (input[3] < 1.0) {
        if (input[2] < 9.289823) {
            if (input[6] < 2.0) {
                if (input[0] < 9.926823) {
                    var85 = 0.025298748;
                } else {
                    var85 = -0.0032986412;
                }
            } else {
                if (input[0] < 2.02475) {
                    var85 = -0.070610635;
                } else {
                    var85 = -0.009510739;
                }
            }
        } else {
            if (input[0] < 21.219921) {
                if (input[4] < 1.0) {
                    var85 = -0.06497802;
                } else {
                    var85 = -0.001325814;
                }
            } else {
                var85 = -0.0036560968;
            }
        }
    } else {
        if (input[0] < 23.789999) {
            if (input[8] < 1.7470002) {
                if (input[8] < 1.0553501) {
                    var85 = 0.005787322;
                } else {
                    var85 = -0.053506777;
                }
            } else {
                if (input[2] < 2.2499878) {
                    var85 = 0.07317645;
                } else {
                    var85 = 0.02030204;
                }
            }
        } else {
            if (input[6] < 2.0) {
                var85 = -0.04930384;
            } else {
                var85 = 0.019536996;
            }
        }
    }
    var var86;
    if (input[6] < 1.0) {
        if (input[7] < 7.551696) {
            if (input[2] < 6.4762816) {
                if (input[7] < 5.5675163) {
                    var86 = 0.014816366;
                } else {
                    var86 = 0.08069376;
                }
            } else {
                if (input[3] < 1.0) {
                    var86 = -0.03535382;
                } else {
                    var86 = 0.0411066;
                }
            }
        } else {
            if (input[5] < 74.0) {
                if (input[5] < 67.0) {
                    var86 = 0.00490932;
                } else {
                    var86 = -0.05568559;
                }
            } else {
                if (input[2] < 7.7578635) {
                    var86 = 0.03685927;
                } else {
                    var86 = -0.019831717;
                }
            }
        }
    } else {
        if (input[5] < 66.0) {
            if (input[6] < 2.0) {
                if (input[1] < 7.5880866) {
                    var86 = 0.026105484;
                } else {
                    var86 = -0.07136867;
                }
            } else {
                if (input[7] < 6.543545) {
                    var86 = -0.0072188876;
                } else {
                    var86 = -0.07934317;
                }
            }
        } else {
            if (input[5] < 74.0) {
                if (input[2] < 3.7536218) {
                    var86 = 0.046247344;
                } else {
                    var86 = 0.0030250947;
                }
            } else {
                if (input[1] < 5.02181) {
                    var86 = 0.007527231;
                } else {
                    var86 = -0.032970466;
                }
            }
        }
    }
    var var87;
    if (input[1] < 5.5355473) {
        if (input[0] < 27.405485) {
            if (input[8] < 7.198931) {
                if (input[8] < 0.91967636) {
                    var87 = -0.013391506;
                } else {
                    var87 = 0.030213527;
                }
            } else {
                if (input[1] < 0.43156374) {
                    var87 = -0.08231137;
                } else {
                    var87 = 0.0024386884;
                }
            }
        } else {
            if (input[1] < 4.5859885) {
                var87 = -0.06315495;
            } else {
                var87 = -0.0141879665;
            }
        }
    } else {
        if (input[0] < 3.1470141) {
            if (input[9] < 1.0) {
                if (input[1] < 7.514933) {
                    var87 = 0.007653162;
                } else {
                    var87 = 0.080173634;
                }
            } else {
                var87 = -0.049857657;
            }
        } else {
            if (input[1] < 9.874924) {
                if (input[4] < 1.0) {
                    var87 = -0.033683598;
                } else {
                    var87 = -0.006114769;
                }
            } else {
                var87 = 0.047797326;
            }
        }
    }
    var var88;
    if (input[3] < 1.0) {
        if (input[8] < 8.572866) {
            if (input[0] < 22.521866) {
                if (input[8] < 8.194584) {
                    var88 = -0.011583307;
                } else {
                    var88 = 0.055980075;
                }
            } else {
                if (input[2] < 6.1185284) {
                    var88 = 0.0013932275;
                } else {
                    var88 = 0.06308209;
                }
            }
        } else {
            if (input[8] < 8.6811075) {
                var88 = -0.086432464;
            } else {
                if (input[8] < 9.660247) {
                    var88 = -0.00085290975;
                } else {
                    var88 = -0.051504202;
                }
            }
        }
    } else {
        if (input[0] < 23.789999) {
            if (input[2] < 1.6570553) {
                var88 = 0.069145225;
            } else {
                if (input[7] < 5.1770296) {
                    var88 = 0.052119732;
                } else {
                    var88 = 0.007929209;
                }
            }
        } else {
            if (input[7] < 6.396638) {
                if (input[8] < 4.3524017) {
                    var88 = 0.055469844;
                } else {
                    var88 = -0.019267008;
                }
            } else {
                var88 = -0.051118635;
            }
        }
    }
    var var89;
    if (input[3] < 1.0) {
        if (input[2] < 0.5244288) {
            if (input[7] < 5.344279) {
                var89 = 0.08519296;
            } else {
                if (input[1] < 4.9006696) {
                    var89 = 0.038529105;
                } else {
                    var89 = -0.027668688;
                }
            }
        } else {
            if (input[2] < 8.017734) {
                if (input[2] < 6.3703117) {
                    var89 = -0.009380843;
                } else {
                    var89 = -0.040442288;
                }
            } else {
                if (input[5] < 65.0) {
                    var89 = 0.08616737;
                } else {
                    var89 = -0.015321282;
                }
            }
        }
    } else {
        if (input[2] < 4.460944) {
            if (input[1] < 9.389769) {
                if (input[1] < 4.5859885) {
                    var89 = 0.005562229;
                } else {
                    var89 = 0.06482253;
                }
            } else {
                var89 = -0.008038852;
            }
        } else {
            if (input[1] < 5.02181) {
                if (input[7] < 9.225078) {
                    var89 = 0.05778756;
                } else {
                    var89 = -0.021761939;
                }
            } else {
                if (input[4] < 1.0) {
                    var89 = -0.037966926;
                } else {
                    var89 = 0.038124263;
                }
            }
        }
    }
    var var90;
    if (input[2] < 4.460944) {
        if (input[0] < 28.029884) {
            if (input[7] < 7.8193073) {
                if (input[6] < 1.0) {
                    var90 = 0.033628576;
                } else {
                    var90 = -0.009754461;
                }
            } else {
                if (input[7] < 9.1620865) {
                    var90 = 0.045934767;
                } else {
                    var90 = -0.00045177832;
                }
            }
        } else {
            var90 = -0.042496152;
        }
    } else {
        if (input[2] < 7.8471107) {
            if (input[5] < 70.0) {
                if (input[7] < 7.551696) {
                    var90 = -0.0053112176;
                } else {
                    var90 = -0.08400152;
                }
            } else {
                if (input[7] < 6.6184254) {
                    var90 = -0.03501055;
                } else {
                    var90 = 0.012805705;
                }
            }
        } else {
            if (input[2] < 8.615251) {
                if (input[7] < 7.313809) {
                    var90 = 0.08067503;
                } else {
                    var90 = -0.04568734;
                }
            } else {
                if (input[3] < 1.0) {
                    var90 = -0.020033784;
                } else {
                    var90 = 0.022245442;
                }
            }
        }
    }
    var var91;
    if (input[2] < 5.0417285) {
        if (input[0] < 28.029884) {
            if (input[5] < 66.0) {
                if (input[6] < 2.0) {
                    var91 = 0.011646732;
                } else {
                    var91 = -0.03984464;
                }
            } else {
                if (input[0] < 9.806597) {
                    var91 = 0.03171339;
                } else {
                    var91 = 0.0035001184;
                }
            }
        } else {
            var91 = -0.04111977;
        }
    } else {
        if (input[2] < 7.9978504) {
            if (input[6] < 1.0) {
                if (input[0] < 22.101469) {
                    var91 = -0.02901061;
                } else {
                    var91 = 0.08489103;
                }
            } else {
                if (input[3] < 1.0) {
                    var91 = -0.045463413;
                } else {
                    var91 = 0.0025941432;
                }
            }
        } else {
            if (input[2] < 8.480841) {
                if (input[7] < 7.313809) {
                    var91 = 0.10912005;
                } else {
                    var91 = -0.038276665;
                }
            } else {
                if (input[5] < 64.0) {
                    var91 = 0.025078386;
                } else {
                    var91 = -0.022688791;
                }
            }
        }
    }
    var var92;
    if (input[8] < 4.8676405) {
        if (input[6] < 3.0) {
            if (input[2] < 0.6560608) {
                if (input[2] < 0.39947492) {
                    var92 = 0.0000032665146;
                } else {
                    var92 = 0.045752984;
                }
            } else {
                if (input[5] < 83.0) {
                    var92 = -0.024149505;
                } else {
                    var92 = 0.0031004185;
                }
            }
        } else {
            if (input[8] < 3.3462806) {
                if (input[8] < 2.5540788) {
                    var92 = -0.0013442963;
                } else {
                    var92 = 0.13244444;
                }
            } else {
                if (input[2] < 4.3237896) {
                    var92 = 0.020181265;
                } else {
                    var92 = -0.038425848;
                }
            }
        }
    } else {
        if (input[8] < 5.157689) {
            var92 = 0.10088464;
        } else {
            if (input[2] < 0.31446156) {
                if (input[5] < 74.0) {
                    var92 = 0.09366479;
                } else {
                    var92 = 0.0053542815;
                }
            } else {
                if (input[2] < 0.55626804) {
                    var92 = -0.058204424;
                } else {
                    var92 = 0.004913874;
                }
            }
        }
    }
    var var93;
    if (input[8] < 9.660247) {
        if (input[1] < 5.2220235) {
            if (input[2] < 5.0856853) {
                if (input[0] < 26.436045) {
                    var93 = 0.033922493;
                } else {
                    var93 = -0.04518179;
                }
            } else {
                if (input[1] < 4.6254478) {
                    var93 = -0.012930521;
                } else {
                    var93 = 0.045164507;
                }
            }
        } else {
            if (input[0] < 26.503284) {
                if (input[8] < 0.2145742) {
                    var93 = 0.08328139;
                } else {
                    var93 = -0.016025305;
                }
            } else {
                if (input[8] < 2.9205813) {
                    var93 = 0.10632145;
                } else {
                    var93 = 0.0029155721;
                }
            }
        }
    } else {
        if (input[8] < 9.803097) {
            var93 = -0.072431386;
        } else {
            var93 = 0.000855555;
        }
    }
    var var94;
    if (input[2] < 9.289823) {
        if (input[2] < 8.017734) {
            if (input[2] < 6.4762816) {
                if (input[2] < 5.887118) {
                    var94 = -0.00015491153;
                } else {
                    var94 = 0.05108471;
                }
            } else {
                if (input[1] < 8.118286) {
                    var94 = -0.0358899;
                } else {
                    var94 = 0.0323456;
                }
            }
        } else {
            if (input[8] < 0.91967636) {
                var94 = -0.036059063;
            } else {
                if (input[7] < 7.313809) {
                    var94 = 0.07344302;
                } else {
                    var94 = 0.002455163;
                }
            }
        }
    } else {
        if (input[3] < 1.0) {
            if (input[7] < 4.67877) {
                var94 = 0.008130841;
            } else {
                if (input[4] < 1.0) {
                    var94 = -0.062449597;
                } else {
                    var94 = -0.01053082;
                }
            }
        } else {
            var94 = 0.016290702;
        }
    }
    var var95;
    if (input[3] < 1.0) {
        if (input[5] < 72.0) {
            if (input[7] < 7.4501834) {
                if (input[8] < 2.5540788) {
                    var95 = -0.014603148;
                } else {
                    var95 = 0.045346353;
                }
            } else {
                if (input[5] < 70.0) {
                    var95 = -0.03737208;
                } else {
                    var95 = 0.048319925;
                }
            }
        } else {
            if (input[1] < 5.02181) {
                if (input[2] < 5.0856853) {
                    var95 = 0.027283452;
                } else {
                    var95 = -0.024592374;
                }
            } else {
                if (input[2] < 6.1185284) {
                    var95 = -0.051035527;
                } else {
                    var95 = 0.025181934;
                }
            }
        }
    } else {
        if (input[5] < 65.0) {
            if (input[8] < 5.9177437) {
                if (input[8] < 2.4145954) {
                    var95 = 0.018525047;
                } else {
                    var95 = -0.06985323;
                }
            } else {
                var95 = 0.037525702;
            }
        } else {
            if (input[1] < 5.098709) {
                if (input[9] < 1.0) {
                    var95 = 0.06223009;
                } else {
                    var95 = -0.0060396185;
                }
            } else {
                if (input[2] < 4.972397) {
                    var95 = 0.043288253;
                } else {
                    var95 = -0.015612208;
                }
            }
        }
    }
    var var96;
    if (input[1] < 8.211916) {
        if (input[2] < 9.626646) {
            if (input[2] < 8.052005) {
                if (input[2] < 7.58149) {
                    var96 = 0.0029927972;
                } else {
                    var96 = -0.04359975;
                }
            } else {
                if (input[5] < 66.0) {
                    var96 = 0.08737456;
                } else {
                    var96 = 0.000033986023;
                }
            }
        } else {
            var96 = -0.047640912;
        }
    } else {
        if (input[5] < 68.0) {
            if (input[5] < 66.0) {
                if (input[8] < 5.338525) {
                    var96 = -0.05487986;
                } else {
                    var96 = -0.00016966905;
                }
            } else {
                var96 = 0.07941152;
            }
        } else {
            if (input[8] < 1.360667) {
                var96 = -0.09183361;
            } else {
                if (input[8] < 3.5042915) {
                    var96 = 0.02209397;
                } else {
                    var96 = -0.03669194;
                }
            }
        }
    }
    var var97;
    if (input[8] < 7.0841713) {
        if (input[8] < 6.8065476) {
            if (input[1] < 5.02181) {
                if (input[2] < 4.517712) {
                    var97 = 0.04010587;
                } else {
                    var97 = -0.0068471823;
                }
            } else {
                if (input[0] < 26.503284) {
                    var97 = -0.012645335;
                } else {
                    var97 = 0.05100953;
                }
            }
        } else {
            if (input[5] < 69.0) {
                var97 = 0.03114688;
            } else {
                var97 = 0.10702099;
            }
        }
    } else {
        if (input[1] < 1.0136893) {
            if (input[8] < 8.74201) {
                var97 = -0.10247052;
            } else {
                var97 = -0.009249658;
            }
        } else {
            if (input[1] < 7.2782607) {
                if (input[1] < 2.588563) {
                    var97 = 0.027996846;
                } else {
                    var97 = -0.032041837;
                }
            } else {
                if (input[1] < 7.8162975) {
                    var97 = 0.12332637;
                } else {
                    var97 = -0.015631353;
                }
            }
        }
    }
    var var98;
    if (input[2] < 0.31446156) {
        if (input[7] < 5.344279) {
            var98 = 0.077034876;
        } else {
            if (input[8] < 5.5221972) {
                if (input[5] < 69.0) {
                    var98 = 0.030175196;
                } else {
                    var98 = -0.0038243465;
                }
            } else {
                var98 = -0.020257264;
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[7] < 5.5853715) {
                if (input[3] < 1.0) {
                    var98 = -0.03696428;
                } else {
                    var98 = 0.0079973545;
                }
            } else {
                if (input[7] < 6.042252) {
                    var98 = 0.06984818;
                } else {
                    var98 = -0.0103606265;
                }
            }
        } else {
            if (input[3] < 1.0) {
                if (input[7] < 8.44061) {
                    var98 = -0.007836925;
                } else {
                    var98 = 0.04017878;
                }
            } else {
                if (input[5] < 74.0) {
                    var98 = 0.0007698513;
                } else {
                    var98 = 0.06408686;
                }
            }
        }
    }
    var var99;
    if (input[3] < 1.0) {
        if (input[8] < 5.812779) {
            if (input[8] < 4.8676405) {
                if (input[1] < 2.1040506) {
                    var99 = 0.028008262;
                } else {
                    var99 = -0.010739429;
                }
            } else {
                if (input[7] < 6.746013) {
                    var99 = 0.102763206;
                } else {
                    var99 = -0.007009511;
                }
            }
        } else {
            if (input[2] < 0.31446156) {
                var99 = 0.04629803;
            } else {
                if (input[4] < 1.0) {
                    var99 = -0.029485378;
                } else {
                    var99 = 0.009953194;
                }
            }
        }
    } else {
        if (input[1] < 5.1437044) {
            if (input[2] < 2.3047059) {
                var99 = 0.013624427;
            } else {
                if (input[7] < 9.225078) {
                    var99 = 0.059255145;
                } else {
                    var99 = 0.0014051866;
                }
            }
        } else {
            if (input[8] < 1.7470002) {
                if (input[8] < 1.1041716) {
                    var99 = 0.009427579;
                } else {
                    var99 = -0.09321883;
                }
            } else {
                if (input[2] < 4.972397) {
                    var99 = 0.034294095;
                } else {
                    var99 = -0.011704191;
                }
            }
        }
    }
    var var100;
    if (input[8] < 4.191477) {
        if (input[6] < 3.0) {
            if (input[1] < 4.0941887) {
                if (input[0] < 25.406921) {
                    var100 = 0.019253997;
                } else {
                    var100 = -0.05543912;
                }
            } else {
                if (input[4] < 1.0) {
                    var100 = -0.044645905;
                } else {
                    var100 = 0.00745667;
                }
            }
        } else {
            if (input[8] < 2.4416935) {
                if (input[8] < 0.8655052) {
                    var100 = 0.02015182;
                } else {
                    var100 = -0.040282514;
                }
            } else {
                if (input[8] < 3.3462806) {
                    var100 = 0.11625751;
                } else {
                    var100 = -0.00067565916;
                }
            }
        }
    } else {
        if (input[8] < 5.1930413) {
            if (input[8] < 4.8676405) {
                if (input[8] < 4.636839) {
                    var100 = 0.033939607;
                } else {
                    var100 = -0.03953589;
                }
            } else {
                if (input[5] < 71.0) {
                    var100 = 0.13207674;
                } else {
                    var100 = 0.033914626;
                }
            }
        } else {
            if (input[1] < 1.0761118) {
                if (input[1] < 0.35718608) {
                    var100 = 0.0075376215;
                } else {
                    var100 = -0.049965262;
                }
            } else {
                if (input[1] < 2.588563) {
                    var100 = 0.034086566;
                } else {
                    var100 = -0.00348282;
                }
            }
        }
    }
    var var101;
    if (input[1] < 8.712874) {
        if (input[1] < 7.384935) {
            if (input[5] < 88.0) {
                if (input[2] < 2.224361) {
                    var101 = 0.024460057;
                } else {
                    var101 = -0.005006082;
                }
            } else {
                if (input[6] < 2.0) {
                    var101 = -0.062434416;
                } else {
                    var101 = 0.0014955504;
                }
            }
        } else {
            if (input[2] < 2.4492915) {
                if (input[2] < 1.0493226) {
                    var101 = -0.013392432;
                } else {
                    var101 = -0.054847453;
                }
            } else {
                if (input[6] < 2.0) {
                    var101 = 0.07595675;
                } else {
                    var101 = 0.006779773;
                }
            }
        }
    } else {
        if (input[4] < 1.0) {
            if (input[2] < 8.804451) {
                if (input[0] < 6.71541) {
                    var101 = -0.07762085;
                } else {
                    var101 = -0.034481432;
                }
            } else {
                var101 = 0.0073773907;
            }
        } else {
            if (input[2] < 5.8419256) {
                var101 = -0.016394679;
            } else {
                var101 = 0.052283354;
            }
        }
    }
    var var102;
    if (input[1] < 4.28457) {
        if (input[1] < 4.1514597) {
            if (input[8] < 5.9933076) {
                if (input[8] < 0.91967636) {
                    var102 = -0.036628574;
                } else {
                    var102 = 0.02554349;
                }
            } else {
                if (input[3] < 1.0) {
                    var102 = -0.029877972;
                } else {
                    var102 = 0.03379808;
                }
            }
        } else {
            if (input[5] < 73.0) {
                var102 = -0.072592564;
            } else {
                var102 = -0.018997539;
            }
        }
    } else {
        if (input[5] < 67.0) {
            if (input[7] < 4.7429748) {
                if (input[1] < 8.382778) {
                    var102 = 0.09139968;
                } else {
                    var102 = 0.021276316;
                }
            } else {
                if (input[7] < 5.748224) {
                    var102 = -0.04516163;
                } else {
                    var102 = 0.030632524;
                }
            }
        } else {
            if (input[1] < 4.826436) {
                if (input[5] < 83.0) {
                    var102 = 0.013184557;
                } else {
                    var102 = 0.06978928;
                }
            } else {
                if (input[1] < 9.389769) {
                    var102 = -0.008634558;
                } else {
                    var102 = 0.03385857;
                }
            }
        }
    }
    var var103;
    if (input[0] < 23.656693) {
        if (input[4] < 1.0) {
            if (input[8] < 4.1407127) {
                if (input[1] < 4.0941887) {
                    var103 = 0.01691676;
                } else {
                    var103 = -0.034439027;
                }
            } else {
                if (input[1] < 3.9701655) {
                    var103 = -0.010531754;
                } else {
                    var103 = 0.023597023;
                }
            }
        } else {
            if (input[2] < 4.6499643) {
                if (input[5] < 85.0) {
                    var103 = 0.07446167;
                } else {
                    var103 = 0.010893866;
                }
            } else {
                if (input[1] < 5.0395193) {
                    var103 = 0.051474493;
                } else {
                    var103 = -0.008602832;
                }
            }
        }
    } else {
        if (input[1] < 9.636353) {
            if (input[5] < 78.0) {
                if (input[5] < 63.0) {
                    var103 = -0.006389132;
                } else {
                    var103 = -0.07019141;
                }
            } else {
                if (input[2] < 6.0093756) {
                    var103 = -0.026627818;
                } else {
                    var103 = 0.04417799;
                }
            }
        } else {
            var103 = 0.06526456;
        }
    }
    var var104;
    if (input[8] < 0.2145742) {
        if (input[1] < 5.341809) {
            var104 = -0.008522495;
        } else {
            var104 = 0.06889692;
        }
    } else {
        if (input[1] < 0.31124806) {
            if (input[8] < 7.0142527) {
                var104 = 0.05302971;
            } else {
                var104 = -0.020180047;
            }
        } else {
            if (input[1] < 0.45417976) {
                var104 = -0.074971154;
            } else {
                if (input[1] < 2.6540544) {
                    var104 = 0.009608669;
                } else {
                    var104 = -0.0056809974;
                }
            }
        }
    }
    var var105;
    if (input[3] < 1.0) {
        if (input[5] < 74.0) {
            if (input[8] < 0.2145742) {
                var105 = 0.07566575;
            } else {
                if (input[8] < 0.69459915) {
                    var105 = -0.066931486;
                } else {
                    var105 = 0.016081102;
                }
            }
        } else {
            if (input[7] < 6.2670355) {
                if (input[0] < 14.234836) {
                    var105 = -0.05366597;
                } else {
                    var105 = -0.0026400508;
                }
            } else {
                if (input[7] < 6.69328) {
                    var105 = 0.03599779;
                } else {
                    var105 = -0.004160067;
                }
            }
        }
    } else {
        if (input[0] < 23.789999) {
            if (input[5] < 66.0) {
                if (input[8] < 4.8676405) {
                    var105 = -0.0568434;
                } else {
                    var105 = 0.047804;
                }
            } else {
                if (input[7] < 9.352337) {
                    var105 = 0.046364725;
                } else {
                    var105 = -0.0046155993;
                }
            }
        } else {
            if (input[6] < 2.0) {
                var105 = -0.05186054;
            } else {
                if (input[7] < 6.396638) {
                    var105 = 0.043386213;
                } else {
                    var105 = -0.02447499;
                }
            }
        }
    }
    var var106;
    if (input[1] < 2.0551293) {
        if (input[0] < 24.530546) {
            if (input[2] < 5.15719) {
                if (input[2] < 0.78256214) {
                    var106 = 0.0035065012;
                } else {
                    var106 = 0.071824685;
                }
            } else {
                if (input[5] < 66.0) {
                    var106 = 0.05162792;
                } else {
                    var106 = -0.014414213;
                }
            }
        } else {
            if (input[2] < 1.0493226) {
                var106 = 0.017360175;
            } else {
                var106 = -0.048954576;
            }
        }
    } else {
        if (input[8] < 4.8676405) {
            if (input[8] < 3.4347122) {
                if (input[0] < 10.211788) {
                    var106 = -0.03210485;
                } else {
                    var106 = 0.018878054;
                }
            } else {
                if (input[8] < 4.1407127) {
                    var106 = -0.06341564;
                } else {
                    var106 = -0.014882103;
                }
            }
        } else {
            if (input[8] < 5.1930413) {
                var106 = 0.10617173;
            } else {
                if (input[7] < 9.250389) {
                    var106 = 0.008540992;
                } else {
                    var106 = -0.038164016;
                }
            }
        }
    }
    var var107;
    if (input[5] < 61.0) {
        if (input[0] < 11.771321) {
            var107 = -0.010949186;
        } else {
            var107 = -0.060549382;
        }
    } else {
        if (input[2] < 5.887118) {
            if (input[2] < 5.15719) {
                if (input[8] < 0.4115527) {
                    var107 = 0.044287495;
                } else {
                    var107 = -0.006535183;
                }
            } else {
                if (input[7] < 8.910176) {
                    var107 = -0.06297222;
                } else {
                    var107 = 0.0144278025;
                }
            }
        } else {
            if (input[5] < 63.0) {
                if (input[2] < 8.169705) {
                    var107 = 0.09706742;
                } else {
                    var107 = 0.0056822393;
                }
            } else {
                if (input[7] < 5.6894445) {
                    var107 = -0.019761812;
                } else {
                    var107 = 0.012283006;
                }
            }
        }
    }
    var var108;
    if (input[1] < 7.7696514) {
        if (input[1] < 7.5469813) {
            if (input[0] < 24.023436) {
                if (input[0] < 2.02475) {
                    var108 = -0.031611856;
                } else {
                    var108 = 0.010944994;
                }
            } else {
                if (input[5] < 63.0) {
                    var108 = 0.027384652;
                } else {
                    var108 = -0.0370031;
                }
            }
        } else {
            if (input[0] < 9.269714) {
                var108 = 0.10510395;
            } else {
                var108 = 0.0018982469;
            }
        }
    } else {
        if (input[0] < 8.41241) {
            if (input[2] < 1.2858981) {
                var108 = -0.050855216;
            } else {
                if (input[7] < 5.721319) {
                    var108 = 0.0714225;
                } else {
                    var108 = -0.002455343;
                }
            }
        } else {
            if (input[0] < 26.503284) {
                if (input[4] < 1.0) {
                    var108 = -0.055887245;
                } else {
                    var108 = -0.008627652;
                }
            } else {
                var108 = 0.023685196;
            }
        }
    }
    var var109;
    if (input[2] < 9.626646) {
        if (input[1] < 7.7696514) {
            if (input[1] < 7.437289) {
                if (input[0] < 7.5204935) {
                    var109 = -0.008875906;
                } else {
                    var109 = 0.011406792;
                }
            } else {
                if (input[2] < 3.157427) {
                    var109 = -0.0431579;
                } else {
                    var109 = 0.10089895;
                }
            }
        } else {
            if (input[0] < 8.41241) {
                if (input[9] < 1.0) {
                    var109 = 0.033862352;
                } else {
                    var109 = -0.03343713;
                }
            } else {
                if (input[0] < 14.392475) {
                    var109 = -0.06616519;
                } else {
                    var109 = -0.008610398;
                }
            }
        }
    } else {
        var109 = -0.04566484;
    }
    var var110;
    if (input[1] < 8.79374) {
        if (input[2] < 4.547586) {
            if (input[0] < 9.926823) {
                if (input[1] < 7.514933) {
                    var110 = 0.015808327;
                } else {
                    var110 = 0.08821515;
                }
            } else {
                if (input[0] < 11.402656) {
                    var110 = -0.07540932;
                } else {
                    var110 = 0.006535078;
                }
            }
        } else {
            if (input[7] < 5.79293) {
                if (input[7] < 5.1468863) {
                    var110 = -0.009533721;
                } else {
                    var110 = -0.05664778;
                }
            } else {
                if (input[1] < 6.522031) {
                    var110 = -0.010523624;
                } else {
                    var110 = 0.041466977;
                }
            }
        }
    } else {
        if (input[7] < 5.721319) {
            if (input[1] < 9.734456) {
                if (input[8] < 2.8033512) {
                    var110 = 0.022876894;
                } else {
                    var110 = -0.046783328;
                }
            } else {
                var110 = 0.056598112;
            }
        } else {
            if (input[4] < 1.0) {
                if (input[2] < 2.0365126) {
                    var110 = -0.005013196;
                } else {
                    var110 = -0.07742164;
                }
            } else {
                var110 = 0.01307921;
            }
        }
    }
    var var111;
    if (input[8] < 0.2145742) {
        if (input[1] < 5.341809) {
            var111 = -0.0015235996;
        } else {
            var111 = 0.054866824;
        }
    } else {
        if (input[8] < 4.191477) {
            if (input[0] < 28.656517) {
                if (input[1] < 4.961577) {
                    var111 = -0.0008057535;
                } else {
                    var111 = -0.031158699;
                }
            } else {
                var111 = 0.04344072;
            }
        } else {
            if (input[8] < 7.0841713) {
                if (input[8] < 6.9652643) {
                    var111 = 0.009604622;
                } else {
                    var111 = 0.09712577;
                }
            } else {
                if (input[8] < 7.734305) {
                    var111 = -0.046494987;
                } else {
                    var111 = 0.0023059654;
                }
            }
        }
    }
    var var112;
    if (input[0] < 22.818237) {
        if (input[4] < 1.0) {
            if (input[0] < 22.457037) {
                if (input[2] < 8.910499) {
                    var112 = 0.001794023;
                } else {
                    var112 = -0.03380327;
                }
            } else {
                var112 = 0.0671764;
            }
        } else {
            if (input[7] < 8.488847) {
                if (input[2] < 4.7130737) {
                    var112 = 0.048425667;
                } else {
                    var112 = -0.003771033;
                }
            } else {
                if (input[7] < 9.250389) {
                    var112 = 0.07786723;
                } else {
                    var112 = 0.020898312;
                }
            }
        }
    } else {
        if (input[5] < 85.0) {
            if (input[7] < 8.579315) {
                if (input[5] < 63.0) {
                    var112 = 0.0045292717;
                } else {
                    var112 = -0.048457947;
                }
            } else {
                if (input[2] < 2.3047059) {
                    var112 = 0.05178598;
                } else {
                    var112 = -0.017447056;
                }
            }
        } else {
            if (input[0] < 25.847956) {
                var112 = 0.086054094;
            } else {
                var112 = -0.039607152;
            }
        }
    }
    var var113;
    if (input[7] < 4.7429748) {
        if (input[7] < 4.137893) {
            if (input[2] < 5.3544254) {
                var113 = -0.003698087;
            } else {
                var113 = -0.032673467;
            }
        } else {
            if (input[0] < 2.9147844) {
                var113 = 0.06891484;
            } else {
                if (input[8] < 5.2918096) {
                    var113 = -0.0075232824;
                } else {
                    var113 = 0.040580597;
                }
            }
        }
    } else {
        if (input[7] < 5.6022654) {
            if (input[8] < 1.5400488) {
                if (input[2] < 4.460944) {
                    var113 = 0.042410575;
                } else {
                    var113 = -0.024641706;
                }
            } else {
                if (input[6] < 1.0) {
                    var113 = 0.0044937567;
                } else {
                    var113 = -0.053095587;
                }
            }
        } else {
            if (input[7] < 5.880669) {
                if (input[2] < 5.9444156) {
                    var113 = 0.0057013216;
                } else {
                    var113 = 0.09821957;
                }
            } else {
                if (input[0] < 3.4035003) {
                    var113 = 0.023411438;
                } else {
                    var113 = -0.0075882715;
                }
            }
        }
    }
    var var114;
    if (input[1] < 9.874924) {
        if (input[4] < 1.0) {
            if (input[2] < 8.017734) {
                if (input[9] < 1.0) {
                    var114 = -0.014314788;
                } else {
                    var114 = 0.012118056;
                }
            } else {
                if (input[5] < 66.0) {
                    var114 = 0.06744578;
                } else {
                    var114 = -0.013678565;
                }
            }
        } else {
            if (input[0] < 23.656693) {
                if (input[1] < 4.2501073) {
                    var114 = 0.05683237;
                } else {
                    var114 = 0.015487276;
                }
            } else {
                if (input[5] < 83.0) {
                    var114 = -0.055711992;
                } else {
                    var114 = 0.0121136075;
                }
            }
        }
    } else {
        var114 = 0.057215452;
    }
    var var115;
    if (input[2] < 0.31446156) {
        if (input[2] < 0.2538256) {
            if (input[5] < 67.0) {
                var115 = 0.030367553;
            } else {
                if (input[1] < 5.7824125) {
                    var115 = 0.007759793;
                } else {
                    var115 = -0.018542143;
                }
            }
        } else {
            var115 = 0.074781656;
        }
    } else {
        if (input[5] < 61.0) {
            if (input[1] < 3.136569) {
                var115 = 0.0032145092;
            } else {
                var115 = -0.0495807;
            }
        } else {
            if (input[5] < 62.0) {
                if (input[0] < 8.273004) {
                    var115 = 0.08191742;
                } else {
                    var115 = -0.018998642;
                }
            } else {
                if (input[8] < 9.660247) {
                    var115 = 0.0011676112;
                } else {
                    var115 = -0.046288397;
                }
            }
        }
    }
    var var116;
    if (input[8] < 9.660247) {
        if (input[8] < 9.455259) {
            if (input[7] < 4.421061) {
                if (input[4] < 1.0) {
                    var116 = -0.036616985;
                } else {
                    var116 = 0.030455446;
                }
            } else {
                if (input[7] < 4.4735484) {
                    var116 = 0.060311634;
                } else {
                    var116 = 0.00489985;
                }
            }
        } else {
            var116 = 0.050703876;
        }
    } else {
        if (input[5] < 69.0) {
            var116 = 0.012991541;
        } else {
            var116 = -0.05351712;
        }
    }
    var var117;
    if (input[2] < 4.4781265) {
        if (input[0] < 28.029884) {
            if (input[7] < 7.5311375) {
                if (input[7] < 7.1170363) {
                    var117 = 0.0062735067;
                } else {
                    var117 = -0.03975748;
                }
            } else {
                if (input[1] < 7.7696514) {
                    var117 = 0.035787757;
                } else {
                    var117 = -0.012828075;
                }
            }
        } else {
            var117 = -0.03911317;
        }
    } else {
        if (input[2] < 7.9978504) {
            if (input[1] < 2.0551293) {
                if (input[1] < 1.3108702) {
                    var117 = -0.016691612;
                } else {
                    var117 = 0.04740029;
                }
            } else {
                if (input[8] < 0.37922752) {
                    var117 = 0.023054386;
                } else {
                    var117 = -0.030023733;
                }
            }
        } else {
            if (input[2] < 8.213952) {
                var117 = 0.07497434;
            } else {
                if (input[1] < 4.110276) {
                    var117 = -0.02803486;
                } else {
                    var117 = 0.015003882;
                }
            }
        }
    }
    var var118;
    if (input[0] < 15.650799) {
        if (input[5] < 65.0) {
            if (input[0] < 6.9075418) {
                if (input[6] < 2.0) {
                    var118 = 0.04180587;
                } else {
                    var118 = -0.052083924;
                }
            } else {
                if (input[2] < 5.796766) {
                    var118 = 0.0044932095;
                } else {
                    var118 = 0.068911426;
                }
            }
        } else {
            if (input[2] < 4.517712) {
                if (input[2] < 3.157427) {
                    var118 = -0.016897323;
                } else {
                    var118 = 0.04638308;
                }
            } else {
                if (input[8] < 3.7227862) {
                    var118 = 0.0004810437;
                } else {
                    var118 = -0.03595142;
                }
            }
        }
    } else {
        if (input[0] < 17.068026) {
            if (input[8] < 4.935869) {
                if (input[8] < 2.1990392) {
                    var118 = 0.019327985;
                } else {
                    var118 = -0.012914561;
                }
            } else {
                if (input[5] < 73.0) {
                    var118 = 0.023930991;
                } else {
                    var118 = 0.10491515;
                }
            }
        } else {
            if (input[8] < 7.559451) {
                if (input[8] < 6.8065476) {
                    var118 = 0.002689666;
                } else {
                    var118 = 0.07048118;
                }
            } else {
                if (input[8] < 9.327891) {
                    var118 = -0.039554454;
                } else {
                    var118 = 0.03556704;
                }
            }
        }
    }
    var var119;
    if (input[3] < 1.0) {
        if (input[1] < 9.874924) {
            if (input[7] < 6.2798476) {
                if (input[5] < 71.0) {
                    var119 = 0.0076187495;
                } else {
                    var119 = -0.037987236;
                }
            } else {
                if (input[7] < 6.7610626) {
                    var119 = 0.034557994;
                } else {
                    var119 = -0.00528524;
                }
            }
        } else {
            var119 = 0.070704505;
        }
    } else {
        if (input[1] < 4.1514597) {
            if (input[0] < 25.847956) {
                if (input[7] < 9.250389) {
                    var119 = 0.06307019;
                } else {
                    var119 = 0.015744293;
                }
            } else {
                var119 = -0.020416763;
            }
        } else {
            if (input[1] < 4.4880443) {
                var119 = -0.07077878;
            } else {
                if (input[1] < 9.756852) {
                    var119 = 0.014919045;
                } else {
                    var119 = -0.039851226;
                }
            }
        }
    }
    var var120;
    var120 = sigmoid(var0 + var1 + var2 + var3 + var4 + var5 + var6 + var7 + var8 + var9 + var10 + var11 + var12 + var13 + var14 + var15 + var16 + var17 + var18 + var19 + var20 + var21 + var22 + var23 + var24 + var25 + var26 + var27 + var28 + var29 + var30 + var31 + var32 + var33 + var34 + var35 + var36 + var37 + var38 + var39 + var40 + var41 + var42 + var43 + var44 + var45 + var46 + var47 + var48 + var49 + var50 + var51 + var52 + var53 + var54 + var55 + var56 + var57 + var58 + var59 + var60 + var61 + var62 + var63 + var64 + var65 + var66 + var67 + var68 + var69 + var70 + var71 + var72 + var73 + var74 + var75 + var76 + var77 + var78 + var79 + var80 + var81 + var82 + var83 + var84 + var85 + var86 + var87 + var88 + var89 + var90 + var91 + var92 + var93 + var94 + var95 + var96 + var97 + var98 + var99 + var100 + var101 + var102 + var103 + var104 + var105 + var106 + var107 + var108 + var109 + var110 + var111 + var112 + var113 + var114 + var115 + var116 + var117 + var118 + var119);
    return [1.0 - var120, var120];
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
  "FunctionalAssessment",
  "ADL",
  "MemoryComplaints",
  "BehavioralProblems",
  "Age",
  "EducationLevel",
  "SleepQuality",
  "PhysicalActivity",
  "FamilyHistoryAlzheimers"
];

export function predictOffline(input) {
  const vector = MODEL_FEATURES.map((key) => Number(input[key] ?? 0));
  const rawScore = scoreRaw(vector);
  const probability = Array.isArray(rawScore) ? Number(rawScore[1]) : sigmoid(rawScore);
  const prediction = probability >= 0.45 ? 1 : 0;

  let riskLevel = 'Low';
  if (probability >= 0.65) riskLevel = 'High';
  else if (probability >= 0.35) riskLevel = 'Moderate';

  return {
    probability: Number(probability.toFixed(4)),
    prediction,
    riskLevel
  };
}
