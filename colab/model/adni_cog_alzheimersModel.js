// AUTO-GENERATED ADNI COGNITIVE-ONLY OFFLINE MODEL (XGB_d4)
// Features expected in exact order: ["MMSCORE", "MOCA", "ADAS_TOT", "ADAS_13", "LIMMTOTAL", "LDELTOTAL", "CATANIMSC", "BNTTOTAL", "AVDELTOT", "MINTTOTAL", "CLOCKSCOR", "COPYSCOR", "NPIA", "NPIB", "NPIC", "NPID", "NPIE", "NPIF", "NPIG", "NPIH", "NPII", "NPIJ", "NPIK", "NPIL", "NPIQ_COUNT"]
function scoreRaw(input) {
    var var0;
    if (input[0] < 26.0) {
        if (input[4] < 14.0) {
            if (input[3] < 11.0) {
                var0 = -0.05555556;
            } else {
                if (input[2] < 7.0) {
                    var0 = -0.0066666673;
                } else {
                    var0 = 0.09404432;
                }
            }
        } else {
            var0 = -0.080000006;
        }
    } else {
        if (input[5] < 5.0) {
            if (input[3] < 18.67) {
                if (input[5] < 3.0) {
                    var0 = 0.04411765;
                } else {
                    var0 = -0.02857143;
                }
            } else {
                var0 = 0.08775511;
            }
        } else {
            if (input[3] < 20.67) {
                if (input[12] < 1.0) {
                    var0 = -0.096312754;
                } else {
                    var0 = 0.030000001;
                }
            } else {
                if (input[3] < 25.67) {
                    var0 = -0.011475409;
                } else {
                    var0 = 0.06969697;
                }
            }
        }
    }
    var var1;
    if (input[0] < 26.0) {
        if (input[4] < 14.0) {
            if (input[3] < 11.0) {
                var1 = -0.05631211;
            } else {
                if (input[0] < 25.0) {
                    var1 = 0.09202084;
                } else {
                    var1 = 0.05551998;
                }
            }
        } else {
            if (input[0] < 24.0) {
                var1 = -0.018147862;
            } else {
                var1 = -0.07781669;
            }
        }
    } else {
        if (input[3] < 19.67) {
            if (input[4] < 5.0) {
                if (input[3] < 13.0) {
                    var1 = 0.054718334;
                } else {
                    var1 = -0.018843679;
                }
            } else {
                if (input[24] < 4.0) {
                    var1 = -0.09131734;
                } else {
                    var1 = 0.011030938;
                }
            }
        } else {
            if (input[4] < 14.0) {
                if (input[3] < 22.33) {
                    var1 = 0.009885991;
                } else {
                    var1 = 0.07212828;
                }
            } else {
                var1 = -0.05876061;
            }
        }
    }
    var var2;
    if (input[0] < 26.0) {
        if (input[5] < 13.0) {
            if (input[2] < 7.0) {
                if (input[5] < 8.0) {
                    var2 = -0.00754186;
                } else {
                    var2 = -0.052378368;
                }
            } else {
                if (input[0] < 24.0) {
                    var2 = 0.089285396;
                } else {
                    var2 = 0.061592966;
                }
            }
        } else {
            var2 = -0.07383197;
        }
    } else {
        if (input[5] < 5.0) {
            if (input[3] < 18.67) {
                if (input[5] < 3.0) {
                    var2 = 0.037068143;
                } else {
                    var2 = -0.03257863;
                }
            } else {
                var2 = 0.08347539;
            }
        } else {
            if (input[24] < 4.0) {
                if (input[3] < 25.67) {
                    var2 = -0.087796204;
                } else {
                    var2 = 0.05234853;
                }
            } else {
                if (input[3] < 9.33) {
                    var2 = -0.057817694;
                } else {
                    var2 = 0.03925421;
                }
            }
        }
    }
    var var3;
    if (input[0] < 26.0) {
        if (input[4] < 14.0) {
            if (input[3] < 11.0) {
                var3 = -0.05460443;
            } else {
                if (input[0] < 25.0) {
                    var3 = 0.08445097;
                } else {
                    var3 = 0.0465788;
                }
            }
        } else {
            if (input[0] < 24.0) {
                var3 = -0.012372205;
            } else {
                var3 = -0.07316659;
            }
        }
    } else {
        if (input[3] < 19.67) {
            if (input[4] < 5.0) {
                if (input[2] < 7.33) {
                    var3 = 0.062174916;
                } else {
                    var3 = -0.014008077;
                }
            } else {
                if (input[19] < 1.0) {
                    var3 = -0.08322353;
                } else {
                    var3 = 0.014127202;
                }
            }
        } else {
            if (input[4] < 14.0) {
                if (input[3] < 25.67) {
                    var3 = 0.027726129;
                } else {
                    var3 = 0.07935244;
                }
            } else {
                var3 = -0.058584135;
            }
        }
    }
    var var4;
    if (input[2] < 13.33) {
        if (input[4] < 7.0) {
            if (input[4] < 4.0) {
                var4 = 0.078652985;
            } else {
                if (input[2] < 6.33) {
                    var4 = -0.036805484;
                } else {
                    var4 = 0.024349838;
                }
            }
        } else {
            if (input[24] < 4.0) {
                if (input[2] < 11.0) {
                    var4 = -0.0798357;
                } else {
                    var4 = -0.037168827;
                }
            } else {
                if (input[2] < 6.67) {
                    var4 = -0.045635074;
                } else {
                    var4 = 0.041213814;
                }
            }
        }
    } else {
        if (input[4] < 14.0) {
            if (input[2] < 15.67) {
                if (input[24] < 1.0) {
                    var4 = -0.020083172;
                } else {
                    var4 = 0.057170477;
                }
            } else {
                var4 = 0.082669064;
            }
        } else {
            if (input[8] < 9.0) {
                var4 = -0.0036916346;
            } else {
                var4 = -0.05846752;
            }
        }
    }
    var var5;
    if (input[0] < 26.0) {
        if (input[4] < 14.0) {
            if (input[0] < 24.0) {
                if (input[6] < 21.0) {
                    var5 = 0.08099275;
                } else {
                    var5 = 0.0060339724;
                }
            } else {
                if (input[5] < 3.0) {
                    var5 = 0.078019865;
                } else {
                    var5 = 0.02309273;
                }
            }
        } else {
            if (input[5] < 11.0) {
                var5 = -0.014921653;
            } else {
                var5 = -0.06643226;
            }
        }
    } else {
        if (input[5] < 5.0) {
            if (input[0] < 28.0) {
                if (input[6] < 23.0) {
                    var5 = 0.061995067;
                } else {
                    var5 = 0.012725216;
                }
            } else {
                if (input[8] < 11.0) {
                    var5 = 0.041431766;
                } else {
                    var5 = -0.021703586;
                }
            }
        } else {
            if (input[24] < 5.0) {
                if (input[6] < 11.0) {
                    var5 = -0.019987348;
                } else {
                    var5 = -0.07861755;
                }
            } else {
                if (input[8] < 14.0) {
                    var5 = 0.047914173;
                } else {
                    var5 = -0.023120312;
                }
            }
        }
    }
    var var6;
    if (input[2] < 13.33) {
        if (input[4] < 7.0) {
            if (input[4] < 5.0) {
                if (input[2] < 7.33) {
                    var6 = 0.07350803;
                } else {
                    var6 = 0.0132679;
                }
            } else {
                if (input[6] < 21.0) {
                    var6 = 0.014561089;
                } else {
                    var6 = -0.032778442;
                }
            }
        } else {
            if (input[18] < 1.0) {
                if (input[4] < 10.0) {
                    var6 = -0.049985554;
                } else {
                    var6 = -0.07530221;
                }
            } else {
                if (input[2] < 7.0) {
                    var6 = -0.053745814;
                } else {
                    var6 = 0.04900452;
                }
            }
        }
    } else {
        if (input[4] < 14.0) {
            if (input[6] < 23.0) {
                if (input[2] < 15.0) {
                    var6 = 0.048162665;
                } else {
                    var6 = 0.07792247;
                }
            } else {
                if (input[1] < 25.0) {
                    var6 = -0.025051845;
                } else {
                    var6 = 0.024798462;
                }
            }
        } else {
            if (input[4] < 15.0) {
                var6 = -0.006677081;
            } else {
                var6 = -0.05184511;
            }
        }
    }
    var var7;
    if (input[0] < 26.0) {
        if (input[0] < 24.0) {
            var7 = 0.07547671;
        } else {
            if (input[8] < 10.0) {
                if (input[1] < 23.0) {
                    var7 = 0.033489708;
                } else {
                    var7 = 0.0717067;
                }
            } else {
                if (input[8] < 14.0) {
                    var7 = 0.02385915;
                } else {
                    var7 = -0.022748511;
                }
            }
        }
    } else {
        if (input[24] < 4.0) {
            if (input[0] < 27.0) {
                if (input[8] < 9.0) {
                    var7 = 0.055967;
                } else {
                    var7 = -0.03238831;
                }
            } else {
                if (input[8] < 8.0) {
                    var7 = -0.02453435;
                } else {
                    var7 = -0.07293112;
                }
            }
        } else {
            if (input[8] < 14.0) {
                if (input[19] < 1.0) {
                    var7 = 0.026312638;
                } else {
                    var7 = 0.063970506;
                }
            } else {
                if (input[10] < 5.0) {
                    var7 = -0.004458175;
                } else {
                    var7 = -0.039648425;
                }
            }
        }
    }
    var var8;
    if (input[5] < 5.0) {
        if (input[3] < 10.33) {
            var8 = -0.05715167;
        } else {
            if (input[5] < 3.0) {
                if (input[9] < 32.0) {
                    var8 = 0.07372763;
                } else {
                    var8 = 0.029013384;
                }
            } else {
                if (input[2] < 10.67) {
                    var8 = 0.01611293;
                } else {
                    var8 = 0.06354254;
                }
            }
        }
    } else {
        if (input[3] < 20.67) {
            if (input[18] < 1.0) {
                if (input[1] < 16.0) {
                    var8 = 0.042475205;
                } else {
                    var8 = -0.07103386;
                }
            } else {
                if (input[3] < 10.67) {
                    var8 = -0.05321942;
                } else {
                    var8 = 0.029784346;
                }
            }
        } else {
            if (input[3] < 24.33) {
                if (input[18] < 1.0) {
                    var8 = -0.010194769;
                } else {
                    var8 = 0.053117294;
                }
            } else {
                if (input[6] < 20.0) {
                    var8 = 0.07281181;
                } else {
                    var8 = 0.022740455;
                }
            }
        }
    }
    var var9;
    if (input[5] < 5.0) {
        if (input[3] < 10.33) {
            var9 = -0.047311164;
        } else {
            if (input[5] < 3.0) {
                var9 = 0.071198456;
            } else {
                if (input[3] < 17.0) {
                    var9 = 0.012221624;
                } else {
                    var9 = 0.060257204;
                }
            }
        }
    } else {
        if (input[3] < 20.67) {
            if (input[24] < 4.0) {
                if (input[1] < 16.0) {
                    var9 = 0.039238248;
                } else {
                    var9 = -0.06910683;
                }
            } else {
                if (input[3] < 9.33) {
                    var9 = -0.04862698;
                } else {
                    var9 = 0.032326482;
                }
            }
        } else {
            if (input[3] < 25.67) {
                if (input[24] < 2.0) {
                    var9 = -0.008590997;
                } else {
                    var9 = 0.057432193;
                }
            } else {
                var9 = 0.071269654;
            }
        }
    }
    var var10;
    if (input[0] < 26.0) {
        if (input[4] < 14.0) {
            if (input[3] < 11.0) {
                var10 = -0.046731096;
            } else {
                if (input[0] < 25.0) {
                    var10 = 0.06928197;
                } else {
                    var10 = 0.04124496;
                }
            }
        } else {
            if (input[5] < 11.0) {
                var10 = -0.012390464;
            } else {
                var10 = -0.060530193;
            }
        }
    } else {
        if (input[5] < 5.0) {
            if (input[3] < 18.67) {
                if (input[0] < 28.0) {
                    var10 = 0.039237585;
                } else {
                    var10 = -0.019664573;
                }
            } else {
                var10 = 0.0665021;
            }
        } else {
            if (input[24] < 4.0) {
                if (input[3] < 25.67) {
                    var10 = -0.06881165;
                } else {
                    var10 = 0.04369039;
                }
            } else {
                if (input[3] < 9.33) {
                    var10 = -0.048936542;
                } else {
                    var10 = 0.03495948;
                }
            }
        }
    }
    var var11;
    if (input[0] < 26.0) {
        if (input[4] < 14.0) {
            if (input[3] < 11.0) {
                var11 = -0.047365896;
            } else {
                if (input[0] < 25.0) {
                    var11 = 0.06821831;
                } else {
                    var11 = 0.039361145;
                }
            }
        } else {
            var11 = -0.057990577;
        }
    } else {
        if (input[5] < 5.0) {
            if (input[3] < 18.0) {
                if (input[0] < 28.0) {
                    var11 = 0.038384616;
                } else {
                    var11 = -0.021677203;
                }
            } else {
                var11 = 0.063707255;
            }
        } else {
            if (input[3] < 19.67) {
                if (input[21] < 1.0) {
                    var11 = -0.06707983;
                } else {
                    var11 = 0.020851294;
                }
            } else {
                if (input[0] < 28.0) {
                    var11 = 0.032122653;
                } else {
                    var11 = -0.028013203;
                }
            }
        }
    }
    var var12;
    if (input[0] < 26.0) {
        if (input[4] < 14.0) {
            if (input[2] < 6.67) {
                var12 = -0.037924718;
            } else {
                if (input[0] < 25.0) {
                    var12 = 0.06608482;
                } else {
                    var12 = 0.036351204;
                }
            }
        } else {
            if (input[5] < 11.0) {
                var12 = -0.010856533;
            } else {
                var12 = -0.057345122;
            }
        }
    } else {
        if (input[5] < 5.0) {
            if (input[2] < 11.33) {
                if (input[5] < 3.0) {
                    var12 = 0.03517523;
                } else {
                    var12 = -0.019213794;
                }
            } else {
                var12 = 0.06394588;
            }
        } else {
            if (input[24] < 3.0) {
                if (input[2] < 17.67) {
                    var12 = -0.06560881;
                } else {
                    var12 = 0.045963556;
                }
            } else {
                if (input[2] < 7.0) {
                    var12 = -0.049370624;
                } else {
                    var12 = 0.035070334;
                }
            }
        }
    }
    var var13;
    if (input[5] < 5.0) {
        if (input[2] < 6.67) {
            if (input[5] < 4.0) {
                var13 = -0.006868278;
            } else {
                var13 = -0.039851304;
            }
        } else {
            if (input[5] < 3.0) {
                if (input[9] < 32.0) {
                    var13 = 0.0657656;
                } else {
                    var13 = 0.021386962;
                }
            } else {
                if (input[2] < 10.67) {
                    var13 = 0.007997168;
                } else {
                    var13 = 0.05527944;
                }
            }
        }
    } else {
        if (input[2] < 13.33) {
            if (input[18] < 1.0) {
                if (input[4] < 4.0) {
                    var13 = 0.02936004;
                } else {
                    var13 = -0.06310503;
                }
            } else {
                if (input[2] < 7.0) {
                    var13 = -0.042375755;
                } else {
                    var13 = 0.03741471;
                }
            }
        } else {
            if (input[6] < 20.0) {
                if (input[4] < 15.0) {
                    var13 = 0.059528988;
                } else {
                    var13 = -0.029467044;
                }
            } else {
                if (input[18] < 1.0) {
                    var13 = -0.043276597;
                } else {
                    var13 = 0.023407249;
                }
            }
        }
    }
    var var14;
    if (input[0] < 26.0) {
        if (input[3] < 10.67) {
            var14 = -0.054231253;
        } else {
            if (input[0] < 24.0) {
                if (input[6] < 24.0) {
                    var14 = 0.065644495;
                } else {
                    var14 = -0.00080240314;
                }
            } else {
                if (input[3] < 20.0) {
                    var14 = 0.0059106415;
                } else {
                    var14 = 0.05944146;
                }
            }
        }
    } else {
        if (input[3] < 19.33) {
            if (input[19] < 1.0) {
                if (input[0] < 27.0) {
                    var14 = -0.024698632;
                } else {
                    var14 = -0.062871605;
                }
            } else {
                if (input[3] < 8.33) {
                    var14 = -0.03647149;
                } else {
                    var14 = 0.057424616;
                }
            }
        } else {
            if (input[3] < 25.67) {
                if (input[0] < 28.0) {
                    var14 = 0.029537499;
                } else {
                    var14 = -0.015686324;
                }
            } else {
                var14 = 0.05878371;
            }
        }
    }
    var var15;
    if (input[0] < 26.0) {
        if (input[5] < 13.0) {
            if (input[3] < 11.0) {
                var15 = -0.042665984;
            } else {
                if (input[0] < 25.0) {
                    var15 = 0.062162586;
                } else {
                    var15 = 0.034665123;
                }
            }
        } else {
            var15 = -0.05236831;
        }
    } else {
        if (input[5] < 5.0) {
            if (input[3] < 18.67) {
                if (input[5] < 1.0) {
                    var15 = 0.044194754;
                } else {
                    var15 = -0.009670046;
                }
            } else {
                var15 = 0.059850574;
            }
        } else {
            if (input[24] < 3.0) {
                if (input[3] < 25.67) {
                    var15 = -0.06228732;
                } else {
                    var15 = 0.03715907;
                }
            } else {
                if (input[3] < 10.67) {
                    var15 = -0.055839103;
                } else {
                    var15 = 0.03393558;
                }
            }
        }
    }
    var var16;
    if (input[0] < 27.0) {
        if (input[4] < 14.0) {
            if (input[3] < 11.0) {
                var16 = -0.054228425;
            } else {
                if (input[0] < 25.0) {
                    var16 = 0.062188815;
                } else {
                    var16 = 0.029574016;
                }
            }
        } else {
            if (input[5] < 10.0) {
                var16 = 0.0034570203;
            } else {
                var16 = -0.055673998;
            }
        }
    } else {
        if (input[5] < 4.0) {
            if (input[3] < 16.33) {
                if (input[2] < 7.33) {
                    var16 = 0.01295645;
                } else {
                    var16 = -0.03244014;
                }
            } else {
                var16 = 0.052905828;
            }
        } else {
            if (input[24] < 4.0) {
                if (input[3] < 25.67) {
                    var16 = -0.061099675;
                } else {
                    var16 = 0.04306543;
                }
            } else {
                if (input[3] < 9.0) {
                    var16 = -0.0425268;
                } else {
                    var16 = 0.030184153;
                }
            }
        }
    }
    var var17;
    if (input[2] < 12.67) {
        if (input[4] < 7.0) {
            if (input[4] < 4.0) {
                if (input[2] < 8.0) {
                    var17 = 0.06195086;
                } else {
                    var17 = 0.0071831285;
                }
            } else {
                if (input[6] < 17.0) {
                    var17 = -0.016393399;
                } else {
                    var17 = 0.02391457;
                }
            }
        } else {
            if (input[24] < 3.0) {
                if (input[1] < 15.0) {
                    var17 = 0.03848231;
                } else {
                    var17 = -0.058015823;
                }
            } else {
                if (input[2] < 6.67) {
                    var17 = -0.047529783;
                } else {
                    var17 = 0.029426351;
                }
            }
        }
    } else {
        if (input[4] < 14.0) {
            if (input[2] < 16.33) {
                if (input[24] < 2.0) {
                    var17 = 0.01832284;
                } else {
                    var17 = 0.059648152;
                }
            } else {
                var17 = 0.062072128;
            }
        } else {
            if (input[4] < 15.0) {
                var17 = 0.0002448196;
            } else {
                var17 = -0.050441314;
            }
        }
    }
    var var18;
    if (input[0] < 27.0) {
        if (input[4] < 14.0) {
            if (input[2] < 6.67) {
                var18 = -0.04856071;
            } else {
                if (input[0] < 25.0) {
                    var18 = 0.060335644;
                } else {
                    var18 = 0.03262902;
                }
            }
        } else {
            if (input[5] < 10.0) {
                var18 = 0.0040341294;
            } else {
                if (input[7] < 27.0) {
                    var18 = 0.008013197;
                } else {
                    var18 = -0.059872236;
                }
            }
        }
    } else {
        if (input[5] < 4.0) {
            if (input[0] < 30.0) {
                if (input[2] < 7.0) {
                    var18 = -0.0033609984;
                } else {
                    var18 = 0.043096118;
                }
            } else {
                if (input[8] < 13.0) {
                    var18 = -0.0018422792;
                } else {
                    var18 = -0.027675083;
                }
            }
        } else {
            if (input[24] < 4.0) {
                if (input[3] < 25.67) {
                    var18 = -0.05921026;
                } else {
                    var18 = 0.03959099;
                }
            } else {
                if (input[3] < 9.33) {
                    var18 = -0.04145446;
                } else {
                    var18 = 0.02434661;
                }
            }
        }
    }
    var var19;
    if (input[0] < 26.0) {
        if (input[4] < 14.0) {
            if (input[3] < 11.0) {
                var19 = -0.039727073;
            } else {
                if (input[0] < 25.0) {
                    var19 = 0.05867756;
                } else {
                    var19 = 0.03104176;
                }
            }
        } else {
            if (input[0] < 24.0) {
                var19 = -0.0035564825;
            } else {
                var19 = -0.05096468;
            }
        }
    } else {
        if (input[3] < 19.33) {
            if (input[4] < 7.0) {
                if (input[0] < 28.0) {
                    var19 = 0.023171417;
                } else {
                    var19 = -0.023424232;
                }
            } else {
                if (input[19] < 1.0) {
                    var19 = -0.058016617;
                } else {
                    var19 = 0.025936907;
                }
            }
        } else {
            if (input[4] < 15.0) {
                if (input[0] < 29.0) {
                    var19 = 0.04318056;
                } else {
                    var19 = -0.001113749;
                }
            } else {
                if (input[2] < 12.67) {
                    var19 = -0.0059164837;
                } else {
                    var19 = -0.039760098;
                }
            }
        }
    }
    var var20;
    if (input[0] < 27.0) {
        if (input[5] < 5.0) {
            var20 = 0.058791794;
        } else {
            if (input[0] < 24.0) {
                if (input[4] < 14.0) {
                    var20 = 0.054680165;
                } else {
                    var20 = -0.018986555;
                }
            } else {
                if (input[24] < 2.0) {
                    var20 = -0.034246758;
                } else {
                    var20 = 0.046845984;
                }
            }
        }
    } else {
        if (input[5] < 4.0) {
            if (input[0] < 30.0) {
                if (input[8] < 14.0) {
                    var20 = 0.043706037;
                } else {
                    var20 = -0.00017952472;
                }
            } else {
                if (input[8] < 13.0) {
                    var20 = 0.0038408109;
                } else {
                    var20 = -0.02626961;
                }
            }
        } else {
            if (input[24] < 3.0) {
                if (input[6] < 11.0) {
                    var20 = -0.006035403;
                } else {
                    var20 = -0.057817787;
                }
            } else {
                if (input[6] < 19.0) {
                    var20 = 0.026234929;
                } else {
                    var20 = -0.04168614;
                }
            }
        }
    }
    var var21;
    if (input[0] < 27.0) {
        if (input[5] < 13.0) {
            if (input[0] < 24.0) {
                if (input[6] < 21.0) {
                    var21 = 0.059691876;
                } else {
                    var21 = -0.0044093947;
                }
            } else {
                if (input[3] < 20.0) {
                    var21 = -0.003934304;
                } else {
                    var21 = 0.05626421;
                }
            }
        } else {
            if (input[2] < 13.0) {
                var21 = -0.05306214;
            } else {
                var21 = 0.0019017704;
            }
        }
    } else {
        if (input[5] < 4.0) {
            if (input[3] < 10.0) {
                var21 = -0.031713843;
            } else {
                if (input[3] < 18.33) {
                    var21 = 0.012990725;
                } else {
                    var21 = 0.046413034;
                }
            }
        } else {
            if (input[3] < 15.67) {
                if (input[19] < 1.0) {
                    var21 = -0.057888865;
                } else {
                    var21 = 0.012876244;
                }
            } else {
                if (input[6] < 11.0) {
                    var21 = 0.04198068;
                } else {
                    var21 = -0.029150551;
                }
            }
        }
    }
    var var22;
    if (input[0] < 27.0) {
        if (input[4] < 14.0) {
            if (input[3] < 11.0) {
                var22 = -0.05067733;
            } else {
                if (input[0] < 25.0) {
                    var22 = 0.056321736;
                } else {
                    var22 = 0.02326304;
                }
            }
        } else {
            if (input[7] < 27.0) {
                var22 = 0.012014621;
            } else {
                if (input[2] < 12.67) {
                    var22 = -0.05037439;
                } else {
                    var22 = -0.007695084;
                }
            }
        }
    } else {
        if (input[3] < 19.33) {
            if (input[24] < 3.0) {
                if (input[4] < 4.0) {
                    var22 = 0.020543909;
                } else {
                    var22 = -0.05595235;
                }
            } else {
                if (input[3] < 10.67) {
                    var22 = -0.050554372;
                } else {
                    var22 = 0.036384054;
                }
            }
        } else {
            if (input[3] < 25.0) {
                if (input[4] < 9.0) {
                    var22 = 0.025253808;
                } else {
                    var22 = -0.019010361;
                }
            } else {
                var22 = 0.05062544;
            }
        }
    }
    var var23;
    if (input[0] < 27.0) {
        if (input[5] < 6.0) {
            if (input[2] < 7.0) {
                var23 = 0.0012908623;
            } else {
                var23 = 0.0568264;
            }
        } else {
            if (input[2] < 13.33) {
                if (input[0] < 23.0) {
                    var23 = 0.042961325;
                } else {
                    var23 = -0.042601626;
                }
            } else {
                if (input[4] < 14.0) {
                    var23 = 0.0564106;
                } else {
                    var23 = -0.010780695;
                }
            }
        }
    } else {
        if (input[5] < 4.0) {
            if (input[0] < 30.0) {
                if (input[9] < 32.0) {
                    var23 = 0.036989067;
                } else {
                    var23 = -0.010407478;
                }
            } else {
                if (input[6] < 18.0) {
                    var23 = 0.0038402067;
                } else {
                    var23 = -0.016282907;
                }
            }
        } else {
            if (input[21] < 1.0) {
                if (input[2] < 9.67) {
                    var23 = -0.055918228;
                } else {
                    var23 = -0.022791605;
                }
            } else {
                if (input[0] < 30.0) {
                    var23 = 0.053772744;
                } else {
                    var23 = -0.026846651;
                }
            }
        }
    }
    var var24;
    if (input[5] < 5.0) {
        if (input[3] < 10.33) {
            var24 = -0.039094444;
        } else {
            if (input[5] < 4.0) {
                if (input[5] < 1.0) {
                    var24 = 0.058550667;
                } else {
                    var24 = 0.044481624;
                }
            } else {
                if (input[2] < 10.67) {
                    var24 = -0.0031847295;
                } else {
                    var24 = 0.040997546;
                }
            }
        }
    } else {
        if (input[3] < 20.0) {
            if (input[24] < 3.0) {
                if (input[1] < 18.0) {
                    var24 = 0.028578809;
                } else {
                    var24 = -0.053876728;
                }
            } else {
                if (input[3] < 10.67) {
                    var24 = -0.048898023;
                } else {
                    var24 = 0.025969032;
                }
            }
        } else {
            if (input[3] < 25.67) {
                if (input[24] < 2.0) {
                    var24 = -0.018477587;
                } else {
                    var24 = 0.046956148;
                }
            } else {
                if (input[1] < 21.0) {
                    var24 = 0.014541074;
                } else {
                    var24 = 0.057263542;
                }
            }
        }
    }
    var var25;
    if (input[0] < 27.0) {
        if (input[4] < 14.0) {
            if (input[3] < 19.33) {
                if (input[0] < 24.0) {
                    var25 = 0.05585679;
                } else {
                    var25 = -0.003436528;
                }
            } else {
                var25 = 0.056502163;
            }
        } else {
            if (input[6] < 12.0) {
                var25 = -0.0015276741;
            } else {
                if (input[7] < 28.0) {
                    var25 = -0.009154203;
                } else {
                    var25 = -0.052488703;
                }
            }
        }
    } else {
        if (input[3] < 19.33) {
            if (input[19] < 1.0) {
                if (input[4] < 5.0) {
                    var25 = 0.014603029;
                } else {
                    var25 = -0.05379341;
                }
            } else {
                if (input[3] < 8.33) {
                    var25 = -0.026987895;
                } else {
                    var25 = 0.055456825;
                }
            }
        } else {
            if (input[6] < 12.0) {
                var25 = 0.05592956;
            } else {
                if (input[3] < 23.33) {
                    var25 = -0.01657599;
                } else {
                    var25 = 0.0384474;
                }
            }
        }
    }
    var var26;
    if (input[5] < 5.0) {
        if (input[5] < 3.0) {
            if (input[9] < 32.0) {
                if (input[9] < 6.0) {
                    var26 = 0.011160838;
                } else {
                    var26 = 0.055016287;
                }
            } else {
                if (input[3] < 25.0) {
                    var26 = -0.03428696;
                } else {
                    var26 = 0.02883716;
                }
            }
        } else {
            if (input[2] < 10.67) {
                if (input[6] < 16.0) {
                    var26 = -0.027202964;
                } else {
                    var26 = 0.012524058;
                }
            } else {
                if (input[9] < 30.0) {
                    var26 = 0.010793491;
                } else {
                    var26 = 0.050596632;
                }
            }
        }
    } else {
        if (input[3] < 22.33) {
            if (input[18] < 1.0) {
                if (input[6] < 8.0) {
                    var26 = 0.03603488;
                } else {
                    var26 = -0.051821418;
                }
            } else {
                if (input[3] < 10.67) {
                    var26 = -0.03780502;
                } else {
                    var26 = 0.03409419;
                }
            }
        } else {
            if (input[3] < 25.0) {
                if (input[6] < 17.0) {
                    var26 = 0.025667045;
                } else {
                    var26 = -0.029892946;
                }
            } else {
                if (input[2] < 15.0) {
                    var26 = 0.008154796;
                } else {
                    var26 = 0.055540424;
                }
            }
        }
    }
    var var27;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[6] < 21.0) {
                var27 = 0.055337347;
            } else {
                var27 = -0.005785716;
            }
        } else {
            if (input[3] < 20.0) {
                if (input[8] < 13.0) {
                    var27 = -0.043593176;
                } else {
                    var27 = -0.00034853298;
                }
            } else {
                if (input[6] < 18.0) {
                    var27 = 0.051725116;
                } else {
                    var27 = 0.016392056;
                }
            }
        }
    } else {
        if (input[3] < 19.67) {
            if (input[24] < 3.0) {
                if (input[0] < 28.0) {
                    var27 = -0.030490506;
                } else {
                    var27 = -0.053648233;
                }
            } else {
                if (input[3] < 10.67) {
                    var27 = -0.048020657;
                } else {
                    var27 = 0.025407726;
                }
            }
        } else {
            if (input[3] < 25.67) {
                if (input[24] < 2.0) {
                    var27 = -0.011029835;
                } else {
                    var27 = 0.036671475;
                }
            } else {
                var27 = 0.04672063;
            }
        }
    }
    var var28;
    if (input[0] < 27.0) {
        if (input[5] < 6.0) {
            if (input[5] < 3.0) {
                var28 = 0.055331863;
            } else {
                if (input[0] < 25.0) {
                    var28 = 0.043190997;
                } else {
                    var28 = 0.013808402;
                }
            }
        } else {
            if (input[2] < 14.33) {
                if (input[0] < 22.0) {
                    var28 = 0.04323021;
                } else {
                    var28 = -0.034077708;
                }
            } else {
                if (input[6] < 20.0) {
                    var28 = 0.05347329;
                } else {
                    var28 = -0.000016143837;
                }
            }
        }
    } else {
        if (input[5] < 5.0) {
            if (input[2] < 10.67) {
                if (input[5] < 4.0) {
                    var28 = 0.008501389;
                } else {
                    var28 = -0.031695303;
                }
            } else {
                var28 = 0.042204153;
            }
        } else {
            if (input[24] < 3.0) {
                if (input[2] < 9.67) {
                    var28 = -0.05354027;
                } else {
                    var28 = -0.022852529;
                }
            } else {
                if (input[6] < 19.0) {
                    var28 = 0.025519842;
                } else {
                    var28 = -0.04308662;
                }
            }
        }
    }
    var var29;
    if (input[5] < 5.0) {
        if (input[5] < 3.0) {
            if (input[5] < 1.0) {
                if (input[4] < 0.0) {
                    var29 = 0.009808713;
                } else {
                    var29 = 0.0558046;
                }
            } else {
                if (input[4] < 4.0) {
                    var29 = 0.051186014;
                } else {
                    var29 = 0.024202058;
                }
            }
        } else {
            if (input[2] < 10.67) {
                if (input[2] < 9.67) {
                    var29 = 0.007991771;
                } else {
                    var29 = -0.031948585;
                }
            } else {
                if (input[1] < 24.0) {
                    var29 = 0.009238089;
                } else {
                    var29 = 0.051139813;
                }
            }
        }
    } else {
        if (input[2] < 13.33) {
            if (input[16] < 1.0) {
                if (input[1] < 18.0) {
                    var29 = 0.038589887;
                } else {
                    var29 = -0.04978871;
                }
            } else {
                if (input[2] < 6.67) {
                    var29 = -0.02941364;
                } else {
                    var29 = 0.038286585;
                }
            }
        } else {
            if (input[4] < 15.0) {
                if (input[2] < 19.0) {
                    var29 = 0.021302328;
                } else {
                    var29 = 0.054215636;
                }
            } else {
                var29 = -0.040033326;
            }
        }
    }
    var var30;
    if (input[0] < 27.0) {
        if (input[2] < 7.0) {
            if (input[4] < 9.0) {
                var30 = 0.0026200558;
            } else {
                var30 = -0.053241562;
            }
        } else {
            if (input[2] < 15.0) {
                if (input[4] < 6.0) {
                    var30 = 0.048286248;
                } else {
                    var30 = 0.003718216;
                }
            } else {
                var30 = 0.053691115;
            }
        }
    } else {
        if (input[3] < 15.0) {
            if (input[23] < 1.0) {
                if (input[4] < 5.0) {
                    var30 = 0.02403984;
                } else {
                    var30 = -0.05247363;
                }
            } else {
                if (input[3] < 10.67) {
                    var30 = -0.042260926;
                } else {
                    var30 = 0.050875425;
                }
            }
        } else {
            if (input[6] < 12.0) {
                if (input[2] < 10.0) {
                    var30 = -0.0107600335;
                } else {
                    var30 = 0.048785772;
                }
            } else {
                if (input[3] < 23.33) {
                    var30 = -0.022616323;
                } else {
                    var30 = 0.0343593;
                }
            }
        }
    }
    var var31;
    if (input[0] < 27.0) {
        if (input[4] < 14.0) {
            if (input[0] < 25.0) {
                if (input[3] < 11.0) {
                    var31 = -0.028451875;
                } else {
                    var31 = 0.05085649;
                }
            } else {
                if (input[3] < 20.0) {
                    var31 = -0.0070546293;
                } else {
                    var31 = 0.048176594;
                }
            }
        } else {
            if (input[5] < 10.0) {
                var31 = -0.001648706;
            } else {
                var31 = -0.04631166;
            }
        }
    } else {
        if (input[3] < 19.33) {
            if (input[5] < 3.0) {
                if (input[8] < 10.0) {
                    var31 = -0.021643583;
                } else {
                    var31 = 0.03256325;
                }
            } else {
                if (input[21] < 1.0) {
                    var31 = -0.05054714;
                } else {
                    var31 = 0.028226605;
                }
            }
        } else {
            if (input[5] < 6.0) {
                if (input[8] < 7.0) {
                    var31 = 0.015279303;
                } else {
                    var31 = 0.05408136;
                }
            } else {
                if (input[24] < 2.0) {
                    var31 = -0.018128527;
                } else {
                    var31 = 0.03684496;
                }
            }
        }
    }
    var var32;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[6] < 21.0) {
                if (input[4] < 14.0) {
                    var32 = 0.053513642;
                } else {
                    var32 = -0.001398708;
                }
            } else {
                var32 = -0.020836515;
            }
        } else {
            if (input[3] < 20.0) {
                if (input[4] < 12.0) {
                    var32 = 0.00949021;
                } else {
                    var32 = -0.044395573;
                }
            } else {
                if (input[1] < 24.0) {
                    var32 = 0.01555826;
                } else {
                    var32 = 0.0522695;
                }
            }
        }
    } else {
        if (input[3] < 15.0) {
            if (input[4] < 7.0) {
                if (input[4] < 4.0) {
                    var32 = 0.027387753;
                } else {
                    var32 = -0.009673945;
                }
            } else {
                if (input[19] < 1.0) {
                    var32 = -0.051491596;
                } else {
                    var32 = 0.016175484;
                }
            }
        } else {
            if (input[0] < 29.0) {
                if (input[10] < 5.0) {
                    var32 = 0.038948976;
                } else {
                    var32 = -0.005868566;
                }
            } else {
                if (input[3] < 20.67) {
                    var32 = -0.03966018;
                } else {
                    var32 = 0.008272515;
                }
            }
        }
    }
    var var33;
    if (input[5] < 6.0) {
        if (input[5] < 3.0) {
            if (input[5] < 1.0) {
                if (input[6] < 21.0) {
                    var33 = 0.053686928;
                } else {
                    var33 = 0.00799855;
                }
            } else {
                if (input[4] < 4.0) {
                    var33 = 0.04891625;
                } else {
                    var33 = 0.021853419;
                }
            }
        } else {
            if (input[3] < 17.0) {
                if (input[6] < 18.0) {
                    var33 = -0.038050484;
                } else {
                    var33 = 0.0050445586;
                }
            } else {
                if (input[11] < 4.0) {
                    var33 = 0.010854753;
                } else {
                    var33 = 0.042868424;
                }
            }
        }
    } else {
        if (input[3] < 24.33) {
            if (input[24] < 3.0) {
                if (input[6] < 11.0) {
                    var33 = 0.010725214;
                } else {
                    var33 = -0.04853886;
                }
            } else {
                if (input[3] < 10.67) {
                    var33 = -0.042679187;
                } else {
                    var33 = 0.031784013;
                }
            }
        } else {
            if (input[3] < 25.67) {
                if (input[6] < 15.0) {
                    var33 = 0.026496217;
                } else {
                    var33 = -0.012421685;
                }
            } else {
                var33 = 0.05361095;
            }
        }
    }
    var var34;
    if (input[5] < 5.0) {
        if (input[3] < 10.33) {
            var34 = -0.0340454;
        } else {
            if (input[5] < 1.0) {
                var34 = 0.053087592;
            } else {
                if (input[1] < 25.0) {
                    var34 = 0.008688398;
                } else {
                    var34 = 0.038954858;
                }
            }
        }
    } else {
        if (input[3] < 19.67) {
            if (input[24] < 4.0) {
                if (input[1] < 15.0) {
                    var34 = 0.045114245;
                } else {
                    var34 = -0.046687122;
                }
            } else {
                if (input[3] < 9.33) {
                    var34 = -0.02619272;
                } else {
                    var34 = 0.019988572;
                }
            }
        } else {
            if (input[4] < 14.0) {
                if (input[3] < 25.67) {
                    var34 = 0.013342857;
                } else {
                    var34 = 0.051624555;
                }
            } else {
                var34 = -0.04616072;
            }
        }
    }
    var var35;
    if (input[5] < 6.0) {
        if (input[5] < 3.0) {
            if (input[9] < 32.0) {
                if (input[5] < 1.0) {
                    var35 = 0.05469964;
                } else {
                    var35 = 0.03608433;
                }
            } else {
                if (input[4] < 5.0) {
                    var35 = 0.021720253;
                } else {
                    var35 = -0.023614677;
                }
            }
        } else {
            if (input[3] < 10.33) {
                var35 = -0.039984297;
            } else {
                if (input[3] < 17.33) {
                    var35 = 0.007531367;
                } else {
                    var35 = 0.037010796;
                }
            }
        }
    } else {
        if (input[3] < 25.0) {
            if (input[24] < 3.0) {
                if (input[6] < 12.0) {
                    var35 = 0.00010604917;
                } else {
                    var35 = -0.047622174;
                }
            } else {
                if (input[3] < 10.67) {
                    var35 = -0.041891392;
                } else {
                    var35 = 0.029501146;
                }
            }
        } else {
            if (input[3] < 25.67) {
                var35 = 0.0050576883;
            } else {
                var35 = 0.052352883;
            }
        }
    }
    var var36;
    if (input[0] < 27.0) {
        if (input[5] < 6.0) {
            if (input[0] < 25.0) {
                var36 = 0.051824074;
            } else {
                if (input[11] < 5.0) {
                    var36 = 0.006065845;
                } else {
                    var36 = 0.03822846;
                }
            }
        } else {
            if (input[2] < 14.67) {
                if (input[18] < 1.0) {
                    var36 = -0.027418217;
                } else {
                    var36 = 0.042834815;
                }
            } else {
                if (input[3] < 23.33) {
                    var36 = 0.013585455;
                } else {
                    var36 = 0.05033064;
                }
            }
        }
    } else {
        if (input[3] < 15.0) {
            if (input[19] < 1.0) {
                if (input[4] < 4.0) {
                    var36 = 0.032524645;
                } else {
                    var36 = -0.049573522;
                }
            } else {
                if (input[3] < 8.33) {
                    var36 = -0.021237742;
                } else {
                    var36 = 0.05223743;
                }
            }
        } else {
            if (input[7] < 25.0) {
                if (input[2] < 14.0) {
                    var36 = 0.05690512;
                } else {
                    var36 = 0.009743061;
                }
            } else {
                if (input[3] < 25.67) {
                    var36 = -0.01862621;
                } else {
                    var36 = 0.039328143;
                }
            }
        }
    }
    var var37;
    if (input[0] < 28.0) {
        if (input[0] < 24.0) {
            if (input[6] < 21.0) {
                if (input[4] < 14.0) {
                    var37 = 0.05217237;
                } else {
                    var37 = -0.0032462876;
                }
            } else {
                var37 = -0.007954159;
            }
        } else {
            if (input[3] < 16.67) {
                if (input[4] < 10.0) {
                    var37 = 0.020142565;
                } else {
                    var37 = -0.037112072;
                }
            } else {
                if (input[4] < 15.0) {
                    var37 = 0.040218756;
                } else {
                    var37 = -0.029295562;
                }
            }
        }
    } else {
        if (input[24] < 3.0) {
            if (input[4] < 3.0) {
                var37 = 0.032119673;
            } else {
                if (input[6] < 8.0) {
                    var37 = 0.044057112;
                } else {
                    var37 = -0.047985237;
                }
            }
        } else {
            if (input[6] < 20.0) {
                if (input[3] < 10.67) {
                    var37 = -0.030491715;
                } else {
                    var37 = 0.035111222;
                }
            } else {
                var37 = -0.041405357;
            }
        }
    }
    var var38;
    if (input[0] < 27.0) {
        if (input[0] < 24.0) {
            if (input[6] < 21.0) {
                if (input[4] < 14.0) {
                    var38 = 0.05228699;
                } else {
                    var38 = -0.0031829104;
                }
            } else {
                var38 = -0.0072536157;
            }
        } else {
            if (input[2] < 12.33) {
                if (input[4] < 5.0) {
                    var38 = 0.042722475;
                } else {
                    var38 = -0.018788416;
                }
            } else {
                if (input[4] < 14.0) {
                    var38 = 0.04377524;
                } else {
                    var38 = -0.014667167;
                }
            }
        }
    } else {
        if (input[2] < 10.33) {
            if (input[24] < 3.0) {
                if (input[4] < 4.0) {
                    var38 = 0.025393412;
                } else {
                    var38 = -0.047548875;
                }
            } else {
                if (input[8] < 14.0) {
                    var38 = 0.02511161;
                } else {
                    var38 = -0.039703682;
                }
            }
        } else {
            if (input[6] < 12.0) {
                if (input[2] < 12.33) {
                    var38 = 0.0067833075;
                } else {
                    var38 = 0.04663801;
                }
            } else {
                if (input[0] < 29.0) {
                    var38 = 0.003921622;
                } else {
                    var38 = -0.028916916;
                }
            }
        }
    }
    var var39;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[9] < 32.0) {
                if (input[5] < 0.0) {
                    var39 = 0.009667681;
                } else {
                    var39 = 0.05195802;
                }
            } else {
                var39 = 0.0008281958;
            }
        } else {
            if (input[9] < 32.0) {
                if (input[24] < 1.0) {
                    var39 = -0.013390874;
                } else {
                    var39 = 0.03016389;
                }
            } else {
                var39 = -0.026458243;
            }
        }
    } else {
        if (input[6] < 12.0) {
            if (input[5] < 13.0) {
                if (input[5] < 7.0) {
                    var39 = -0.005445156;
                } else {
                    var39 = 0.04697868;
                }
            } else {
                var39 = -0.029297655;
            }
        } else {
            if (input[24] < 2.0) {
                if (input[1] < 18.0) {
                    var39 = 0.033157147;
                } else {
                    var39 = -0.04475632;
                }
            } else {
                if (input[6] < 21.0) {
                    var39 = 0.018933078;
                } else {
                    var39 = -0.04079335;
                }
            }
        }
    }
    var var40;
    if (input[0] < 28.0) {
        if (input[0] < 23.0) {
            var40 = 0.052269924;
        } else {
            if (input[3] < 20.0) {
                if (input[3] < 10.67) {
                    var40 = -0.04471588;
                } else {
                    var40 = 0.00079531607;
                }
            } else {
                if (input[7] < 26.0) {
                    var40 = 0.05090353;
                } else {
                    var40 = 0.023022525;
                }
            }
        }
    } else {
        if (input[24] < 3.0) {
            if (input[3] < 17.0) {
                if (input[23] < 1.0) {
                    var40 = -0.047891725;
                } else {
                    var40 = -0.0020121017;
                }
            } else {
                if (input[8] < 7.0) {
                    var40 = 0.022467872;
                } else {
                    var40 = -0.020752354;
                }
            }
        } else {
            if (input[3] < 10.67) {
                var40 = -0.040328912;
            } else {
                if (input[7] < 29.0) {
                    var40 = 0.037959196;
                } else {
                    var40 = -0.013114722;
                }
            }
        }
    }
    var var41;
    if (input[0] < 26.0) {
        if (input[4] < 14.0) {
            if (input[0] < 23.0) {
                var41 = 0.052047838;
            } else {
                if (input[4] < 6.0) {
                    var41 = 0.04120792;
                } else {
                    var41 = 0.013130789;
                }
            }
        } else {
            if (input[0] < 24.0) {
                var41 = -0.0030868475;
            } else {
                var41 = -0.03955113;
            }
        }
    } else {
        if (input[2] < 10.0) {
            if (input[4] < 9.0) {
                if (input[0] < 28.0) {
                    var41 = 0.019557012;
                } else {
                    var41 = -0.021644637;
                }
            } else {
                if (input[24] < 3.0) {
                    var41 = -0.046303116;
                } else {
                    var41 = 0.0049616517;
                }
            }
        } else {
            if (input[24] < 2.0) {
                if (input[2] < 16.33) {
                    var41 = -0.016524067;
                } else {
                    var41 = 0.031068876;
                }
            } else {
                if (input[2] < 18.33) {
                    var41 = 0.03971513;
                } else {
                    var41 = 0.005493894;
                }
            }
        }
    }
    var var42;
    if (input[0] < 28.0) {
        if (input[5] < 6.0) {
            if (input[1] < 22.0) {
                if (input[1] < 19.0) {
                    var42 = 0.039524052;
                } else {
                    var42 = -0.017587975;
                }
            } else {
                if (input[2] < 6.67) {
                    var42 = -0.005728635;
                } else {
                    var42 = 0.049170583;
                }
            }
        } else {
            if (input[2] < 15.0) {
                if (input[0] < 22.0) {
                    var42 = 0.04380983;
                } else {
                    var42 = -0.02386049;
                }
            } else {
                if (input[6] < 20.0) {
                    var42 = 0.04747456;
                } else {
                    var42 = -0.0060138484;
                }
            }
        }
    } else {
        if (input[19] < 1.0) {
            if (input[5] < 5.0) {
                if (input[2] < 10.67) {
                    var42 = -0.012504595;
                } else {
                    var42 = 0.0360366;
                }
            } else {
                if (input[21] < 1.0) {
                    var42 = -0.046698082;
                } else {
                    var42 = 0.01840656;
                }
            }
        } else {
            if (input[6] < 19.0) {
                var42 = 0.052381635;
            } else {
                var42 = -0.017819168;
            }
        }
    }
    var var43;
    if (input[0] < 28.0) {
        if (input[3] < 11.0) {
            var43 = -0.043028515;
        } else {
            if (input[0] < 23.0) {
                var43 = 0.051444896;
            } else {
                if (input[3] < 20.0) {
                    var43 = 0.00129416;
                } else {
                    var43 = 0.035627037;
                }
            }
        }
    } else {
        if (input[3] < 15.0) {
            if (input[21] < 1.0) {
                if (input[19] < 1.0) {
                    var43 = -0.046674605;
                } else {
                    var43 = 0.025761126;
                }
            } else {
                var43 = 0.034838058;
            }
        } else {
            if (input[0] < 30.0) {
                if (input[7] < 26.0) {
                    var43 = 0.035328712;
                } else {
                    var43 = -0.005074715;
                }
            } else {
                if (input[8] < 8.0) {
                    var43 = 0.018396575;
                } else {
                    var43 = -0.04348271;
                }
            }
        }
    }
    var var44;
    if (input[0] < 28.0) {
        if (input[0] < 23.0) {
            var44 = 0.05032385;
        } else {
            if (input[2] < 7.0) {
                if (input[1] < 24.0) {
                    var44 = 0.0073378654;
                } else {
                    var44 = -0.040292997;
                }
            } else {
                if (input[24] < 2.0) {
                    var44 = 0.0067604356;
                } else {
                    var44 = 0.04737563;
                }
            }
        }
    } else {
        if (input[24] < 3.0) {
            if (input[2] < 9.67) {
                if (input[1] < 20.0) {
                    var44 = 0.0138037475;
                } else {
                    var44 = -0.04628314;
                }
            } else {
                if (input[8] < 7.0) {
                    var44 = 0.02446782;
                } else {
                    var44 = -0.02047368;
                }
            }
        } else {
            if (input[6] < 20.0) {
                if (input[2] < 7.0) {
                    var44 = -0.016409397;
                } else {
                    var44 = 0.039194662;
                }
            } else {
                var44 = -0.039689925;
            }
        }
    }
    var var45;
    if (input[5] < 6.0) {
        if (input[0] < 28.0) {
            if (input[5] < 3.0) {
                if (input[0] < 26.0) {
                    var45 = 0.0502122;
                } else {
                    var45 = 0.029135576;
                }
            } else {
                if (input[3] < 17.0) {
                    var45 = 0.014228515;
                } else {
                    var45 = 0.036618803;
                }
            }
        } else {
            if (input[3] < 18.33) {
                if (input[4] < 7.0) {
                    var45 = 0.005496494;
                } else {
                    var45 = -0.03539261;
                }
            } else {
                var45 = 0.035090774;
            }
        }
    } else {
        if (input[3] < 25.0) {
            if (input[16] < 1.0) {
                if (input[0] < 22.0) {
                    var45 = 0.042685676;
                } else {
                    var45 = -0.04152487;
                }
            } else {
                if (input[3] < 11.0) {
                    var45 = -0.031024227;
                } else {
                    var45 = 0.035550304;
                }
            }
        } else {
            if (input[6] < 20.0) {
                var45 = 0.047695994;
            } else {
                var45 = -0.001575952;
            }
        }
    }
    var var46;
    if (input[0] < 28.0) {
        if (input[2] < 15.0) {
            if (input[2] < 7.0) {
                if (input[4] < 10.0) {
                    var46 = 0.0029301685;
                } else {
                    var46 = -0.042842116;
                }
            } else {
                if (input[4] < 16.0) {
                    var46 = 0.018387824;
                } else {
                    var46 = -0.040491242;
                }
            }
        } else {
            if (input[0] < 27.0) {
                var46 = 0.05004394;
            } else {
                if (input[6] < 17.0) {
                    var46 = 0.027556812;
                } else {
                    var46 = -0.01929115;
                }
            }
        }
    } else {
        if (input[24] < 3.0) {
            if (input[4] < 3.0) {
                if (input[2] < 7.33) {
                    var46 = 0.044736765;
                } else {
                    var46 = 0.0043435586;
                }
            } else {
                if (input[2] < 11.33) {
                    var46 = -0.044630285;
                } else {
                    var46 = -0.007217359;
                }
            }
        } else {
            if (input[6] < 19.0) {
                if (input[7] < 29.0) {
                    var46 = 0.041156646;
                } else {
                    var46 = -0.0147737935;
                }
            } else {
                if (input[23] < 1.0) {
                    var46 = -0.040401418;
                } else {
                    var46 = 0.0001143685;
                }
            }
        }
    }
    var var47;
    if (input[0] < 27.0) {
        if (input[5] < 3.0) {
            var47 = 0.047841232;
        } else {
            if (input[2] < 14.33) {
                if (input[0] < 22.0) {
                    var47 = 0.03761378;
                } else {
                    var47 = -0.01718166;
                }
            } else {
                if (input[3] < 23.33) {
                    var47 = 0.011299132;
                } else {
                    var47 = 0.04513232;
                }
            }
        }
    } else {
        if (input[3] < 19.33) {
            if (input[19] < 1.0) {
                if (input[0] < 30.0) {
                    var47 = -0.031457555;
                } else {
                    var47 = -0.05068152;
                }
            } else {
                if (input[8] < 14.0) {
                    var47 = 0.058901794;
                } else {
                    var47 = -0.015347629;
                }
            }
        } else {
            if (input[4] < 15.0) {
                if (input[2] < 14.33) {
                    var47 = 0.034403108;
                } else {
                    var47 = 0.0077348226;
                }
            } else {
                if (input[3] < 20.67) {
                    var47 = -0.003541147;
                } else {
                    var47 = -0.023485314;
                }
            }
        }
    }
    var var48;
    if (input[3] < 19.33) {
        if (input[4] < 5.0) {
            if (input[3] < 13.0) {
                if (input[3] < 10.33) {
                    var48 = -0.029023115;
                } else {
                    var48 = 0.049670093;
                }
            } else {
                if (input[2] < 8.0) {
                    var48 = -0.0022926962;
                } else {
                    var48 = -0.029660186;
                }
            }
        } else {
            if (input[18] < 1.0) {
                if (input[3] < 11.0) {
                    var48 = -0.049116947;
                } else {
                    var48 = -0.02679634;
                }
            } else {
                if (input[3] < 10.67) {
                    var48 = -0.025231767;
                } else {
                    var48 = 0.04812495;
                }
            }
        }
    } else {
        if (input[3] < 25.67) {
            if (input[8] < 10.0) {
                if (input[2] < 14.67) {
                    var48 = 0.041578792;
                } else {
                    var48 = -0.0017901838;
                }
            } else {
                if (input[10] < 4.0) {
                    var48 = 0.033709913;
                } else {
                    var48 = -0.018078133;
                }
            }
        } else {
            var48 = 0.047399785;
        }
    }
    var var49;
    if (input[2] < 10.67) {
        if (input[4] < 9.0) {
            if (input[4] < 4.0) {
                if (input[2] < 8.0) {
                    var49 = 0.046701856;
                } else {
                    var49 = -0.018006746;
                }
            } else {
                if (input[2] < 6.67) {
                    var49 = -0.03420497;
                } else {
                    var49 = 0.0027102265;
                }
            }
        } else {
            if (input[24] < 3.0) {
                if (input[1] < 18.0) {
                    var49 = 0.032480814;
                } else {
                    var49 = -0.041342802;
                }
            } else {
                if (input[2] < 7.0) {
                    var49 = -0.033153083;
                } else {
                    var49 = 0.033111703;
                }
            }
        }
    } else {
        if (input[2] < 17.67) {
            if (input[24] < 2.0) {
                if (input[4] < 12.0) {
                    var49 = 0.013989854;
                } else {
                    var49 = -0.025317563;
                }
            } else {
                if (input[6] < 18.0) {
                    var49 = 0.046009894;
                } else {
                    var49 = 0.012405482;
                }
            }
        } else {
            var49 = 0.050237555;
        }
    }
    var var50;
    if (input[0] < 28.0) {
        if (input[0] < 23.0) {
            var50 = 0.048394874;
        } else {
            if (input[4] < 16.0) {
                if (input[2] < 6.0) {
                    var50 = -0.039227474;
                } else {
                    var50 = 0.01709329;
                }
            } else {
                var50 = -0.044898346;
            }
        }
    } else {
        if (input[2] < 11.33) {
            if (input[21] < 1.0) {
                if (input[23] < 1.0) {
                    var50 = -0.043957815;
                } else {
                    var50 = 0.01673982;
                }
            } else {
                if (input[6] < 17.0) {
                    var50 = -0.014609756;
                } else {
                    var50 = 0.0433487;
                }
            }
        } else {
            if (input[4] < 13.0) {
                if (input[0] < 29.0) {
                    var50 = 0.04150554;
                } else {
                    var50 = -0.0010764267;
                }
            } else {
                if (input[6] < 10.0) {
                    var50 = 0.026304075;
                } else {
                    var50 = -0.0244124;
                }
            }
        }
    }
    var var51;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[9] < 32.0) {
                if (input[5] < 0.0) {
                    var51 = 0.0055087847;
                } else {
                    var51 = 0.049045134;
                }
            } else {
                var51 = 0.00014657482;
            }
        } else {
            if (input[3] < 10.33) {
                var51 = -0.022927051;
            } else {
                if (input[4] < 4.0) {
                    var51 = 0.036723234;
                } else {
                    var51 = 0.015994066;
                }
            }
        }
    } else {
        if (input[3] < 15.67) {
            if (input[23] < 1.0) {
                if (input[5] < 13.0) {
                    var51 = -0.030557571;
                } else {
                    var51 = -0.048105925;
                }
            } else {
                if (input[3] < 10.67) {
                    var51 = -0.029764215;
                } else {
                    var51 = 0.04139726;
                }
            }
        } else {
            if (input[6] < 14.0) {
                if (input[5] < 13.0) {
                    var51 = 0.044610023;
                } else {
                    var51 = -0.008735258;
                }
            } else {
                if (input[3] < 25.67) {
                    var51 = -0.015837291;
                } else {
                    var51 = 0.035967257;
                }
            }
        }
    }
    var var52;
    if (input[3] < 24.33) {
        if (input[3] < 11.0) {
            if (input[2] < 7.0) {
                var52 = -0.04864224;
            } else {
                if (input[3] < 8.67) {
                    var52 = 0.0077133686;
                } else {
                    var52 = -0.03122185;
                }
            }
        } else {
            if (input[18] < 1.0) {
                if (input[6] < 8.0) {
                    var52 = 0.046546645;
                } else {
                    var52 = -0.015515654;
                }
            } else {
                if (input[6] < 20.0) {
                    var52 = 0.04749338;
                } else {
                    var52 = 0.0004462678;
                }
            }
        }
    } else {
        if (input[9] < 23.0) {
            if (input[1] < 18.0) {
                var52 = 0.029440327;
            } else {
                var52 = -0.021387804;
            }
        } else {
            var52 = 0.04710376;
        }
    }
    var var53;
    if (input[0] < 28.0) {
        if (input[0] < 23.0) {
            if (input[24] < 1.0) {
                var53 = 0.01385137;
            } else {
                var53 = 0.04901057;
            }
        } else {
            if (input[3] < 11.0) {
                if (input[2] < 7.0) {
                    var53 = -0.04351381;
                } else {
                    var53 = -0.003181544;
                }
            } else {
                if (input[24] < 2.0) {
                    var53 = 0.006693452;
                } else {
                    var53 = 0.042863645;
                }
            }
        }
    } else {
        if (input[24] < 3.0) {
            if (input[3] < 15.0) {
                if (input[23] < 1.0) {
                    var53 = -0.0433218;
                } else {
                    var53 = 0.014260267;
                }
            } else {
                if (input[24] < 1.0) {
                    var53 = -0.036585867;
                } else {
                    var53 = 0.0054163355;
                }
            }
        } else {
            if (input[6] < 19.0) {
                if (input[3] < 10.67) {
                    var53 = -0.02130579;
                } else {
                    var53 = 0.042796772;
                }
            } else {
                if (input[6] < 22.0) {
                    var53 = -0.0038930036;
                } else {
                    var53 = -0.035950053;
                }
            }
        }
    }
    var var54;
    if (input[0] < 28.0) {
        if (input[5] < 6.0) {
            if (input[0] < 25.0) {
                if (input[5] < 5.0) {
                    var54 = 0.046659715;
                } else {
                    var54 = 0.009138879;
                }
            } else {
                if (input[9] < 30.0) {
                    var54 = -0.0057623396;
                } else {
                    var54 = 0.02885343;
                }
            }
        } else {
            if (input[3] < 24.33) {
                if (input[7] < 26.0) {
                    var54 = 0.03110762;
                } else {
                    var54 = -0.021526216;
                }
            } else {
                var54 = 0.044707518;
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[0] < 30.0) {
                if (input[3] < 11.0) {
                    var54 = -0.045425747;
                } else {
                    var54 = 0.0005181582;
                }
            } else {
                if (input[2] < 11.33) {
                    var54 = -0.047419097;
                } else {
                    var54 = 0.0134524405;
                }
            }
        } else {
            if (input[2] < 1.0) {
                var54 = -0.012522282;
            } else {
                if (input[2] < 12.33) {
                    var54 = -0.04987496;
                } else {
                    var54 = -0.012954505;
                }
            }
        }
    }
    var var55;
    if (input[5] < 6.0) {
        if (input[0] < 28.0) {
            if (input[0] < 25.0) {
                if (input[6] < 19.0) {
                    var55 = 0.04706281;
                } else {
                    var55 = 0.00022033174;
                }
            } else {
                if (input[4] < 6.0) {
                    var55 = 0.013364601;
                } else {
                    var55 = 0.036546346;
                }
            }
        } else {
            if (input[5] < 5.0) {
                if (input[9] < 32.0) {
                    var55 = 0.021106647;
                } else {
                    var55 = -0.02213348;
                }
            } else {
                var55 = -0.030531202;
            }
        }
    } else {
        if (input[3] < 15.67) {
            if (input[0] < 24.0) {
                if (input[2] < 7.33) {
                    var55 = 0.035451572;
                } else {
                    var55 = 0.0013253802;
                }
            } else {
                if (input[23] < 1.0) {
                    var55 = -0.039192073;
                } else {
                    var55 = 0.011293144;
                }
            }
        } else {
            if (input[3] < 25.67) {
                if (input[6] < 14.0) {
                    var55 = 0.023151198;
                } else {
                    var55 = -0.018065387;
                }
            } else {
                if (input[2] < 15.67) {
                    var55 = 0.004460923;
                } else {
                    var55 = 0.045915496;
                }
            }
        }
    }
    var var56;
    if (input[0] < 28.0) {
        if (input[3] < 11.0) {
            if (input[3] < 10.0) {
                var56 = -0.044453636;
            } else {
                if (input[8] < 14.0) {
                    var56 = -0.025823215;
                } else {
                    var56 = 0.009752422;
                }
            }
        } else {
            if (input[0] < 23.0) {
                var56 = 0.04820428;
            } else {
                if (input[4] < 15.0) {
                    var56 = 0.017234234;
                } else {
                    var56 = -0.031512793;
                }
            }
        }
    } else {
        if (input[19] < 1.0) {
            if (input[3] < 15.0) {
                if (input[4] < 7.0) {
                    var56 = 0.008361781;
                } else {
                    var56 = -0.041844007;
                }
            } else {
                if (input[0] < 29.0) {
                    var56 = 0.0107292365;
                } else {
                    var56 = -0.016170455;
                }
            }
        } else {
            if (input[6] < 19.0) {
                var56 = 0.054545738;
            } else {
                var56 = -0.01393333;
            }
        }
    }
    var var57;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[9] < 32.0) {
                if (input[1] < 21.0) {
                    var57 = 0.019978372;
                } else {
                    var57 = 0.049743693;
                }
            } else {
                var57 = 0.0006415575;
            }
        } else {
            if (input[1] < 24.0) {
                if (input[1] < 17.0) {
                    var57 = 0.025182853;
                } else {
                    var57 = -0.032608014;
                }
            } else {
                if (input[0] < 29.0) {
                    var57 = 0.029881218;
                } else {
                    var57 = -0.015820818;
                }
            }
        }
    } else {
        if (input[3] < 25.0) {
            if (input[24] < 2.0) {
                if (input[0] < 22.0) {
                    var57 = 0.037356254;
                } else {
                    var57 = -0.03798421;
                }
            } else {
                if (input[7] < 29.0) {
                    var57 = 0.029150758;
                } else {
                    var57 = -0.024120368;
                }
            }
        } else {
            var57 = 0.044020254;
        }
    }
    var var58;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            var58 = 0.04579721;
        } else {
            if (input[3] < 10.33) {
                var58 = -0.021500846;
            } else {
                if (input[24] < 2.0) {
                    var58 = 0.012589306;
                } else {
                    var58 = 0.043504894;
                }
            }
        }
    } else {
        if (input[3] < 25.67) {
            if (input[24] < 3.0) {
                if (input[6] < 8.0) {
                    var58 = 0.047634143;
                } else {
                    var58 = -0.036118977;
                }
            } else {
                if (input[6] < 20.0) {
                    var58 = 0.029046927;
                } else {
                    var58 = -0.026712134;
                }
            }
        } else {
            if (input[6] < 19.0) {
                var58 = 0.044824358;
            } else {
                var58 = 0.0051272637;
            }
        }
    }
    var var59;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[6] < 19.0) {
                var59 = 0.046181932;
            } else {
                var59 = 0.009377594;
            }
        } else {
            if (input[2] < 18.67) {
                if (input[6] < 17.0) {
                    var59 = -0.0061861156;
                } else {
                    var59 = 0.018408967;
                }
            } else {
                var59 = 0.039365005;
            }
        }
    } else {
        if (input[24] < 2.0) {
            if (input[2] < 10.33) {
                if (input[7] < 23.0) {
                    var59 = 0.0153442;
                } else {
                    var59 = -0.038450114;
                }
            } else {
                if (input[7] < 26.0) {
                    var59 = 0.03364488;
                } else {
                    var59 = -0.012951295;
                }
            }
        } else {
            if (input[2] < 6.67) {
                if (input[19] < 1.0) {
                    var59 = -0.03692646;
                } else {
                    var59 = -0.001295288;
                }
            } else {
                if (input[6] < 20.0) {
                    var59 = 0.041437037;
                } else {
                    var59 = -0.0139144985;
                }
            }
        }
    }
    var var60;
    if (input[0] < 28.0) {
        if (input[0] < 23.0) {
            if (input[24] < 1.0) {
                var60 = 0.009450677;
            } else {
                var60 = 0.048692185;
            }
        } else {
            if (input[24] < 2.0) {
                if (input[4] < 4.0) {
                    var60 = 0.032613963;
                } else {
                    var60 = -0.008357978;
                }
            } else {
                if (input[3] < 13.0) {
                    var60 = -0.0058478466;
                } else {
                    var60 = 0.04628348;
                }
            }
        }
    } else {
        if (input[21] < 1.0) {
            if (input[3] < 17.0) {
                if (input[23] < 1.0) {
                    var60 = -0.03997734;
                } else {
                    var60 = 0.014710407;
                }
            } else {
                if (input[7] < 26.0) {
                    var60 = 0.039253205;
                } else {
                    var60 = -0.011941318;
                }
            }
        } else {
            if (input[7] < 29.0) {
                if (input[24] < 6.0) {
                    var60 = 0.060112275;
                } else {
                    var60 = 0.009488393;
                }
            } else {
                var60 = 0.003473866;
            }
        }
    }
    var var61;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[6] < 20.0) {
                var61 = 0.045945182;
            } else {
                var61 = 0.0053539868;
            }
        } else {
            if (input[0] < 25.0) {
                if (input[5] < 5.0) {
                    var61 = 0.036628585;
                } else {
                    var61 = -0.006588099;
                }
            } else {
                if (input[3] < 17.33) {
                    var61 = -0.004994213;
                } else {
                    var61 = 0.024163803;
                }
            }
        }
    } else {
        if (input[3] < 25.0) {
            if (input[24] < 2.0) {
                if (input[0] < 22.0) {
                    var61 = 0.03174297;
                } else {
                    var61 = -0.036188226;
                }
            } else {
                if (input[6] < 19.0) {
                    var61 = 0.023337826;
                } else {
                    var61 = -0.03331534;
                }
            }
        } else {
            var61 = 0.04409257;
        }
    }
    var var62;
    if (input[0] < 28.0) {
        if (input[0] < 23.0) {
            if (input[24] < 1.0) {
                var62 = 0.0071011283;
            } else {
                var62 = 0.046379644;
            }
        } else {
            if (input[5] < 6.0) {
                if (input[1] < 24.0) {
                    var62 = -0.009659375;
                } else {
                    var62 = 0.030707696;
                }
            } else {
                if (input[2] < 10.33) {
                    var62 = -0.021264367;
                } else {
                    var62 = 0.017828641;
                }
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[2] < 7.0) {
                if (input[19] < 1.0) {
                    var62 = -0.046273757;
                } else {
                    var62 = 0.005791906;
                }
            } else {
                if (input[0] < 30.0) {
                    var62 = 0.008479484;
                } else {
                    var62 = -0.03689219;
                }
            }
        } else {
            if (input[2] < 1.67) {
                if (input[4] < 18.0) {
                    var62 = 0.0072248257;
                } else {
                    var62 = -0.026839828;
                }
            } else {
                var62 = -0.047075946;
            }
        }
    }
    var var63;
    if (input[5] < 4.0) {
        if (input[3] < 10.33) {
            var63 = -0.014671864;
        } else {
            if (input[0] < 30.0) {
                if (input[9] < 31.0) {
                    var63 = 0.012846671;
                } else {
                    var63 = 0.04301718;
                }
            } else {
                var63 = -0.010437716;
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[3] < 11.0) {
                if (input[6] < 13.0) {
                    var63 = -0.008148826;
                } else {
                    var63 = -0.047096428;
                }
            } else {
                if (input[5] < 12.0) {
                    var63 = -0.015277154;
                } else {
                    var63 = 0.019961184;
                }
            }
        } else {
            var63 = -0.04564904;
        }
    }
    var var64;
    if (input[5] < 13.0) {
        if (input[2] < 7.0) {
            if (input[5] < 10.0) {
                if (input[15] < 1.0) {
                    var64 = -0.024295764;
                } else {
                    var64 = 0.01524316;
                }
            } else {
                if (input[1] < 25.0) {
                    var64 = -0.0023577865;
                } else {
                    var64 = -0.048017707;
                }
            }
        } else {
            if (input[2] < 19.0) {
                if (input[4] < 4.0) {
                    var64 = 0.04080444;
                } else {
                    var64 = 0.0010006739;
                }
            } else {
                if (input[9] < 29.0) {
                    var64 = 0.016906295;
                } else {
                    var64 = 0.04792226;
                }
            }
        }
    } else {
        if (input[1] < 22.0) {
            var64 = -0.00675899;
        } else {
            var64 = -0.04530831;
        }
    }
    var var65;
    if (input[0] < 28.0) {
        if (input[5] < 13.0) {
            if (input[0] < 23.0) {
                if (input[24] < 1.0) {
                    var65 = 0.0062061097;
                } else {
                    var65 = 0.047257762;
                }
            } else {
                if (input[24] < 2.0) {
                    var65 = 0.0062503642;
                } else {
                    var65 = 0.04031273;
                }
            }
        } else {
            if (input[7] < 28.0) {
                var65 = 0.0063533816;
            } else {
                var65 = -0.04002882;
            }
        }
    } else {
        if (input[24] < 3.0) {
            if (input[5] < 5.0) {
                if (input[8] < 11.0) {
                    var65 = 0.023724748;
                } else {
                    var65 = -0.0018457844;
                }
            } else {
                if (input[0] < 30.0) {
                    var65 = -0.027699143;
                } else {
                    var65 = -0.04682302;
                }
            }
        } else {
            if (input[4] < 14.0) {
                if (input[8] < 14.0) {
                    var65 = 0.029744705;
                } else {
                    var65 = -0.013833702;
                }
            } else {
                var65 = -0.029160444;
            }
        }
    }
    var var66;
    if (input[0] < 28.0) {
        if (input[0] < 23.0) {
            var66 = 0.0456237;
        } else {
            if (input[5] < 6.0) {
                if (input[5] < 1.0) {
                    var66 = 0.034732666;
                } else {
                    var66 = 0.016019579;
                }
            } else {
                if (input[3] < 13.0) {
                    var66 = -0.026737511;
                } else {
                    var66 = 0.009857104;
                }
            }
        }
    } else {
        if (input[0] < 30.0) {
            if (input[3] < 11.0) {
                if (input[3] < 2.33) {
                    var66 = -0.003684786;
                } else {
                    var66 = -0.04256786;
                }
            } else {
                if (input[5] < 13.0) {
                    var66 = 0.005336382;
                } else {
                    var66 = -0.033884995;
                }
            }
        } else {
            if (input[3] < 19.33) {
                if (input[5] < 4.0) {
                    var66 = 0.0039909477;
                } else {
                    var66 = -0.047420323;
                }
            } else {
                var66 = 0.01471667;
            }
        }
    }
    var var67;
    if (input[0] < 28.0) {
        if (input[5] < 6.0) {
            if (input[5] < 1.0) {
                var67 = 0.04650336;
            } else {
                if (input[4] < 8.0) {
                    var67 = 0.011601119;
                } else {
                    var67 = 0.03929312;
                }
            }
        } else {
            if (input[3] < 24.33) {
                if (input[10] < 3.0) {
                    var67 = 0.052639823;
                } else {
                    var67 = -0.012564562;
                }
            } else {
                if (input[0] < 26.0) {
                    var67 = 0.041575532;
                } else {
                    var67 = 0.009376337;
                }
            }
        }
    } else {
        if (input[3] < 15.0) {
            if (input[21] < 1.0) {
                if (input[4] < 7.0) {
                    var67 = 0.003932814;
                } else {
                    var67 = -0.040443655;
                }
            } else {
                if (input[22] < 1.0) {
                    var67 = 0.03181397;
                } else {
                    var67 = 0.004692202;
                }
            }
        } else {
            if (input[5] < 11.0) {
                if (input[5] < 9.0) {
                    var67 = -0.0029127474;
                } else {
                    var67 = 0.040755764;
                }
            } else {
                if (input[14] < 1.0) {
                    var67 = -0.025171155;
                } else {
                    var67 = 0.015925746;
                }
            }
        }
    }
    var var68;
    if (input[0] < 28.0) {
        if (input[3] < 24.33) {
            if (input[8] < 13.0) {
                if (input[24] < 2.0) {
                    var68 = -0.03138362;
                } else {
                    var68 = 0.033567093;
                }
            } else {
                if (input[2] < 6.0) {
                    var68 = -0.0357986;
                } else {
                    var68 = 0.019630266;
                }
            }
        } else {
            if (input[1] < 22.0) {
                if (input[6] < 12.0) {
                    var68 = 0.03205293;
                } else {
                    var68 = -0.015208073;
                }
            } else {
                var68 = 0.048171524;
            }
        }
    } else {
        if (input[19] < 1.0) {
            if (input[2] < 7.0) {
                if (input[2] < 1.0) {
                    var68 = -0.006813088;
                } else {
                    var68 = -0.045731604;
                }
            } else {
                if (input[0] < 30.0) {
                    var68 = -0.008088976;
                } else {
                    var68 = -0.040124483;
                }
            }
        } else {
            if (input[2] < 6.33) {
                var68 = 0.0068513514;
            } else {
                var68 = 0.046233032;
            }
        }
    }
    var var69;
    if (input[0] < 28.0) {
        if (input[0] < 23.0) {
            if (input[24] < 1.0) {
                var69 = 0.0037798483;
            } else {
                var69 = 0.046204176;
            }
        } else {
            if (input[4] < 15.0) {
                if (input[24] < 2.0) {
                    var69 = 0.002582236;
                } else {
                    var69 = 0.039114404;
                }
            } else {
                if (input[7] < 28.0) {
                    var69 = 0.007504817;
                } else {
                    var69 = -0.041828085;
                }
            }
        }
    } else {
        if (input[0] < 30.0) {
            if (input[2] < 7.0) {
                if (input[6] < 31.0) {
                    var69 = -0.044637334;
                } else {
                    var69 = -0.0018988932;
                }
            } else {
                if (input[4] < 14.0) {
                    var69 = 0.0075034997;
                } else {
                    var69 = -0.028575791;
                }
            }
        } else {
            if (input[8] < 8.0) {
                var69 = 0.024852969;
            } else {
                var69 = -0.047578126;
            }
        }
    }
    var var70;
    if (input[5] < 13.0) {
        if (input[2] < 7.0) {
            if (input[5] < 7.0) {
                if (input[6] < 17.0) {
                    var70 = -0.016902605;
                } else {
                    var70 = 0.011956493;
                }
            } else {
                if (input[7] < 28.0) {
                    var70 = -0.017001832;
                } else {
                    var70 = -0.047865536;
                }
            }
        } else {
            if (input[6] < 12.0) {
                var70 = 0.0439382;
            } else {
                if (input[5] < 3.0) {
                    var70 = 0.029831061;
                } else {
                    var70 = -0.002717142;
                }
            }
        }
    } else {
        if (input[6] < 31.0) {
            if (input[1] < 24.0) {
                if (input[2] < 9.0) {
                    var70 = -0.02311085;
                } else {
                    var70 = 0.013305335;
                }
            } else {
                if (input[8] < 11.0) {
                    var70 = -0.013867243;
                } else {
                    var70 = -0.045740947;
                }
            }
        } else {
            if (input[7] < 30.0) {
                var70 = -0.020886099;
            } else {
                var70 = 0.011950198;
            }
        }
    }
    var var71;
    if (input[0] < 28.0) {
        if (input[0] < 22.0) {
            var71 = 0.047430005;
        } else {
            if (input[5] < 3.0) {
                if (input[9] < 28.0) {
                    var71 = -0.0026471193;
                } else {
                    var71 = 0.030789841;
                }
            } else {
                if (input[6] < 12.0) {
                    var71 = 0.029984599;
                } else {
                    var71 = -0.00899688;
                }
            }
        }
    } else {
        if (input[0] < 30.0) {
            if (input[3] < 11.0) {
                if (input[3] < 3.67) {
                    var71 = -0.0066467486;
                } else {
                    var71 = -0.04134844;
                }
            } else {
                if (input[5] < 13.0) {
                    var71 = 0.005203047;
                } else {
                    var71 = -0.031598974;
                }
            }
        } else {
            if (input[8] < 8.0) {
                var71 = 0.015919594;
            } else {
                if (input[5] < 5.0) {
                    var71 = -0.00572244;
                } else {
                    var71 = -0.04768257;
                }
            }
        }
    }
    var var72;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[9] < 22.0) {
                var72 = 0.005027202;
            } else {
                if (input[6] < 20.0) {
                    var72 = 0.044967182;
                } else {
                    var72 = 0.0051322277;
                }
            }
        } else {
            if (input[24] < 2.0) {
                if (input[3] < 11.33) {
                    var72 = 0.017023701;
                } else {
                    var72 = -0.00516751;
                }
            } else {
                var72 = 0.03752799;
            }
        }
    } else {
        if (input[24] < 2.0) {
            if (input[6] < 8.0) {
                var72 = 0.047711767;
            } else {
                if (input[3] < 24.33) {
                    var72 = -0.030251225;
                } else {
                    var72 = 0.021932036;
                }
            }
        } else {
            if (input[7] < 29.0) {
                if (input[2] < 7.0) {
                    var72 = -0.01963471;
                } else {
                    var72 = 0.04045965;
                }
            } else {
                if (input[5] < 8.0) {
                    var72 = 0.019458031;
                } else {
                    var72 = -0.023533154;
                }
            }
        }
    }
    var var73;
    if (input[5] < 3.0) {
        if (input[9] < 32.0) {
            if (input[1] < 22.0) {
                if (input[1] < 19.0) {
                    var73 = 0.032458562;
                } else {
                    var73 = -0.024938732;
                }
            } else {
                var73 = 0.04136414;
            }
        } else {
            var73 = -0.0022497808;
        }
    } else {
        if (input[6] < 12.0) {
            if (input[2] < 7.0) {
                var73 = -0.0061160466;
            } else {
                if (input[5] < 7.0) {
                    var73 = 0.0037107808;
                } else {
                    var73 = 0.045512807;
                }
            }
        } else {
            if (input[2] < 7.0) {
                if (input[5] < 10.0) {
                    var73 = -0.01230953;
                } else {
                    var73 = -0.044545222;
                }
            } else {
                if (input[24] < 2.0) {
                    var73 = -0.015879894;
                } else {
                    var73 = 0.02111945;
                }
            }
        }
    }
    var var74;
    if (input[0] < 30.0) {
        if (input[3] < 11.0) {
            if (input[2] < 2.0) {
                var74 = 0.005287227;
            } else {
                if (input[6] < 15.0) {
                    var74 = -0.014294452;
                } else {
                    var74 = -0.04478;
                }
            }
        } else {
            if (input[4] < 15.0) {
                if (input[4] < 4.0) {
                    var74 = 0.044037726;
                } else {
                    var74 = 0.011858314;
                }
            } else {
                if (input[7] < 28.0) {
                    var74 = 0.0009133606;
                } else {
                    var74 = -0.032255717;
                }
            }
        }
    } else {
        if (input[8] < 7.0) {
            var74 = 0.02664707;
        } else {
            if (input[4] < 8.0) {
                if (input[8] < 13.0) {
                    var74 = 0.011013198;
                } else {
                    var74 = -0.02701645;
                }
            } else {
                var74 = -0.04808834;
            }
        }
    }
    var var75;
    if (input[5] < 13.0) {
        if (input[3] < 11.0) {
            if (input[15] < 1.0) {
                if (input[3] < 3.33) {
                    var75 = -0.0029463435;
                } else {
                    var75 = -0.04323075;
                }
            } else {
                var75 = -0.0040809154;
            }
        } else {
            if (input[5] < 1.0) {
                if (input[9] < 23.0) {
                    var75 = 0.000938036;
                } else {
                    var75 = 0.043419894;
                }
            } else {
                if (input[24] < 2.0) {
                    var75 = -0.0038105906;
                } else {
                    var75 = 0.03439528;
                }
            }
        }
    } else {
        if (input[3] < 16.0) {
            if (input[8] < 10.0) {
                var75 = -0.004296079;
            } else {
                if (input[3] < 2.0) {
                    var75 = -0.008283148;
                } else {
                    var75 = -0.042044245;
                }
            }
        } else {
            if (input[5] < 15.0) {
                if (input[8] < 11.0) {
                    var75 = 0.013943228;
                } else {
                    var75 = -0.004514487;
                }
            } else {
                if (input[6] < 18.0) {
                    var75 = -0.0035208098;
                } else {
                    var75 = -0.023240207;
                }
            }
        }
    }
    var var76;
    if (input[5] < 13.0) {
        if (input[6] < 12.0) {
            if (input[6] < 8.0) {
                var76 = 0.051810402;
            } else {
                if (input[6] < 10.0) {
                    var76 = 0.00096668646;
                } else {
                    var76 = 0.03740101;
                }
            }
        } else {
            if (input[5] < 3.0) {
                if (input[1] < 22.0) {
                    var76 = -0.010869237;
                } else {
                    var76 = 0.0283972;
                }
            } else {
                if (input[2] < 7.0) {
                    var76 = -0.032792013;
                } else {
                    var76 = -0.0032333978;
                }
            }
        }
    } else {
        if (input[2] < 12.33) {
            if (input[6] < 31.0) {
                if (input[2] < 1.33) {
                    var76 = -0.0053398027;
                } else {
                    var76 = -0.043042045;
                }
            } else {
                if (input[8] < 15.0) {
                    var76 = -0.01784761;
                } else {
                    var76 = 0.0128051145;
                }
            }
        } else {
            if (input[2] < 14.33) {
                var76 = 0.021975838;
            } else {
                var76 = -0.02172307;
            }
        }
    }
    var var77;
    if (input[0] < 28.0) {
        if (input[0] < 22.0) {
            var77 = 0.046894725;
        } else {
            if (input[5] < 1.0) {
                if (input[2] < 23.0) {
                    var77 = 0.044016056;
                } else {
                    var77 = 0.0019434815;
                }
            } else {
                if (input[20] < 1.0) {
                    var77 = -0.0028679022;
                } else {
                    var77 = 0.034963544;
                }
            }
        }
    } else {
        if (input[0] < 30.0) {
            if (input[3] < 11.0) {
                if (input[2] < 2.0) {
                    var77 = 0.00890011;
                } else {
                    var77 = -0.0433661;
                }
            } else {
                if (input[5] < 13.0) {
                    var77 = 0.005820146;
                } else {
                    var77 = -0.032095272;
                }
            }
        } else {
            if (input[5] < 5.0) {
                if (input[3] < 13.67) {
                    var77 = -0.010674324;
                } else {
                    var77 = 0.009919253;
                }
            } else {
                if (input[6] < 33.0) {
                    var77 = -0.04839506;
                } else {
                    var77 = -0.00035680932;
                }
            }
        }
    }
    var var78;
    if (input[0] < 25.0) {
        if (input[6] < 19.0) {
            if (input[5] < 5.0) {
                if (input[9] < 22.0) {
                    var78 = 0.005221413;
                } else {
                    var78 = 0.04426981;
                }
            } else {
                if (input[9] < 31.0) {
                    var78 = -0.025142698;
                } else {
                    var78 = 0.023193885;
                }
            }
        } else {
            if (input[3] < 21.33) {
                var78 = -0.039131995;
            } else {
                var78 = 0.0040530316;
            }
        }
    } else {
        if (input[3] < 15.67) {
            if (input[0] < 30.0) {
                if (input[3] < 11.0) {
                    var78 = -0.033954415;
                } else {
                    var78 = -0.010939206;
                }
            } else {
                if (input[6] < 32.0) {
                    var78 = -0.044112228;
                } else {
                    var78 = -0.004002502;
                }
            }
        } else {
            if (input[6] < 11.0) {
                if (input[9] < 22.0) {
                    var78 = -0.002107237;
                } else {
                    var78 = 0.04165418;
                }
            } else {
                if (input[16] < 1.0) {
                    var78 = -0.0060090204;
                } else {
                    var78 = 0.033878382;
                }
            }
        }
    }
    var var79;
    if (input[2] < 7.0) {
        if (input[3] < 13.33) {
            if (input[2] < 1.67) {
                if (input[7] < 30.0) {
                    var79 = -0.023191193;
                } else {
                    var79 = 0.01537243;
                }
            } else {
                if (input[7] < 28.0) {
                    var79 = -0.016544556;
                } else {
                    var79 = -0.045164414;
                }
            }
        } else {
            if (input[8] < 11.0) {
                var79 = -0.013641377;
            } else {
                if (input[3] < 14.33) {
                    var79 = 0.018894447;
                } else {
                    var79 = 0.000648383;
                }
            }
        }
    } else {
        if (input[2] < 17.67) {
            if (input[24] < 2.0) {
                if (input[1] < 18.0) {
                    var79 = 0.051270045;
                } else {
                    var79 = -0.009742255;
                }
            } else {
                if (input[8] < 14.0) {
                    var79 = 0.032562464;
                } else {
                    var79 = -0.014851168;
                }
            }
        } else {
            if (input[1] < 21.0) {
                if (input[1] < 17.0) {
                    var79 = 0.027078152;
                } else {
                    var79 = -0.010037642;
                }
            } else {
                var79 = 0.045665655;
            }
        }
    }
    var var80;
    if (input[0] < 30.0) {
        if (input[6] < 12.0) {
            if (input[7] < 29.0) {
                var80 = 0.039673965;
            } else {
                var80 = 0.0045230207;
            }
        } else {
            if (input[4] < 16.0) {
                if (input[3] < 11.0) {
                    var80 = -0.029713148;
                } else {
                    var80 = 0.0063935006;
                }
            } else {
                if (input[6] < 28.0) {
                    var80 = -0.041284174;
                } else {
                    var80 = -0.0021798096;
                }
            }
        }
    } else {
        if (input[8] < 7.0) {
            var80 = 0.016210351;
        } else {
            if (input[5] < 5.0) {
                if (input[8] < 13.0) {
                    var80 = 0.014602639;
                } else {
                    var80 = -0.0127081545;
                }
            } else {
                if (input[6] < 32.0) {
                    var80 = -0.04610354;
                } else {
                    var80 = -0.004804546;
                }
            }
        }
    }
    var var81;
    if (input[0] < 28.0) {
        if (input[2] < 17.67) {
            if (input[4] < 16.0) {
                if (input[2] < 6.0) {
                    var81 = -0.031963196;
                } else {
                    var81 = 0.012709628;
                }
            } else {
                var81 = -0.03694001;
            }
        } else {
            var81 = 0.042992447;
        }
    } else {
        if (input[19] < 1.0) {
            if (input[0] < 30.0) {
                if (input[2] < 7.0) {
                    var81 = -0.03719651;
                } else {
                    var81 = -0.008595958;
                }
            } else {
                if (input[2] < 11.33) {
                    var81 = -0.043347254;
                } else {
                    var81 = 0.0050345086;
                }
            }
        } else {
            if (input[7] < 29.0) {
                var81 = 0.046016317;
            } else {
                var81 = 0.0007421863;
            }
        }
    }
    var var82;
    if (input[5] < 13.0) {
        if (input[3] < 11.0) {
            if (input[15] < 1.0) {
                if (input[3] < 3.33) {
                    var82 = -0.0010335764;
                } else {
                    var82 = -0.04406348;
                }
            } else {
                var82 = -0.00005135134;
            }
        } else {
            if (input[0] < 23.0) {
                var82 = 0.04422024;
            } else {
                if (input[0] < 30.0) {
                    var82 = 0.008176765;
                } else {
                    var82 = -0.029011583;
                }
            }
        }
    } else {
        if (input[8] < 10.0) {
            var82 = 0.0034259874;
        } else {
            if (input[1] < 24.0) {
                var82 = -0.000049486447;
            } else {
                if (input[2] < 1.67) {
                    var82 = -0.011060827;
                } else {
                    var82 = -0.041696947;
                }
            }
        }
    }
    var var83;
    if (input[2] < 7.0) {
        if (input[3] < 13.33) {
            if (input[2] < 1.67) {
                if (input[4] < 17.0) {
                    var83 = 0.013992039;
                } else {
                    var83 = -0.020162014;
                }
            } else {
                if (input[15] < 1.0) {
                    var83 = -0.04373796;
                } else {
                    var83 = -0.009817993;
                }
            }
        } else {
            if (input[3] < 14.0) {
                var83 = 0.02219299;
            } else {
                var83 = -0.014698148;
            }
        }
    } else {
        if (input[2] < 19.0) {
            if (input[4] < 4.0) {
                if (input[2] < 7.33) {
                    var83 = 0.042546175;
                } else {
                    var83 = 0.003958249;
                }
            } else {
                if (input[18] < 1.0) {
                    var83 = -0.009897368;
                } else {
                    var83 = 0.029752327;
                }
            }
        } else {
            var83 = 0.04225087;
        }
    }
    var var84;
    if (input[2] < 7.0) {
        if (input[3] < 13.67) {
            if (input[8] < 10.0) {
                var84 = -0.0036562227;
            } else {
                if (input[2] < 1.0) {
                    var84 = -0.0035499048;
                } else {
                    var84 = -0.041656148;
                }
            }
        } else {
            if (input[4] < 10.0) {
                var84 = 0.022065163;
            } else {
                var84 = -0.018035723;
            }
        }
    } else {
        if (input[0] < 30.0) {
            if (input[0] < 22.0) {
                var84 = 0.044990025;
            } else {
                if (input[21] < 1.0) {
                    var84 = 0.0028116705;
                } else {
                    var84 = 0.04673401;
                }
            }
        } else {
            if (input[8] < 8.0) {
                var84 = 0.029965533;
            } else {
                if (input[3] < 10.67) {
                    var84 = 0.013732462;
                } else {
                    var84 = -0.044081938;
                }
            }
        }
    }
    var var85;
    if (input[5] < 13.0) {
        if (input[3] < 11.0) {
            if (input[4] < 14.0) {
                var85 = -0.046506077;
            } else {
                if (input[4] < 15.0) {
                    var85 = 0.023204735;
                } else {
                    var85 = -0.019483283;
                }
            }
        } else {
            if (input[4] < 4.0) {
                var85 = 0.04155795;
            } else {
                if (input[19] < 1.0) {
                    var85 = 0.0019476342;
                } else {
                    var85 = 0.04667241;
                }
            }
        }
    } else {
        if (input[7] < 30.0) {
            if (input[7] < 28.0) {
                if (input[4] < 16.0) {
                    var85 = 0.024245204;
                } else {
                    var85 = -0.02702256;
                }
            } else {
                if (input[1] < 24.0) {
                    var85 = -0.004018053;
                } else {
                    var85 = -0.042882748;
                }
            }
        } else {
            if (input[4] < 17.0) {
                if (input[6] < 19.0) {
                    var85 = -0.018784115;
                } else {
                    var85 = 0.031784073;
                }
            } else {
                if (input[2] < 6.0) {
                    var85 = -0.029825225;
                } else {
                    var85 = -0.0006620647;
                }
            }
        }
    }
    var var86;
    if (input[5] < 13.0) {
        if (input[0] < 30.0) {
            if (input[3] < 11.0) {
                if (input[4] < 14.0) {
                    var86 = -0.04267273;
                } else {
                    var86 = 0.013316901;
                }
            } else {
                if (input[0] < 22.0) {
                    var86 = 0.045147672;
                } else {
                    var86 = 0.010892105;
                }
            }
        } else {
            if (input[8] < 8.0) {
                var86 = 0.026626477;
            } else {
                if (input[5] < 5.0) {
                    var86 = 0.0010028112;
                } else {
                    var86 = -0.041852638;
                }
            }
        }
    } else {
        if (input[8] < 11.0) {
            if (input[5] < 14.0) {
                var86 = 0.030452216;
            } else {
                var86 = -0.02595332;
            }
        } else {
            if (input[6] < 31.0) {
                if (input[7] < 26.0) {
                    var86 = -0.0030443722;
                } else {
                    var86 = -0.041103017;
                }
            } else {
                var86 = 0.0037633143;
            }
        }
    }
    var var87;
    if (input[5] < 13.0) {
        if (input[0] < 22.0) {
            var87 = 0.044743337;
        } else {
            if (input[24] < 1.0) {
                if (input[8] < 8.0) {
                    var87 = -0.0020873004;
                } else {
                    var87 = -0.03739192;
                }
            } else {
                if (input[0] < 30.0) {
                    var87 = 0.007887291;
                } else {
                    var87 = -0.025032947;
                }
            }
        }
    } else {
        if (input[7] < 30.0) {
            if (input[7] < 28.0) {
                if (input[4] < 16.0) {
                    var87 = 0.022927454;
                } else {
                    var87 = -0.026756847;
                }
            } else {
                var87 = -0.041108094;
            }
        } else {
            if (input[4] < 17.0) {
                if (input[3] < 8.33) {
                    var87 = 0.02742115;
                } else {
                    var87 = -0.012731946;
                }
            } else {
                var87 = -0.024914585;
            }
        }
    }
    var var88;
    if (input[0] < 22.0) {
        var88 = 0.042521242;
    } else {
        if (input[24] < 2.0) {
            if (input[4] < 4.0) {
                if (input[9] < 31.0) {
                    var88 = -0.011352967;
                } else {
                    var88 = 0.034452893;
                }
            } else {
                if (input[0] < 30.0) {
                    var88 = -0.012835996;
                } else {
                    var88 = -0.036943216;
                }
            }
        } else {
            if (input[8] < 14.0) {
                if (input[6] < 22.0) {
                    var88 = 0.03385517;
                } else {
                    var88 = -0.0127141075;
                }
            } else {
                if (input[6] < 17.0) {
                    var88 = 0.0010619538;
                } else {
                    var88 = -0.03253368;
                }
            }
        }
    }
    var var89;
    if (input[5] < 13.0) {
        if (input[3] < 11.0) {
            if (input[15] < 1.0) {
                var89 = -0.04148734;
            } else {
                var89 = 0.0023561164;
            }
        } else {
            if (input[5] < 1.0) {
                if (input[1] < 25.0) {
                    var89 = 0.0021597368;
                } else {
                    var89 = 0.040040907;
                }
            } else {
                if (input[7] < 25.0) {
                    var89 = 0.029139701;
                } else {
                    var89 = -0.00071831763;
                }
            }
        }
    } else {
        if (input[2] < 1.67) {
            var89 = 0.0055951346;
        } else {
            if (input[1] < 24.0) {
                var89 = -0.00017975991;
            } else {
                if (input[7] < 26.0) {
                    var89 = -0.0047657206;
                } else {
                    var89 = -0.04097464;
                }
            }
        }
    }
    var var90;
    if (input[5] < 13.0) {
        if (input[4] < 4.0) {
            if (input[9] < 31.0) {
                if (input[1] < 18.0) {
                    var90 = 0.023004392;
                } else {
                    var90 = -0.018389413;
                }
            } else {
                if (input[23] < 1.0) {
                    var90 = 0.044582207;
                } else {
                    var90 = 0.006827154;
                }
            }
        } else {
            if (input[6] < 12.0) {
                if (input[5] < 7.0) {
                    var90 = 0.0050093657;
                } else {
                    var90 = 0.037231255;
                }
            } else {
                if (input[24] < 1.0) {
                    var90 = -0.03425444;
                } else {
                    var90 = -0.001323731;
                }
            }
        }
    } else {
        if (input[7] < 30.0) {
            if (input[7] < 28.0) {
                if (input[4] < 16.0) {
                    var90 = 0.022727095;
                } else {
                    var90 = -0.026159063;
                }
            } else {
                var90 = -0.041214515;
            }
        } else {
            if (input[4] < 17.0) {
                if (input[6] < 20.0) {
                    var90 = -0.0071232365;
                } else {
                    var90 = 0.029054094;
                }
            } else {
                if (input[6] < 27.0) {
                    var90 = -0.027552461;
                } else {
                    var90 = -0.0010143968;
                }
            }
        }
    }
    var var91;
    if (input[5] < 13.0) {
        if (input[3] < 10.67) {
            if (input[7] < 28.0) {
                if (input[7] < 26.0) {
                    var91 = -0.020916363;
                } else {
                    var91 = 0.012037624;
                }
            } else {
                var91 = -0.04303269;
            }
        } else {
            if (input[5] < 1.0) {
                if (input[1] < 21.0) {
                    var91 = -0.00048646974;
                } else {
                    var91 = 0.042154573;
                }
            } else {
                if (input[5] < 12.0) {
                    var91 = -0.007311705;
                } else {
                    var91 = 0.018759495;
                }
            }
        }
    } else {
        if (input[7] < 30.0) {
            if (input[7] < 28.0) {
                if (input[4] < 16.0) {
                    var91 = 0.019843431;
                } else {
                    var91 = -0.025045175;
                }
            } else {
                if (input[1] < 23.0) {
                    var91 = -0.0041709016;
                } else {
                    var91 = -0.043058112;
                }
            }
        } else {
            if (input[4] < 17.0) {
                if (input[2] < 4.67) {
                    var91 = 0.029822176;
                } else {
                    var91 = -0.0036647392;
                }
            } else {
                if (input[2] < 5.67) {
                    var91 = -0.027124528;
                } else {
                    var91 = -0.00069357594;
                }
            }
        }
    }
    var var92;
    if (input[2] < 7.0) {
        if (input[3] < 13.33) {
            if (input[2] < 1.67) {
                if (input[6] < 25.0) {
                    var92 = -0.017307267;
                } else {
                    var92 = 0.014513698;
                }
            } else {
                if (input[8] < 10.0) {
                    var92 = -0.0005157287;
                } else {
                    var92 = -0.044633064;
                }
            }
        } else {
            if (input[3] < 14.0) {
                var92 = 0.022361482;
            } else {
                var92 = -0.013069413;
            }
        }
    } else {
        if (input[3] < 26.33) {
            if (input[6] < 8.0) {
                var92 = 0.049923085;
            } else {
                if (input[4] < 16.0) {
                    var92 = -0.00017373369;
                } else {
                    var92 = -0.03347191;
                }
            }
        } else {
            if (input[9] < 31.0) {
                if (input[9] < 28.0) {
                    var92 = 0.02515362;
                } else {
                    var92 = -0.013636433;
                }
            } else {
                var92 = 0.044280406;
            }
        }
    }
    var var93;
    if (input[5] < 13.0) {
        if (input[24] < 1.0) {
            if (input[3] < 22.0) {
                var93 = -0.043876506;
            } else {
                var93 = 0.018793566;
            }
        } else {
            if (input[0] < 23.0) {
                if (input[9] < 31.0) {
                    var93 = 0.010017379;
                } else {
                    var93 = 0.043616917;
                }
            } else {
                if (input[18] < 1.0) {
                    var93 = 0.00084024976;
                } else {
                    var93 = 0.03390714;
                }
            }
        }
    } else {
        if (input[3] < 16.0) {
            if (input[8] < 11.0) {
                var93 = -0.008652611;
            } else {
                var93 = -0.037312374;
            }
        } else {
            if (input[3] < 18.67) {
                var93 = 0.010904695;
            } else {
                var93 = -0.020245222;
            }
        }
    }
    var var94;
    if (input[0] < 30.0) {
        if (input[3] < 11.0) {
            if (input[2] < 2.33) {
                var94 = 0.009676225;
            } else {
                if (input[2] < 7.0) {
                    var94 = -0.04328848;
                } else {
                    var94 = -0.0075412164;
                }
            }
        } else {
            if (input[0] < 24.0) {
                if (input[9] < 31.0) {
                    var94 = -0.006633458;
                } else {
                    var94 = 0.042188913;
                }
            } else {
                if (input[21] < 1.0) {
                    var94 = 0.00080895005;
                } else {
                    var94 = 0.04802255;
                }
            }
        }
    } else {
        if (input[5] < 5.0) {
            if (input[3] < 12.33) {
                var94 = -0.0013513892;
            } else {
                var94 = 0.012320111;
            }
        } else {
            if (input[8] < 8.0) {
                var94 = 0.0043391786;
            } else {
                if (input[5] < 18.0) {
                    var94 = -0.046247467;
                } else {
                    var94 = -0.013701824;
                }
            }
        }
    }
    var var95;
    if (input[3] < 25.0) {
        if (input[5] < 6.0) {
            if (input[1] < 24.0) {
                if (input[8] < 13.0) {
                    var95 = -0.041685056;
                } else {
                    var95 = 0.015789041;
                }
            } else {
                if (input[3] < 10.33) {
                    var95 = -0.015701277;
                } else {
                    var95 = 0.021756498;
                }
            }
        } else {
            if (input[6] < 12.0) {
                if (input[8] < 10.0) {
                    var95 = -0.008460981;
                } else {
                    var95 = 0.033988196;
                }
            } else {
                if (input[19] < 1.0) {
                    var95 = -0.020012623;
                } else {
                    var95 = 0.028913552;
                }
            }
        }
    } else {
        if (input[9] < 29.0) {
            if (input[5] < 3.0) {
                var95 = 0.022526974;
            } else {
                var95 = -0.014420912;
            }
        } else {
            if (input[3] < 26.33) {
                var95 = 0.010230318;
            } else {
                var95 = 0.044336405;
            }
        }
    }
    var var96;
    if (input[0] < 23.0) {
        if (input[9] < 31.0) {
            if (input[4] < 5.0) {
                var96 = 0.01864191;
            } else {
                var96 = -0.009947767;
            }
        } else {
            var96 = 0.042651273;
        }
    } else {
        if (input[3] < 19.33) {
            if (input[0] < 30.0) {
                if (input[8] < 13.0) {
                    var96 = -0.028725345;
                } else {
                    var96 = -0.0032181968;
                }
            } else {
                if (input[5] < 5.0) {
                    var96 = 0.0015801376;
                } else {
                    var96 = -0.03955634;
                }
            }
        } else {
            if (input[8] < 14.0) {
                if (input[3] < 22.0) {
                    var96 = 0.032071333;
                } else {
                    var96 = 0.0042598005;
                }
            } else {
                var96 = -0.021565555;
            }
        }
    }
    var var97;
    if (input[5] < 1.0) {
        if (input[1] < 20.0) {
            var97 = 0.0077706897;
        } else {
            if (input[7] < 29.0) {
                var97 = 0.041704472;
            } else {
                var97 = 0.0060239322;
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[24] < 1.0) {
                if (input[11] < 5.0) {
                    var97 = 0.000021732752;
                } else {
                    var97 = -0.039505582;
                }
            } else {
                if (input[4] < 13.0) {
                    var97 = -0.0047875163;
                } else {
                    var97 = 0.018008053;
                }
            }
        } else {
            if (input[7] < 30.0) {
                if (input[1] < 24.0) {
                    var97 = 0.0046239947;
                } else {
                    var97 = -0.03685164;
                }
            } else {
                if (input[4] < 17.0) {
                    var97 = 0.020674696;
                } else {
                    var97 = -0.018893264;
                }
            }
        }
    }
    var var98;
    if (input[0] < 30.0) {
        if (input[0] < 22.0) {
            var98 = 0.04028983;
        } else {
            if (input[19] < 1.0) {
                if (input[4] < 16.0) {
                    var98 = -0.00009461767;
                } else {
                    var98 = -0.029875934;
                }
            } else {
                var98 = 0.04413759;
            }
        }
    } else {
        if (input[8] < 8.0) {
            var98 = 0.02816905;
        } else {
            if (input[6] < 27.0) {
                if (input[4] < 8.0) {
                    var98 = -0.009081381;
                } else {
                    var98 = -0.043149825;
                }
            } else {
                if (input[3] < 5.33) {
                    var98 = -0.0036562302;
                } else {
                    var98 = -0.0006158223;
                }
            }
        }
    }
    var var99;
    if (input[5] < 5.0) {
        if (input[0] < 25.0) {
            if (input[9] < 25.0) {
                var99 = 0.0032063161;
            } else {
                var99 = 0.03632992;
            }
        } else {
            if (input[3] < 17.67) {
                if (input[10] < 5.0) {
                    var99 = -0.033242337;
                } else {
                    var99 = 0.010788209;
                }
            } else {
                if (input[8] < 7.0) {
                    var99 = -0.0036079765;
                } else {
                    var99 = 0.0378293;
                }
            }
        }
    } else {
        if (input[3] < 15.67) {
            if (input[0] < 30.0) {
                if (input[5] < 12.0) {
                    var99 = -0.023134036;
                } else {
                    var99 = -0.000018359397;
                }
            } else {
                if (input[5] < 18.0) {
                    var99 = -0.043947995;
                } else {
                    var99 = -0.010725891;
                }
            }
        } else {
            if (input[7] < 26.0) {
                if (input[24] < 1.0) {
                    var99 = -0.021467179;
                } else {
                    var99 = 0.049258407;
                }
            } else {
                if (input[24] < 2.0) {
                    var99 = -0.009460694;
                } else {
                    var99 = 0.021511292;
                }
            }
        }
    }
    var var100;
    if (input[0] < 30.0) {
        if (input[3] < 11.0) {
            if (input[15] < 1.0) {
                if (input[2] < 2.33) {
                    var100 = -0.0026428653;
                } else {
                    var100 = -0.038149532;
                }
            } else {
                var100 = 0.008672136;
            }
        } else {
            if (input[0] < 22.0) {
                var100 = 0.041507106;
            } else {
                if (input[1] < 25.0) {
                    var100 = -0.015253188;
                } else {
                    var100 = 0.008119932;
                }
            }
        }
    } else {
        if (input[8] < 8.0) {
            var100 = 0.018906534;
        } else {
            if (input[6] < 27.0) {
                if (input[4] < 8.0) {
                    var100 = -0.008485666;
                } else {
                    var100 = -0.042862754;
                }
            } else {
                var100 = -0.00058117043;
            }
        }
    }
    var var101;
    if (input[2] < 7.0) {
        if (input[3] < 13.33) {
            if (input[3] < 3.33) {
                if (input[6] < 27.0) {
                    var101 = -0.023490159;
                } else {
                    var101 = 0.013112056;
                }
            } else {
                if (input[23] < 1.0) {
                    var101 = -0.041894183;
                } else {
                    var101 = -0.0002701782;
                }
            }
        } else {
            if (input[6] < 17.0) {
                var101 = -0.013098008;
            } else {
                var101 = 0.025806842;
            }
        }
    } else {
        if (input[0] < 23.0) {
            var101 = 0.0387478;
        } else {
            if (input[0] < 30.0) {
                if (input[1] < 25.0) {
                    var101 = -0.019840954;
                } else {
                    var101 = 0.00826821;
                }
            } else {
                if (input[2] < 11.33) {
                    var101 = -0.037293643;
                } else {
                    var101 = 0.01819604;
                }
            }
        }
    }
    var var102;
    if (input[5] < 13.0) {
        if (input[24] < 1.0) {
            if (input[2] < 15.67) {
                if (input[11] < 5.0) {
                    var102 = -0.0074982545;
                } else {
                    var102 = -0.04511937;
                }
            } else {
                var102 = 0.018671455;
            }
        } else {
            if (input[6] < 9.0) {
                var102 = 0.04803553;
            } else {
                if (input[5] < 1.0) {
                    var102 = 0.029660195;
                } else {
                    var102 = -0.00030830858;
                }
            }
        }
    } else {
        if (input[4] < 16.0) {
            if (input[0] < 29.0) {
                if (input[4] < 15.0) {
                    var102 = -0.023207942;
                } else {
                    var102 = 0.039625634;
                }
            } else {
                if (input[2] < 4.33) {
                    var102 = -0.0018614061;
                } else {
                    var102 = -0.035343576;
                }
            }
        } else {
            var102 = -0.03936917;
        }
    }
    var var103;
    if (input[5] < 13.0) {
        if (input[3] < 11.0) {
            if (input[2] < 7.0) {
                if (input[3] < 4.0) {
                    var103 = -0.0025908079;
                } else {
                    var103 = -0.03972663;
                }
            } else {
                if (input[2] < 7.67) {
                    var103 = 0.012972104;
                } else {
                    var103 = -0.0143216625;
                }
            }
        } else {
            if (input[0] < 22.0) {
                var103 = 0.04079258;
            } else {
                if (input[19] < 1.0) {
                    var103 = 0.0022732236;
                } else {
                    var103 = 0.04304053;
                }
            }
        }
    } else {
        if (input[7] < 30.0) {
            if (input[7] < 28.0) {
                if (input[0] < 29.0) {
                    var103 = 0.012679917;
                } else {
                    var103 = -0.021668153;
                }
            } else {
                var103 = -0.043581706;
            }
        } else {
            if (input[2] < 8.33) {
                if (input[2] < 2.67) {
                    var103 = -0.0014620916;
                } else {
                    var103 = -0.029481858;
                }
            } else {
                var103 = 0.021166712;
            }
        }
    }
    var var104;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[9] < 31.0) {
                var104 = -0.0013547937;
            } else {
                var104 = 0.033629846;
            }
        } else {
            if (input[6] < 17.0) {
                if (input[3] < 17.67) {
                    var104 = -0.03406745;
                } else {
                    var104 = 0.010769738;
                }
            } else {
                if (input[3] < 22.0) {
                    var104 = 0.020780172;
                } else {
                    var104 = -0.011906875;
                }
            }
        }
    } else {
        if (input[6] < 14.0) {
            if (input[7] < 26.0) {
                if (input[10] < 5.0) {
                    var104 = 0.05590367;
                } else {
                    var104 = -0.0032105003;
                }
            } else {
                if (input[6] < 8.0) {
                    var104 = 0.045462202;
                } else {
                    var104 = -0.014182994;
                }
            }
        } else {
            if (input[19] < 1.0) {
                if (input[3] < 25.67) {
                    var104 = -0.018664509;
                } else {
                    var104 = 0.027094591;
                }
            } else {
                if (input[6] < 19.0) {
                    var104 = 0.041223194;
                } else {
                    var104 = -0.009345542;
                }
            }
        }
    }
    var var105;
    if (input[0] < 30.0) {
        if (input[24] < 1.0) {
            if (input[3] < 22.0) {
                var105 = -0.03772185;
            } else {
                var105 = 0.017466776;
            }
        } else {
            if (input[10] < 3.0) {
                var105 = 0.04904651;
            } else {
                if (input[5] < 16.0) {
                    var105 = 0.007804642;
                } else {
                    var105 = -0.030247575;
                }
            }
        }
    } else {
        if (input[3] < 19.33) {
            if (input[5] < 5.0) {
                if (input[3] < 11.33) {
                    var105 = 0.00029000867;
                } else {
                    var105 = 0.004717403;
                }
            } else {
                if (input[5] < 18.0) {
                    var105 = -0.043789644;
                } else {
                    var105 = -0.0063699796;
                }
            }
        } else {
            var105 = 0.020480221;
        }
    }
    var var106;
    if (input[24] < 1.0) {
        if (input[3] < 22.0) {
            var106 = -0.042339828;
        } else {
            var106 = 0.015823279;
        }
    } else {
        if (input[5] < 14.0) {
            if (input[19] < 1.0) {
                if (input[3] < 26.33) {
                    var106 = 0.0016035363;
                } else {
                    var106 = 0.03041901;
                }
            } else {
                if (input[7] < 29.0) {
                    var106 = 0.04822819;
                } else {
                    var106 = 0.010910385;
                }
            }
        } else {
            if (input[1] < 25.0) {
                var106 = 0.006991913;
            } else {
                if (input[7] < 30.0) {
                    var106 = -0.034154195;
                } else {
                    var106 = -0.0018709503;
                }
            }
        }
    }
    var var107;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[1] < 25.0) {
                if (input[6] < 14.0) {
                    var107 = 0.01915272;
                } else {
                    var107 = -0.00875898;
                }
            } else {
                var107 = 0.039547622;
            }
        } else {
            if (input[4] < 6.0) {
                if (input[4] < 3.0) {
                    var107 = 0.026193902;
                } else {
                    var107 = -0.011693836;
                }
            } else {
                if (input[6] < 19.0) {
                    var107 = 0.026705945;
                } else {
                    var107 = -0.009203258;
                }
            }
        }
    } else {
        if (input[6] < 12.0) {
            if (input[5] < 7.0) {
                var107 = -0.015476442;
            } else {
                if (input[5] < 12.0) {
                    var107 = 0.049672894;
                } else {
                    var107 = 0.012745522;
                }
            }
        } else {
            if (input[21] < 1.0) {
                if (input[1] < 18.0) {
                    var107 = 0.038924005;
                } else {
                    var107 = -0.011839416;
                }
            } else {
                if (input[15] < 1.0) {
                    var107 = 0.046029545;
                } else {
                    var107 = -0.0013257151;
                }
            }
        }
    }
    var var108;
    if (input[6] < 8.0) {
        var108 = 0.04804627;
    } else {
        if (input[4] < 15.0) {
            if (input[18] < 1.0) {
                if (input[1] < 17.0) {
                    var108 = 0.038544327;
                } else {
                    var108 = -0.00635953;
                }
            } else {
                if (input[7] < 29.0) {
                    var108 = 0.03591338;
                } else {
                    var108 = -0.0012808541;
                }
            }
        } else {
            if (input[7] < 26.0) {
                var108 = 0.013474797;
            } else {
                if (input[6] < 31.0) {
                    var108 = -0.033708047;
                } else {
                    var108 = -0.0012309325;
                }
            }
        }
    }
    var var109;
    if (input[6] < 8.0) {
        var109 = 0.04652873;
    } else {
        if (input[2] < 7.0) {
            if (input[4] < 13.0) {
                if (input[4] < 11.0) {
                    var109 = -0.014361042;
                } else {
                    var109 = 0.02477789;
                }
            } else {
                if (input[6] < 31.0) {
                    var109 = -0.037674494;
                } else {
                    var109 = -0.0018903302;
                }
            }
        } else {
            if (input[7] < 25.0) {
                if (input[10] < 4.0) {
                    var109 = 0.053015996;
                } else {
                    var109 = 0.0036678452;
                }
            } else {
                if (input[8] < 12.0) {
                    var109 = -0.01995968;
                } else {
                    var109 = 0.0022014596;
                }
            }
        }
    }
    var var110;
    if (input[4] < 4.0) {
        if (input[8] < 1.0) {
            var110 = 0.0011739539;
        } else {
            var110 = 0.04106105;
        }
    } else {
        if (input[4] < 17.0) {
            if (input[0] < 30.0) {
                if (input[1] < 25.0) {
                    var110 = -0.015708514;
                } else {
                    var110 = 0.005800504;
                }
            } else {
                if (input[8] < 8.0) {
                    var110 = 0.028663188;
                } else {
                    var110 = -0.031081159;
                }
            }
        } else {
            if (input[6] < 29.0) {
                var110 = -0.04321214;
            } else {
                var110 = -0.0009951452;
            }
        }
    }
    var var111;
    if (input[4] < 16.0) {
        if (input[2] < 19.0) {
            if (input[24] < 1.0) {
                if (input[3] < 22.0) {
                    var111 = -0.03228074;
                } else {
                    var111 = 0.007863659;
                }
            } else {
                if (input[7] < 28.0) {
                    var111 = 0.017557103;
                } else {
                    var111 = -0.0024100875;
                }
            }
        } else {
            if (input[3] < 33.33) {
                if (input[3] < 31.67) {
                    var111 = 0.025542593;
                } else {
                    var111 = -0.015074516;
                }
            } else {
                var111 = 0.036944848;
            }
        }
    } else {
        if (input[11] < 5.0) {
            var111 = -0.00065591995;
        } else {
            if (input[7] < 30.0) {
                var111 = -0.03902238;
            } else {
                if (input[5] < 18.0) {
                    var111 = -0.024251586;
                } else {
                    var111 = 0.011692208;
                }
            }
        }
    }
    var var112;
    if (input[5] < 1.0) {
        var112 = 0.03622049;
    } else {
        if (input[19] < 1.0) {
            if (input[4] < 3.0) {
                var112 = 0.038283076;
            } else {
                if (input[6] < 12.0) {
                    var112 = 0.012382284;
                } else {
                    var112 = -0.011148322;
                }
            }
        } else {
            var112 = 0.035092473;
        }
    }
    var var113;
    if (input[4] < 4.0) {
        if (input[9] < 31.0) {
            var113 = -0.0026419566;
        } else {
            var113 = 0.043431755;
        }
    } else {
        if (input[6] < 8.0) {
            var113 = 0.044678666;
        } else {
            if (input[18] < 1.0) {
                if (input[24] < 1.0) {
                    var113 = -0.033797152;
                } else {
                    var113 = -0.0063185245;
                }
            } else {
                if (input[7] < 29.0) {
                    var113 = 0.035188936;
                } else {
                    var113 = -0.006253842;
                }
            }
        }
    }
    var var114;
    if (input[0] < 30.0) {
        if (input[3] < 11.0) {
            if (input[8] < 15.0) {
                if (input[8] < 12.0) {
                    var114 = -0.009035739;
                } else {
                    var114 = -0.038926218;
                }
            } else {
                if (input[3] < 5.67) {
                    var114 = 0.024918508;
                } else {
                    var114 = -0.01471052;
                }
            }
        } else {
            if (input[0] < 22.0) {
                var114 = 0.039414406;
            } else {
                if (input[18] < 1.0) {
                    var114 = 0.0010436646;
                } else {
                    var114 = 0.028864017;
                }
            }
        }
    } else {
        if (input[8] < 8.0) {
            var114 = 0.028568575;
        } else {
            if (input[5] < 18.0) {
                if (input[5] < 5.0) {
                    var114 = -0.004255269;
                } else {
                    var114 = -0.040721755;
                }
            } else {
                if (input[3] < 7.33) {
                    var114 = -0.018188989;
                } else {
                    var114 = 0.01536867;
                }
            }
        }
    }
    var var115;
    if (input[5] < 13.0) {
        if (input[11] < 5.0) {
            if (input[6] < 12.0) {
                var115 = 0.04375359;
            } else {
                if (input[24] < 1.0) {
                    var115 = -0.011608828;
                } else {
                    var115 = 0.020286776;
                }
            }
        } else {
            if (input[24] < 1.0) {
                if (input[8] < 9.0) {
                    var115 = 0.0052141673;
                } else {
                    var115 = -0.034091137;
                }
            } else {
                if (input[5] < 12.0) {
                    var115 = 0.00035776125;
                } else {
                    var115 = 0.019647257;
                }
            }
        }
    } else {
        if (input[2] < 12.33) {
            if (input[7] < 28.0) {
                var115 = 0.014253742;
            } else {
                if (input[2] < 1.67) {
                    var115 = 0.016399061;
                } else {
                    var115 = -0.034908976;
                }
            }
        } else {
            var115 = 0.01764681;
        }
    }
    var var116;
    if (input[4] < 17.0) {
        if (input[1] < 17.0) {
            var116 = 0.046160836;
        } else {
            if (input[1] < 25.0) {
                if (input[4] < 12.0) {
                    var116 = -0.030754754;
                } else {
                    var116 = 0.0022726904;
                }
            } else {
                if (input[24] < 1.0) {
                    var116 = -0.023168039;
                } else {
                    var116 = 0.0057469406;
                }
            }
        }
    } else {
        var116 = -0.038503163;
    }
    var var117;
    if (input[0] < 30.0) {
        if (input[18] < 1.0) {
            if (input[1] < 17.0) {
                var117 = 0.045973938;
            } else {
                if (input[1] < 25.0) {
                    var117 = -0.022352852;
                } else {
                    var117 = 0.0017505214;
                }
            }
        } else {
            if (input[2] < 7.0) {
                var117 = -0.00011748502;
            } else {
                var117 = 0.04343709;
            }
        }
    } else {
        if (input[8] < 8.0) {
            var117 = 0.026551574;
        } else {
            if (input[5] < 18.0) {
                if (input[2] < 2.67) {
                    var117 = -0.0013797357;
                } else {
                    var117 = -0.040610787;
                }
            } else {
                if (input[2] < 4.0) {
                    var117 = -0.017053396;
                } else {
                    var117 = 0.014173721;
                }
            }
        }
    }
    var var118;
    if (input[24] < 1.0) {
        if (input[2] < 15.0) {
            if (input[11] < 5.0) {
                if (input[2] < 8.67) {
                    var118 = -0.018143078;
                } else {
                    var118 = 0.010235909;
                }
            } else {
                if (input[4] < 9.0) {
                    var118 = -0.0052724355;
                } else {
                    var118 = -0.04374002;
                }
            }
        } else {
            var118 = 0.015332646;
        }
    } else {
        if (input[5] < 14.0) {
            if (input[4] < 13.0) {
                if (input[5] < 6.0) {
                    var118 = 0.010814;
                } else {
                    var118 = -0.0123032415;
                }
            } else {
                if (input[2] < 7.0) {
                    var118 = -0.017792908;
                } else {
                    var118 = 0.022456266;
                }
            }
        } else {
            if (input[7] < 30.0) {
                if (input[2] < 9.0) {
                    var118 = -0.034297924;
                } else {
                    var118 = 0.0027292527;
                }
            } else {
                if (input[2] < 4.33) {
                    var118 = 0.029678622;
                } else {
                    var118 = -0.006703543;
                }
            }
        }
    }
    var var119;
    if (input[0] < 30.0) {
        if (input[3] < 11.0) {
            if (input[4] < 14.0) {
                var119 = -0.039582435;
            } else {
                if (input[5] < 14.0) {
                    var119 = 0.028984353;
                } else {
                    var119 = -0.021808546;
                }
            }
        } else {
            if (input[21] < 1.0) {
                if (input[0] < 22.0) {
                    var119 = 0.037490524;
                } else {
                    var119 = 0.0005103823;
                }
            } else {
                if (input[7] < 29.0) {
                    var119 = 0.04840992;
                } else {
                    var119 = 0.0015749162;
                }
            }
        }
    } else {
        if (input[5] < 9.0) {
            if (input[4] < 6.0) {
                var119 = -0.010032403;
            } else {
                if (input[8] < 13.0) {
                    var119 = 0.021404637;
                } else {
                    var119 = -0.0059050918;
                }
            }
        } else {
            if (input[7] < 30.0) {
                var119 = -0.041753855;
            } else {
                if (input[3] < 8.0) {
                    var119 = -0.02030292;
                } else {
                    var119 = 0.0221281;
                }
            }
        }
    }
    var var120;
    if (input[0] < 22.0) {
        var120 = 0.03606193;
    } else {
        if (input[18] < 1.0) {
            if (input[1] < 17.0) {
                var120 = 0.04375447;
            } else {
                if (input[19] < 1.0) {
                    var120 = -0.008645023;
                } else {
                    var120 = 0.0311095;
                }
            }
        } else {
            if (input[7] < 29.0) {
                if (input[20] < 1.0) {
                    var120 = 0.046180706;
                } else {
                    var120 = 0.013152065;
                }
            } else {
                if (input[0] < 27.0) {
                    var120 = 0.015894163;
                } else {
                    var120 = -0.024065647;
                }
            }
        }
    }
    var var121;
    if (input[0] < 30.0) {
        if (input[4] < 16.0) {
            if (input[4] < 4.0) {
                if (input[9] < 31.0) {
                    var121 = -0.004757868;
                } else {
                    var121 = 0.03671247;
                }
            } else {
                if (input[4] < 13.0) {
                    var121 = -0.0017936708;
                } else {
                    var121 = 0.0130010415;
                }
            }
        } else {
            if (input[0] < 29.0) {
                var121 = -0.036398094;
            } else {
                if (input[4] < 18.0) {
                    var121 = 0.0066957707;
                } else {
                    var121 = -0.023486486;
                }
            }
        }
    } else {
        if (input[8] < 8.0) {
            var121 = 0.025448525;
        } else {
            if (input[7] < 28.0) {
                if (input[2] < 9.0) {
                    var121 = 0.013390434;
                } else {
                    var121 = -0.01633765;
                }
            } else {
                if (input[7] < 30.0) {
                    var121 = -0.04125125;
                } else {
                    var121 = -0.011362408;
                }
            }
        }
    }
    var var122;
    if (input[0] < 30.0) {
        if (input[5] < 16.0) {
            if (input[0] < 22.0) {
                var122 = 0.03530347;
            } else {
                if (input[19] < 1.0) {
                    var122 = 0.0027779497;
                } else {
                    var122 = 0.03737195;
                }
            }
        } else {
            if (input[2] < 4.33) {
                var122 = -0.0019359076;
            } else {
                var122 = -0.032787897;
            }
        }
    } else {
        if (input[8] < 8.0) {
            var122 = 0.02254411;
        } else {
            if (input[5] < 5.0) {
                if (input[8] < 13.0) {
                    var122 = 0.020414522;
                } else {
                    var122 = -0.013361426;
                }
            } else {
                if (input[5] < 18.0) {
                    var122 = -0.040101714;
                } else {
                    var122 = 0.0010009905;
                }
            }
        }
    }
    var var123;
    if (input[0] < 30.0) {
        if (input[7] < 26.0) {
            if (input[23] < 1.0) {
                if (input[8] < 13.0) {
                    var123 = 0.014616482;
                } else {
                    var123 = 0.052443195;
                }
            } else {
                var123 = -0.008135798;
            }
        } else {
            if (input[4] < 4.0) {
                if (input[8] < 7.0) {
                    var123 = -0.008499609;
                } else {
                    var123 = 0.03613477;
                }
            } else {
                if (input[19] < 1.0) {
                    var123 = -0.0055249534;
                } else {
                    var123 = 0.031120053;
                }
            }
        }
    } else {
        if (input[8] < 8.0) {
            var123 = 0.018152151;
        } else {
            if (input[4] < 7.0) {
                var123 = 0.006575291;
            } else {
                if (input[7] < 28.0) {
                    var123 = -0.0069466094;
                } else {
                    var123 = -0.03935035;
                }
            }
        }
    }
    var var124;
    if (input[0] < 22.0) {
        var124 = 0.034740504;
    } else {
        if (input[0] < 30.0) {
            if (input[24] < 1.0) {
                if (input[3] < 22.0) {
                    var124 = -0.0305581;
                } else {
                    var124 = 0.011893179;
                }
            } else {
                if (input[1] < 25.0) {
                    var124 = -0.013310137;
                } else {
                    var124 = 0.005100508;
                }
            }
        } else {
            if (input[5] < 9.0) {
                if (input[8] < 13.0) {
                    var124 = 0.018246798;
                } else {
                    var124 = -0.008493565;
                }
            } else {
                if (input[7] < 30.0) {
                    var124 = -0.04049368;
                } else {
                    var124 = -0.0019037564;
                }
            }
        }
    }
    var var125;
    if (input[6] < 8.0) {
        var125 = 0.043378584;
    } else {
        if (input[2] < 7.0) {
            if (input[2] < 2.33) {
                if (input[6] < 26.0) {
                    var125 = -0.019537063;
                } else {
                    var125 = 0.033053156;
                }
            } else {
                if (input[15] < 1.0) {
                    var125 = -0.030910065;
                } else {
                    var125 = 0.008879763;
                }
            }
        } else {
            if (input[21] < 1.0) {
                if (input[0] < 22.0) {
                    var125 = 0.033803698;
                } else {
                    var125 = -0.0018535884;
                }
            } else {
                var125 = 0.03948081;
            }
        }
    }
    var var126;
    if (input[6] < 8.0) {
        var126 = 0.04257942;
    } else {
        if (input[0] < 30.0) {
            if (input[1] < 17.0) {
                var126 = 0.04346032;
            } else {
                if (input[1] < 25.0) {
                    var126 = -0.025670273;
                } else {
                    var126 = 0.003058151;
                }
            }
        } else {
            if (input[2] < 11.33) {
                if (input[5] < 18.0) {
                    var126 = -0.03559617;
                } else {
                    var126 = 0.0034062502;
                }
            } else {
                var126 = 0.01457199;
            }
        }
    }
    var var127;
    if (input[0] < 28.0) {
        if (input[8] < 13.0) {
            if (input[18] < 1.0) {
                if (input[5] < 1.0) {
                    var127 = 0.024688251;
                } else {
                    var127 = -0.018971497;
                }
            } else {
                var127 = 0.032906186;
            }
        } else {
            if (input[11] < 5.0) {
                if (input[0] < 27.0) {
                    var127 = -0.0004889713;
                } else {
                    var127 = 0.07191891;
                }
            } else {
                if (input[5] < 10.0) {
                    var127 = 0.019383838;
                } else {
                    var127 = -0.0048592645;
                }
            }
        }
    } else {
        if (input[6] < 8.0) {
            var127 = 0.03676182;
        } else {
            if (input[19] < 1.0) {
                if (input[6] < 29.0) {
                    var127 = -0.017708272;
                } else {
                    var127 = 0.025440741;
                }
            } else {
                if (input[20] < 1.0) {
                    var127 = 0.030464804;
                } else {
                    var127 = 0.0035900043;
                }
            }
        }
    }
    var var128;
    if (input[4] < 4.0) {
        if (input[2] < 8.0) {
            var128 = 0.042938735;
        } else {
            if (input[2] < 12.33) {
                var128 = -0.026142288;
            } else {
                if (input[8] < 4.0) {
                    var128 = 0.0023086397;
                } else {
                    var128 = 0.026487945;
                }
            }
        }
    } else {
        if (input[16] < 1.0) {
            if (input[23] < 1.0) {
                if (input[1] < 17.0) {
                    var128 = 0.0368262;
                } else {
                    var128 = -0.010410186;
                }
            } else {
                if (input[2] < 8.0) {
                    var128 = 0.055646684;
                } else {
                    var128 = -0.009637711;
                }
            }
        } else {
            if (input[3] < 15.67) {
                if (input[2] < 7.33) {
                    var128 = 0.00783369;
                } else {
                    var128 = -0.010687418;
                }
            } else {
                var128 = 0.03560964;
            }
        }
    }
    var var129;
    if (input[3] < 11.0) {
        if (input[7] < 27.0) {
            if (input[2] < 5.0) {
                var129 = -0.0007865945;
            } else {
                var129 = 0.0144313825;
            }
        } else {
            if (input[2] < 1.67) {
                var129 = 0.014506941;
            } else {
                if (input[5] < 18.0) {
                    var129 = -0.04129344;
                } else {
                    var129 = -0.010130062;
                }
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[5] < 12.0) {
                if (input[5] < 10.0) {
                    var129 = 0.0051913275;
                } else {
                    var129 = -0.021515448;
                }
            } else {
                if (input[3] < 11.33) {
                    var129 = 0.046905395;
                } else {
                    var129 = -0.005243873;
                }
            }
        } else {
            if (input[3] < 16.0) {
                var129 = -0.032355025;
            } else {
                if (input[4] < 16.0) {
                    var129 = 0.027406141;
                } else {
                    var129 = -0.018603323;
                }
            }
        }
    }
    var var130;
    if (input[3] < 25.67) {
        if (input[24] < 1.0) {
            if (input[6] < 25.0) {
                if (input[8] < 8.0) {
                    var130 = -0.0056358366;
                } else {
                    var130 = -0.036576148;
                }
            } else {
                var130 = -0.0015179485;
            }
        } else {
            if (input[19] < 1.0) {
                if (input[0] < 23.0) {
                    var130 = 0.028312733;
                } else {
                    var130 = -0.003957164;
                }
            } else {
                if (input[6] < 19.0) {
                    var130 = 0.042901937;
                } else {
                    var130 = -0.0035556597;
                }
            }
        }
    } else {
        if (input[4] < 2.0) {
            var130 = 0.0022242735;
        } else {
            if (input[6] < 19.0) {
                var130 = 0.031303886;
            } else {
                var130 = 0.0055885427;
            }
        }
    }
    var var131;
    if (input[2] < 7.0) {
        if (input[2] < 2.33) {
            if (input[0] < 30.0) {
                var131 = 0.01464213;
            } else {
                var131 = -0.0009159473;
            }
        } else {
            if (input[15] < 1.0) {
                if (input[1] < 24.0) {
                    var131 = 0.011482622;
                } else {
                    var131 = -0.035609238;
                }
            } else {
                var131 = 0.013102676;
            }
        }
    } else {
        if (input[0] < 22.0) {
            var131 = 0.03602924;
        } else {
            if (input[21] < 1.0) {
                if (input[1] < 17.0) {
                    var131 = 0.039216164;
                } else {
                    var131 = 0.00019432681;
                }
            } else {
                if (input[15] < 1.0) {
                    var131 = 0.0514093;
                } else {
                    var131 = -0.0011639881;
                }
            }
        }
    }
    var var132;
    if (input[24] < 1.0) {
        if (input[3] < 22.0) {
            if (input[6] < 25.0) {
                var132 = -0.039315227;
            } else {
                var132 = -0.008047969;
            }
        } else {
            var132 = 0.013902083;
        }
    } else {
        if (input[6] < 9.0) {
            var132 = 0.03796364;
        } else {
            if (input[4] < 18.0) {
                if (input[16] < 1.0) {
                    var132 = 0.001419744;
                } else {
                    var132 = 0.025470376;
                }
            } else {
                if (input[6] < 25.0) {
                    var132 = -0.034014687;
                } else {
                    var132 = -0.0027042895;
                }
            }
        }
    }
    var var133;
    if (input[2] < 7.0) {
        if (input[2] < 1.67) {
            var133 = 0.011965248;
        } else {
            if (input[1] < 24.0) {
                var133 = 0.0100116255;
            } else {
                if (input[15] < 1.0) {
                    var133 = -0.034371395;
                } else {
                    var133 = 0.0006914261;
                }
            }
        }
    } else {
        if (input[10] < 3.0) {
            var133 = 0.037058994;
        } else {
            if (input[2] < 7.33) {
                if (input[0] < 30.0) {
                    var133 = 0.014310106;
                } else {
                    var133 = -0.026153058;
                }
            } else {
                if (input[18] < 1.0) {
                    var133 = -0.013741599;
                } else {
                    var133 = 0.027116409;
                }
            }
        }
    }
    var var134;
    if (input[10] < 3.0) {
        if (input[0] < 28.0) {
            var134 = 0.05200776;
        } else {
            var134 = -0.011059062;
        }
    } else {
        if (input[6] < 8.0) {
            var134 = 0.038061287;
        } else {
            if (input[4] < 18.0) {
                if (input[2] < 7.33) {
                    var134 = 0.0066605695;
                } else {
                    var134 = -0.008834339;
                }
            } else {
                if (input[6] < 26.0) {
                    var134 = -0.035355672;
                } else {
                    var134 = -0.0014629685;
                }
            }
        }
    }
    var var135;
    if (input[19] < 1.0) {
        if (input[1] < 17.0) {
            var135 = 0.04151517;
        } else {
            if (input[5] < 10.0) {
                if (input[1] < 24.0) {
                    var135 = -0.015647527;
                } else {
                    var135 = 0.010038886;
                }
            } else {
                if (input[7] < 26.0) {
                    var135 = 0.016267028;
                } else {
                    var135 = -0.012351728;
                }
            }
        }
    } else {
        if (input[6] < 19.0) {
            var135 = 0.037816226;
        } else {
            var135 = 0.004789969;
        }
    }
    var var136;
    if (input[4] < 4.0) {
        if (input[9] < 31.0) {
            var136 = -0.0074226395;
        } else {
            var136 = 0.031732045;
        }
    } else {
        if (input[19] < 1.0) {
            if (input[2] < 19.0) {
                if (input[18] < 1.0) {
                    var136 = -0.008469354;
                } else {
                    var136 = 0.017646477;
                }
            } else {
                if (input[4] < 6.0) {
                    var136 = 0.00092312956;
                } else {
                    var136 = 0.03090994;
                }
            }
        } else {
            if (input[6] < 19.0) {
                var136 = 0.035875138;
            } else {
                var136 = -0.0002501787;
            }
        }
    }
    var var137;
    if (input[5] < 13.0) {
        if (input[24] < 1.0) {
            if (input[3] < 22.0) {
                if (input[11] < 5.0) {
                    var137 = -0.0040587885;
                } else {
                    var137 = -0.037000578;
                }
            } else {
                var137 = 0.011639199;
            }
        } else {
            if (input[5] < 12.0) {
                if (input[5] < 10.0) {
                    var137 = 0.008687633;
                } else {
                    var137 = -0.024855318;
                }
            } else {
                if (input[6] < 19.0) {
                    var137 = 0.031394985;
                } else {
                    var137 = -0.028576378;
                }
            }
        }
    } else {
        if (input[3] < 10.33) {
            if (input[3] < 7.67) {
                if (input[6] < 27.0) {
                    var137 = -0.029460404;
                } else {
                    var137 = 0.013951415;
                }
            } else {
                var137 = 0.029151125;
            }
        } else {
            if (input[0] < 28.0) {
                if (input[0] < 27.0) {
                    var137 = -0.028793711;
                } else {
                    var137 = 0.016171604;
                }
            } else {
                var137 = -0.040119458;
            }
        }
    }
    var var138;
    if (input[4] < 16.0) {
        if (input[10] < 3.0) {
            if (input[0] < 28.0) {
                if (input[8] < 7.0) {
                    var138 = 0.00075819873;
                } else {
                    var138 = 0.04713542;
                }
            } else {
                var138 = -0.007848951;
            }
        } else {
            if (input[5] < 5.0) {
                if (input[4] < 8.0) {
                    var138 = 0.0023051011;
                } else {
                    var138 = 0.029747596;
                }
            } else {
                if (input[8] < 7.0) {
                    var138 = 0.021386083;
                } else {
                    var138 = -0.006535541;
                }
            }
        }
    } else {
        if (input[4] < 18.0) {
            if (input[5] < 13.0) {
                var138 = 0.003410405;
            } else {
                if (input[5] < 17.0) {
                    var138 = -0.021915387;
                } else {
                    var138 = -0.0011293951;
                }
            }
        } else {
            var138 = -0.037268367;
        }
    }
    var var139;
    if (input[6] < 8.0) {
        var139 = 0.040240407;
    } else {
        if (input[9] < 31.0) {
            if (input[3] < 17.0) {
                if (input[9] < 25.0) {
                    var139 = -0.0031740086;
                } else {
                    var139 = -0.045060936;
                }
            } else {
                if (input[8] < 9.0) {
                    var139 = -0.04283835;
                } else {
                    var139 = 0.014129843;
                }
            }
        } else {
            if (input[3] < 25.67) {
                if (input[8] < 7.0) {
                    var139 = 0.024934588;
                } else {
                    var139 = -0.0033962454;
                }
            } else {
                var139 = 0.035422962;
            }
        }
    }
    var var140;
    if (input[4] < 17.0) {
        if (input[8] < 13.0) {
            if (input[1] < 25.0) {
                if (input[6] < 21.0) {
                    var140 = -0.03755632;
                } else {
                    var140 = 0.013901043;
                }
            } else {
                if (input[16] < 1.0) {
                    var140 = -0.0038859167;
                } else {
                    var140 = 0.025924072;
                }
            }
        } else {
            if (input[1] < 23.0) {
                if (input[4] < 12.0) {
                    var140 = 0.012221857;
                } else {
                    var140 = 0.057291683;
                }
            } else {
                if (input[4] < 5.0) {
                    var140 = 0.026746392;
                } else {
                    var140 = 0.0025697926;
                }
            }
        }
    } else {
        if (input[6] < 27.0) {
            var140 = -0.03261527;
        } else {
            var140 = -0.0024367499;
        }
    }
    var var141;
    if (input[6] < 12.0) {
        if (input[5] < 7.0) {
            if (input[0] < 26.0) {
                if (input[5] < 3.0) {
                    var141 = 0.02654373;
                } else {
                    var141 = 0.004065999;
                }
            } else {
                if (input[2] < 12.0) {
                    var141 = -0.028921539;
                } else {
                    var141 = 0.0071955323;
                }
            }
        } else {
            if (input[0] < 24.0) {
                var141 = -0.0004707953;
            } else {
                if (input[2] < 9.0) {
                    var141 = 0.0039275386;
                } else {
                    var141 = 0.05156665;
                }
            }
        }
    } else {
        if (input[0] < 24.0) {
            if (input[9] < 31.0) {
                var141 = -0.009971652;
            } else {
                var141 = 0.03884549;
            }
        } else {
            if (input[21] < 1.0) {
                if (input[5] < 8.0) {
                    var141 = 0.00472345;
                } else {
                    var141 = -0.010634613;
                }
            } else {
                if (input[0] < 29.0) {
                    var141 = 0.004044862;
                } else {
                    var141 = 0.04035607;
                }
            }
        }
    }
    var var142;
    if (input[7] < 26.0) {
        if (input[11] < 5.0) {
            if (input[4] < 11.0) {
                if (input[6] < 12.0) {
                    var142 = 0.02213649;
                } else {
                    var142 = -0.006094963;
                }
            } else {
                var142 = 0.05912286;
            }
        } else {
            if (input[4] < 14.0) {
                if (input[8] < 11.0) {
                    var142 = 0.01620813;
                } else {
                    var142 = -0.03428672;
                }
            } else {
                var142 = 0.049778797;
            }
        }
    } else {
        if (input[1] < 17.0) {
            var142 = 0.04093184;
        } else {
            if (input[1] < 22.0) {
                if (input[9] < 25.0) {
                    var142 = 0.009537134;
                } else {
                    var142 = -0.036166843;
                }
            } else {
                if (input[19] < 1.0) {
                    var142 = -0.0020383983;
                } else {
                    var142 = 0.02935483;
                }
            }
        }
    }
    var var143;
    if (input[0] < 30.0) {
        if (input[0] < 22.0) {
            var143 = 0.033905115;
        } else {
            if (input[16] < 1.0) {
                if (input[8] < 12.0) {
                    var143 = -0.015001592;
                } else {
                    var143 = 0.002117886;
                }
            } else {
                if (input[18] < 1.0) {
                    var143 = 0.003220036;
                } else {
                    var143 = 0.03280398;
                }
            }
        }
    } else {
        if (input[8] < 8.0) {
            var143 = 0.016333595;
        } else {
            if (input[2] < 4.33) {
                if (input[4] < 17.0) {
                    var143 = 0.010545111;
                } else {
                    var143 = -0.01729547;
                }
            } else {
                if (input[5] < 5.0) {
                    var143 = -0.005492547;
                } else {
                    var143 = -0.041454095;
                }
            }
        }
    }
    var var144;
    if (input[0] < 30.0) {
        if (input[2] < 7.0) {
            if (input[3] < 13.33) {
                if (input[3] < 5.67) {
                    var144 = 0.010206499;
                } else {
                    var144 = -0.035153355;
                }
            } else {
                if (input[8] < 13.0) {
                    var144 = -0.008109252;
                } else {
                    var144 = 0.023818927;
                }
            }
        } else {
            if (input[2] < 7.33) {
                if (input[5] < 12.0) {
                    var144 = 0.0049357745;
                } else {
                    var144 = 0.0323733;
                }
            } else {
                if (input[3] < 15.67) {
                    var144 = -0.021162568;
                } else {
                    var144 = 0.0065813945;
                }
            }
        }
    } else {
        if (input[2] < 11.33) {
            if (input[5] < 18.0) {
                if (input[2] < 6.0) {
                    var144 = -0.007945655;
                } else {
                    var144 = -0.03856754;
                }
            } else {
                var144 = 0.008245961;
            }
        } else {
            var144 = 0.015597089;
        }
    }
    var var145;
    if (input[0] < 22.0) {
        var145 = 0.030443314;
    } else {
        if (input[24] < 1.0) {
            if (input[10] < 5.0) {
                if (input[3] < 14.0) {
                    var145 = -0.018764725;
                } else {
                    var145 = 0.019295102;
                }
            } else {
                var145 = -0.036552962;
            }
        } else {
            if (input[7] < 28.0) {
                if (input[0] < 27.0) {
                    var145 = -0.013885558;
                } else {
                    var145 = 0.034706715;
                }
            } else {
                if (input[5] < 8.0) {
                    var145 = 0.0041447375;
                } else {
                    var145 = -0.011245153;
                }
            }
        }
    }
    var var146;
    if (input[5] < 1.0) {
        if (input[4] < 2.0) {
            if (input[0] < 26.0) {
                var146 = 0.017835379;
            } else {
                var146 = -0.0092149945;
            }
        } else {
            var146 = 0.033423007;
        }
    } else {
        if (input[4] < 18.0) {
            if (input[1] < 17.0) {
                var146 = 0.038768895;
            } else {
                if (input[24] < 1.0) {
                    var146 = -0.023931215;
                } else {
                    var146 = -0.0012435708;
                }
            }
        } else {
            var146 = -0.03603084;
        }
    }
    var var147;
    if (input[6] < 9.0) {
        if (input[2] < 10.33) {
            var147 = 0.0076045915;
        } else {
            var147 = 0.04132047;
        }
    } else {
        if (input[19] < 1.0) {
            if (input[4] < 3.0) {
                if (input[2] < 7.33) {
                    var147 = 0.034661412;
                } else {
                    var147 = 0.0029339583;
                }
            } else {
                if (input[7] < 26.0) {
                    var147 = 0.013575384;
                } else {
                    var147 = -0.0070158676;
                }
            }
        } else {
            if (input[6] < 19.0) {
                var147 = 0.03855021;
            } else {
                var147 = -0.0027777923;
            }
        }
    }
    var var148;
    if (input[5] < 1.0) {
        if (input[4] < 2.0) {
            if (input[8] < 12.0) {
                var148 = -0.015228803;
            } else {
                var148 = 0.0056897155;
            }
        } else {
            var148 = 0.03888048;
        }
    } else {
        if (input[0] < 30.0) {
            if (input[8] < 13.0) {
                if (input[18] < 1.0) {
                    var148 = -0.011809145;
                } else {
                    var148 = 0.02154788;
                }
            } else {
                if (input[1] < 23.0) {
                    var148 = 0.034578845;
                } else {
                    var148 = 0.0034895309;
                }
            }
        } else {
            if (input[5] < 9.0) {
                if (input[8] < 13.0) {
                    var148 = 0.013615091;
                } else {
                    var148 = -0.012643211;
                }
            } else {
                if (input[5] < 18.0) {
                    var148 = -0.037885126;
                } else {
                    var148 = 0.008628632;
                }
            }
        }
    }
    var var149;
    if (input[24] < 1.0) {
        if (input[3] < 22.0) {
            var149 = -0.03688624;
        } else {
            var149 = 0.017533574;
        }
    } else {
        if (input[7] < 27.0) {
            if (input[3] < 16.0) {
                if (input[8] < 14.0) {
                    var149 = -0.028180009;
                } else {
                    var149 = 0.025055138;
                }
            } else {
                if (input[7] < 19.0) {
                    var149 = -0.006030224;
                } else {
                    var149 = 0.046324942;
                }
            }
        } else {
            if (input[1] < 17.0) {
                var149 = 0.037209578;
            } else {
                if (input[8] < 12.0) {
                    var149 = -0.013197831;
                } else {
                    var149 = 0.0028052777;
                }
            }
        }
    }
    var var150;
    if (input[0] < 30.0) {
        if (input[5] < 16.0) {
            if (input[2] < 6.67) {
                if (input[10] < 5.0) {
                    var150 = -0.031314094;
                } else {
                    var150 = -0.0010741154;
                }
            } else {
                if (input[5] < 12.0) {
                    var150 = 0.0030606948;
                } else {
                    var150 = 0.020510895;
                }
            }
        } else {
            var150 = -0.032509938;
        }
    } else {
        if (input[8] < 7.0) {
            var150 = 0.023699796;
        } else {
            if (input[5] < 18.0) {
                if (input[3] < 5.67) {
                    var150 = -0.0021480708;
                } else {
                    var150 = -0.036329523;
                }
            } else {
                var150 = 0.008644546;
            }
        }
    }
    var var151;
    if (input[6] < 9.0) {
        var151 = 0.038619533;
    } else {
        if (input[9] < 31.0) {
            if (input[2] < 11.33) {
                if (input[6] < 23.0) {
                    var151 = -0.04208565;
                } else {
                    var151 = -0.0030349765;
                }
            } else {
                if (input[2] < 15.0) {
                    var151 = 0.024682121;
                } else {
                    var151 = -0.03981045;
                }
            }
        } else {
            if (input[7] < 23.0) {
                if (input[5] < 6.0) {
                    var151 = -0.0093275;
                } else {
                    var151 = 0.054526456;
                }
            } else {
                if (input[24] < 1.0) {
                    var151 = -0.02109066;
                } else {
                    var151 = 0.0028266641;
                }
            }
        }
    }
    var var152;
    if (input[2] < 7.0) {
        if (input[3] < 13.33) {
            if (input[2] < 2.33) {
                var152 = 0.013651523;
            } else {
                if (input[7] < 27.0) {
                    var152 = -0.0062457216;
                } else {
                    var152 = -0.03314627;
                }
            }
        } else {
            if (input[8] < 13.0) {
                var152 = -0.005311614;
            } else {
                var152 = 0.024938526;
            }
        }
    } else {
        if (input[7] < 21.0) {
            var152 = 0.043009013;
        } else {
            if (input[4] < 13.0) {
                if (input[4] < 12.0) {
                    var152 = 0.0029294414;
                } else {
                    var152 = -0.023107452;
                }
            } else {
                if (input[3] < 11.33) {
                    var152 = 0.02828967;
                } else {
                    var152 = -0.0008552245;
                }
            }
        }
    }
    var var153;
    if (input[4] < 18.0) {
        if (input[3] < 25.67) {
            if (input[1] < 18.0) {
                if (input[5] < 9.0) {
                    var153 = 0.0014892137;
                } else {
                    var153 = 0.042532027;
                }
            } else {
                if (input[2] < 14.67) {
                    var153 = 0.0014452206;
                } else {
                    var153 = -0.024956025;
                }
            }
        } else {
            if (input[1] < 22.0) {
                if (input[8] < 7.0) {
                    var153 = -0.013396837;
                } else {
                    var153 = 0.0213892;
                }
            } else {
                if (input[7] < 29.0) {
                    var153 = 0.037150886;
                } else {
                    var153 = 0.006966244;
                }
            }
        }
    } else {
        var153 = -0.03545777;
    }
    var var154;
    if (input[24] < 1.0) {
        if (input[2] < 14.0) {
            if (input[11] < 5.0) {
                var154 = -0.0035178356;
            } else {
                var154 = -0.03451514;
            }
        } else {
            var154 = 0.008943022;
        }
    } else {
        if (input[9] < 31.0) {
            if (input[8] < 9.0) {
                if (input[9] < 28.0) {
                    var154 = -0.00034723137;
                } else {
                    var154 = -0.048458453;
                }
            } else {
                if (input[2] < 13.67) {
                    var154 = -0.012813932;
                } else {
                    var154 = 0.021756686;
                }
            }
        } else {
            if (input[8] < 7.0) {
                if (input[2] < 17.0) {
                    var154 = 0.040445898;
                } else {
                    var154 = 0.009524643;
                }
            } else {
                if (input[10] < 4.0) {
                    var154 = 0.027651409;
                } else {
                    var154 = 0.0011731244;
                }
            }
        }
    }
    var var155;
    if (input[2] < 7.0) {
        if (input[5] < 10.0) {
            if (input[6] < 18.0) {
                var155 = -0.01943367;
            } else {
                if (input[4] < 11.0) {
                    var155 = -0.0045500533;
                } else {
                    var155 = 0.027201338;
                }
            }
        } else {
            if (input[2] < 1.67) {
                var155 = -0.0011262245;
            } else {
                if (input[5] < 18.0) {
                    var155 = -0.033909425;
                } else {
                    var155 = -0.0044119833;
                }
            }
        }
    } else {
        if (input[4] < 13.0) {
            if (input[5] < 6.0) {
                if (input[1] < 22.0) {
                    var155 = -0.025645358;
                } else {
                    var155 = 0.014794068;
                }
            } else {
                if (input[7] < 26.0) {
                    var155 = 0.025104765;
                } else {
                    var155 = -0.017217487;
                }
            }
        } else {
            if (input[2] < 7.33) {
                if (input[5] < 12.0) {
                    var155 = -0.019837987;
                } else {
                    var155 = 0.042856716;
                }
            } else {
                if (input[6] < 13.0) {
                    var155 = 0.027895277;
                } else {
                    var155 = -0.011142451;
                }
            }
        }
    }
    var var156;
    if (input[6] < 8.0) {
        var156 = 0.037484843;
    } else {
        if (input[1] < 17.0) {
            var156 = 0.03657907;
        } else {
            if (input[0] < 22.0) {
                var156 = 0.029202625;
            } else {
                if (input[0] < 26.0) {
                    var156 = -0.0148437945;
                } else {
                    var156 = -0.00014169682;
                }
            }
        }
    }
    var var157;
    if (input[2] < 19.0) {
        if (input[8] < 13.0) {
            if (input[3] < 15.0) {
                if (input[11] < 5.0) {
                    var157 = 0.0007137288;
                } else {
                    var157 = -0.034004398;
                }
            } else {
                if (input[6] < 19.0) {
                    var157 = -0.010587777;
                } else {
                    var157 = 0.020061232;
                }
            }
        } else {
            if (input[1] < 23.0) {
                if (input[4] < 12.0) {
                    var157 = 0.011410082;
                } else {
                    var157 = 0.049365647;
                }
            } else {
                if (input[5] < 13.0) {
                    var157 = 0.0045378427;
                } else {
                    var157 = -0.021361468;
                }
            }
        }
    } else {
        if (input[8] < 2.0) {
            var157 = 0.00047229067;
        } else {
            var157 = 0.033331674;
        }
    }
    var var158;
    if (input[6] < 9.0) {
        var158 = 0.036977183;
    } else {
        if (input[9] < 31.0) {
            if (input[8] < 12.0) {
                if (input[8] < 6.0) {
                    var158 = 0.0031703499;
                } else {
                    var158 = -0.041028917;
                }
            } else {
                if (input[3] < 12.67) {
                    var158 = -0.028205467;
                } else {
                    var158 = 0.025195593;
                }
            }
        } else {
            if (input[3] < 27.0) {
                if (input[2] < 13.33) {
                    var158 = 0.0019981225;
                } else {
                    var158 = -0.025295028;
                }
            } else {
                var158 = 0.03299219;
            }
        }
    }
    var var159;
    if (input[6] < 8.0) {
        var159 = 0.03887324;
    } else {
        if (input[19] < 1.0) {
            if (input[8] < 15.0) {
                if (input[3] < 15.67) {
                    var159 = -0.008806628;
                } else {
                    var159 = 0.0064789513;
                }
            } else {
                if (input[9] < 32.0) {
                    var159 = 0.031144751;
                } else {
                    var159 = -0.018654358;
                }
            }
        } else {
            if (input[6] < 19.0) {
                var159 = 0.034006026;
            } else {
                var159 = 0.0014292449;
            }
        }
    }
    var var160;
    if (input[4] < 17.0) {
        if (input[6] < 8.0) {
            var160 = 0.034836218;
        } else {
            if (input[9] < 31.0) {
                if (input[6] < 21.0) {
                    var160 = -0.023047969;
                } else {
                    var160 = 0.014689933;
                }
            } else {
                if (input[5] < 7.0) {
                    var160 = 0.011583208;
                } else {
                    var160 = -0.0021266132;
                }
            }
        }
    } else {
        var160 = -0.032364864;
    }
    var var161;
    if (input[4] < 18.0) {
        if (input[0] < 30.0) {
            if (input[4] < 13.0) {
                if (input[4] < 4.0) {
                    var161 = 0.02147988;
                } else {
                    var161 = -0.0022256298;
                }
            } else {
                if (input[7] < 29.0) {
                    var161 = 0.019168895;
                } else {
                    var161 = -0.013800784;
                }
            }
        } else {
            if (input[8] < 10.0) {
                var161 = 0.0068939338;
            } else {
                if (input[7] < 28.0) {
                    var161 = 0.00978479;
                } else {
                    var161 = -0.028037464;
                }
            }
        }
    } else {
        var161 = -0.034570344;
    }
    var var162;
    if (input[3] < 25.0) {
        if (input[6] < 8.0) {
            var162 = 0.03464451;
        } else {
            if (input[5] < 5.0) {
                if (input[4] < 6.0) {
                    var162 = -0.0066337213;
                } else {
                    var162 = 0.023504546;
                }
            } else {
                if (input[1] < 18.0) {
                    var162 = 0.032143407;
                } else {
                    var162 = -0.0089731235;
                }
            }
        }
    } else {
        if (input[1] < 21.0) {
            if (input[3] < 31.67) {
                var162 = 0.003861395;
            } else {
                var162 = -0.015461899;
            }
        } else {
            if (input[3] < 26.33) {
                var162 = 0.0072754854;
            } else {
                var162 = 0.037635203;
            }
        }
    }
    var var163;
    if (input[4] < 15.0) {
        if (input[6] < 23.0) {
            if (input[6] < 8.0) {
                var163 = 0.03254953;
            } else {
                if (input[21] < 1.0) {
                    var163 = -0.0014105967;
                } else {
                    var163 = 0.026365677;
                }
            }
        } else {
            if (input[4] < 11.0) {
                if (input[5] < 6.0) {
                    var163 = 0.0047128955;
                } else {
                    var163 = -0.01746342;
                }
            } else {
                if (input[24] < 2.0) {
                    var163 = 0.047167137;
                } else {
                    var163 = -0.010830629;
                }
            }
        }
    } else {
        if (input[6] < 30.0) {
            if (input[4] < 17.0) {
                if (input[5] < 14.0) {
                    var163 = -0.021184636;
                } else {
                    var163 = 0.0039952523;
                }
            } else {
                var163 = -0.030338097;
            }
        } else {
            var163 = 0.012907498;
        }
    }
    var var164;
    if (input[24] < 1.0) {
        if (input[10] < 5.0) {
            if (input[2] < 9.0) {
                var164 = -0.017894348;
            } else {
                var164 = 0.017140316;
            }
        } else {
            if (input[6] < 24.0) {
                var164 = -0.040267557;
            } else {
                var164 = -0.0018696366;
            }
        }
    } else {
        if (input[7] < 27.0) {
            if (input[10] < 4.0) {
                var164 = 0.051027622;
            } else {
                if (input[10] < 5.0) {
                    var164 = -0.011969867;
                } else {
                    var164 = 0.01897726;
                }
            }
        } else {
            if (input[5] < 6.0) {
                if (input[4] < 8.0) {
                    var164 = -0.0009693745;
                } else {
                    var164 = 0.03153771;
                }
            } else {
                if (input[10] < 5.0) {
                    var164 = -0.023710568;
                } else {
                    var164 = -0.00067221135;
                }
            }
        }
    }
    var var165;
    if (input[6] < 9.0) {
        var165 = 0.033053644;
    } else {
        if (input[9] < 31.0) {
            if (input[2] < 11.33) {
                if (input[6] < 22.0) {
                    var165 = -0.04529342;
                } else {
                    var165 = -0.0037463903;
                }
            } else {
                if (input[9] < 23.0) {
                    var165 = -0.029284028;
                } else {
                    var165 = 0.013508098;
                }
            }
        } else {
            if (input[5] < 8.0) {
                if (input[4] < 11.0) {
                    var165 = 0.00513656;
                } else {
                    var165 = 0.04790118;
                }
            } else {
                if (input[4] < 11.0) {
                    var165 = -0.02234762;
                } else {
                    var165 = -0.00047288436;
                }
            }
        }
    }
    var var166;
    if (input[0] < 30.0) {
        if (input[8] < 13.0) {
            if (input[1] < 24.0) {
                if (input[1] < 19.0) {
                    var166 = 0.013704411;
                } else {
                    var166 = -0.03733329;
                }
            } else {
                if (input[3] < 15.0) {
                    var166 = -0.01353161;
                } else {
                    var166 = 0.01221231;
                }
            }
        } else {
            if (input[7] < 29.0) {
                if (input[1] < 23.0) {
                    var166 = 0.03471384;
                } else {
                    var166 = 0.00954839;
                }
            } else {
                if (input[3] < 13.67) {
                    var166 = -0.0290037;
                } else {
                    var166 = 0.0036295482;
                }
            }
        }
    } else {
        if (input[7] < 29.0) {
            if (input[3] < 15.33) {
                if (input[3] < 8.33) {
                    var166 = -0.0053547;
                } else {
                    var166 = -0.035113994;
                }
            } else {
                var166 = -0.0002035383;
            }
        } else {
            if (input[3] < 8.0) {
                var166 = -0.019609587;
            } else {
                var166 = 0.015991924;
            }
        }
    }
    var var167;
    if (input[8] < 13.0) {
        if (input[6] < 8.0) {
            var167 = 0.0293029;
        } else {
            if (input[18] < 1.0) {
                if (input[2] < 18.67) {
                    var167 = -0.0186938;
                } else {
                    var167 = 0.020316768;
                }
            } else {
                if (input[6] < 17.0) {
                    var167 = 0.029914007;
                } else {
                    var167 = -0.0059778774;
                }
            }
        }
    } else {
        if (input[1] < 23.0) {
            if (input[4] < 12.0) {
                if (input[5] < 6.0) {
                    var167 = 0.017507324;
                } else {
                    var167 = -0.01743375;
                }
            } else {
                var167 = 0.049413882;
            }
        } else {
            if (input[4] < 19.0) {
                if (input[6] < 27.0) {
                    var167 = 0.003170826;
                } else {
                    var167 = 0.03956728;
                }
            } else {
                var167 = -0.024659064;
            }
        }
    }
    var var168;
    if (input[8] < 13.0) {
        if (input[3] < 19.33) {
            if (input[0] < 27.0) {
                if (input[7] < 29.0) {
                    var168 = -0.050575305;
                } else {
                    var168 = -0.0021504187;
                }
            } else {
                if (input[3] < 11.33) {
                    var168 = 0.012595253;
                } else {
                    var168 = -0.014541729;
                }
            }
        } else {
            if (input[2] < 13.0) {
                if (input[5] < 10.0) {
                    var168 = 0.041159492;
                } else {
                    var168 = 0.0056623616;
                }
            } else {
                if (input[3] < 25.0) {
                    var168 = -0.019210653;
                } else {
                    var168 = 0.013555755;
                }
            }
        }
    } else {
        if (input[0] < 28.0) {
            if (input[7] < 29.0) {
                if (input[8] < 14.0) {
                    var168 = 0.009058832;
                } else {
                    var168 = 0.045075294;
                }
            } else {
                if (input[4] < 13.0) {
                    var168 = 0.00040580131;
                } else {
                    var168 = -0.023437163;
                }
            }
        } else {
            if (input[4] < 13.0) {
                if (input[4] < 8.0) {
                    var168 = 0.0137998825;
                } else {
                    var168 = -0.034950763;
                }
            } else {
                if (input[20] < 1.0) {
                    var168 = 0.011997171;
                } else {
                    var168 = -0.026504865;
                }
            }
        }
    }
    var var169;
    if (input[24] < 1.0) {
        if (input[8] < 8.0) {
            var169 = -0.001164137;
        } else {
            var169 = -0.032992687;
        }
    } else {
        if (input[8] < 15.0) {
            if (input[6] < 24.0) {
                if (input[6] < 9.0) {
                    var169 = 0.026897619;
                } else {
                    var169 = -0.0001368834;
                }
            } else {
                if (input[0] < 28.0) {
                    var169 = -0.00578422;
                } else {
                    var169 = -0.03380693;
                }
            }
        } else {
            if (input[9] < 32.0) {
                if (input[24] < 2.0) {
                    var169 = 0.048026014;
                } else {
                    var169 = -0.008609631;
                }
            } else {
                var169 = -0.019387132;
            }
        }
    }
    var var170;
    if (input[0] < 30.0) {
        if (input[4] < 17.0) {
            if (input[0] < 22.0) {
                var170 = 0.028435258;
            } else {
                if (input[10] < 5.0) {
                    var170 = -0.007243021;
                } else {
                    var170 = 0.0052655498;
                }
            }
        } else {
            var170 = -0.024635075;
        }
    } else {
        if (input[6] < 27.0) {
            if (input[8] < 10.0) {
                var170 = 0.007733726;
            } else {
                if (input[4] < 7.0) {
                    var170 = -0.008330337;
                } else {
                    var170 = -0.038166124;
                }
            }
        } else {
            var170 = 0.028851321;
        }
    }
    var var171;
    if (input[1] < 19.0) {
        if (input[5] < 8.0) {
            if (input[5] < 3.0) {
                var171 = 0.017660018;
            } else {
                var171 = -0.005282666;
            }
        } else {
            var171 = 0.036679883;
        }
    } else {
        if (input[1] < 22.0) {
            if (input[5] < 9.0) {
                if (input[0] < 27.0) {
                    var171 = -0.05104924;
                } else {
                    var171 = -0.005671763;
                }
            } else {
                var171 = 0.008902643;
            }
        } else {
            if (input[3] < 27.0) {
                if (input[5] < 10.0) {
                    var171 = 0.0036146503;
                } else {
                    var171 = -0.0080975015;
                }
            } else {
                var171 = 0.03358863;
            }
        }
    }
    var var172;
    if (input[1] < 19.0) {
        if (input[5] < 8.0) {
            if (input[5] < 4.0) {
                var172 = 0.017309071;
            } else {
                var172 = -0.0047288984;
            }
        } else {
            var172 = 0.03616996;
        }
    } else {
        if (input[19] < 1.0) {
            if (input[6] < 30.0) {
                if (input[5] < 14.0) {
                    var172 = -0.0017238774;
                } else {
                    var172 = -0.021353653;
                }
            } else {
                var172 = 0.031355213;
            }
        } else {
            if (input[6] < 20.0) {
                var172 = 0.036285255;
            } else {
                var172 = -0.0017967323;
            }
        }
    }
    var var173;
    if (input[5] < 5.0) {
        if (input[8] < 5.0) {
            if (input[6] < 14.0) {
                var173 = 0.019684821;
            } else {
                var173 = -0.045109384;
            }
        } else {
            if (input[4] < 6.0) {
                if (input[0] < 25.0) {
                    var173 = 0.02546302;
                } else {
                    var173 = -0.0039011918;
                }
            } else {
                if (input[6] < 14.0) {
                    var173 = 0.002741374;
                } else {
                    var173 = 0.02627015;
                }
            }
        }
    } else {
        if (input[0] < 28.0) {
            if (input[0] < 26.0) {
                if (input[8] < 7.0) {
                    var173 = 0.031230567;
                } else {
                    var173 = -0.014973824;
                }
            } else {
                if (input[2] < 11.33) {
                    var173 = 0.030193223;
                } else {
                    var173 = -0.012299492;
                }
            }
        } else {
            if (input[5] < 12.0) {
                if (input[6] < 23.0) {
                    var173 = -0.031518828;
                } else {
                    var173 = 0.027691996;
                }
            } else {
                if (input[20] < 1.0) {
                    var173 = 0.011541429;
                } else {
                    var173 = -0.037714165;
                }
            }
        }
    }
    var var174;
    if (input[24] < 1.0) {
        if (input[2] < 14.0) {
            if (input[6] < 18.0) {
                var174 = -0.035293274;
            } else {
                if (input[2] < 9.33) {
                    var174 = -0.021051237;
                } else {
                    var174 = 0.010066159;
                }
            }
        } else {
            var174 = 0.003369466;
        }
    } else {
        if (input[5] < 1.0) {
            if (input[1] < 25.0) {
                var174 = 0.0031141266;
            } else {
                var174 = 0.028041346;
            }
        } else {
            if (input[6] < 9.0) {
                var174 = 0.02875021;
            } else {
                if (input[6] < 10.0) {
                    var174 = -0.032468062;
                } else {
                    var174 = 0.001873056;
                }
            }
        }
    }
    var var175;
    if (input[6] < 12.0) {
        if (input[3] < 22.33) {
            if (input[8] < 13.0) {
                if (input[6] < 8.0) {
                    var175 = 0.02238761;
                } else {
                    var175 = -0.024523932;
                }
            } else {
                if (input[3] < 19.67) {
                    var175 = 0.035877015;
                } else {
                    var175 = 0.00072110223;
                }
            }
        } else {
            var175 = 0.035210785;
        }
    } else {
        if (input[24] < 1.0) {
            if (input[3] < 19.67) {
                var175 = -0.028556157;
            } else {
                var175 = 0.0017096474;
            }
        } else {
            if (input[5] < 12.0) {
                if (input[8] < 14.0) {
                    var175 = -0.0074869543;
                } else {
                    var175 = 0.031556793;
                }
            } else {
                if (input[3] < 11.33) {
                    var175 = 0.019292966;
                } else {
                    var175 = -0.0073166722;
                }
            }
        }
    }
    var var176;
    if (input[11] < 5.0) {
        if (input[9] < 31.0) {
            if (input[1] < 19.0) {
                var176 = 0.019308867;
            } else {
                if (input[6] < 11.0) {
                    var176 = -0.002449646;
                } else {
                    var176 = -0.04124405;
                }
            }
        } else {
            if (input[5] < 13.0) {
                if (input[7] < 29.0) {
                    var176 = 0.04187153;
                } else {
                    var176 = 0.0009693182;
                }
            } else {
                var176 = -0.018339276;
            }
        }
    } else {
        if (input[5] < 6.0) {
            if (input[4] < 8.0) {
                if (input[1] < 25.0) {
                    var176 = -0.022558495;
                } else {
                    var176 = 0.0025381178;
                }
            } else {
                if (input[7] < 27.0) {
                    var176 = -0.0106461;
                } else {
                    var176 = 0.04108193;
                }
            }
        } else {
            if (input[3] < 18.33) {
                if (input[7] < 28.0) {
                    var176 = 0.031102244;
                } else {
                    var176 = -0.006920207;
                }
            } else {
                if (input[3] < 25.67) {
                    var176 = -0.03247177;
                } else {
                    var176 = 0.01860121;
                }
            }
        }
    }
    var var177;
    if (input[1] < 17.0) {
        var177 = 0.03425431;
    } else {
        if (input[1] < 22.0) {
            if (input[0] < 27.0) {
                if (input[5] < 8.0) {
                    var177 = -0.041630264;
                } else {
                    var177 = -0.004173547;
                }
            } else {
                if (input[5] < 10.0) {
                    var177 = -0.0022124464;
                } else {
                    var177 = 0.028065203;
                }
            }
        } else {
            if (input[1] < 26.0) {
                if (input[8] < 15.0) {
                    var177 = 0.0012457968;
                } else {
                    var177 = 0.03142398;
                }
            } else {
                if (input[4] < 13.0) {
                    var177 = 0.0034011889;
                } else {
                    var177 = -0.033512715;
                }
            }
        }
    }
    var var178;
    if (input[24] < 1.0) {
        if (input[8] < 8.0) {
            var178 = 0.0032203055;
        } else {
            if (input[11] < 5.0) {
                var178 = -0.004413403;
            } else {
                var178 = -0.03987994;
            }
        }
    } else {
        if (input[11] < 5.0) {
            if (input[9] < 31.0) {
                if (input[5] < 3.0) {
                    var178 = 0.018892577;
                } else {
                    var178 = -0.02567253;
                }
            } else {
                if (input[5] < 12.0) {
                    var178 = 0.044352677;
                } else {
                    var178 = 0.0069604367;
                }
            }
        } else {
            if (input[1] < 26.0) {
                if (input[8] < 15.0) {
                    var178 = -0.0008269707;
                } else {
                    var178 = 0.035904;
                }
            } else {
                if (input[9] < 31.0) {
                    var178 = -0.0049196845;
                } else {
                    var178 = -0.03775669;
                }
            }
        }
    }
    var var179;
    if (input[2] < 7.0) {
        if (input[4] < 13.0) {
            if (input[6] < 21.0) {
                if (input[3] < 14.67) {
                    var179 = -0.022189252;
                } else {
                    var179 = 0.010038313;
                }
            } else {
                var179 = 0.036883306;
            }
        } else {
            if (input[7] < 28.0) {
                var179 = 0.009373273;
            } else {
                var179 = -0.038763277;
            }
        }
    } else {
        if (input[6] < 8.0) {
            var179 = 0.03311299;
        } else {
            if (input[1] < 24.0) {
                if (input[1] < 17.0) {
                    var179 = 0.033896014;
                } else {
                    var179 = -0.024804555;
                }
            } else {
                if (input[0] < 30.0) {
                    var179 = 0.0054284553;
                } else {
                    var179 = -0.0178029;
                }
            }
        }
    }
    var var180;
    if (input[21] < 1.0) {
        if (input[0] < 22.0) {
            var180 = 0.026175758;
        } else {
            if (input[6] < 27.0) {
                if (input[0] < 30.0) {
                    var180 = -0.0011558837;
                } else {
                    var180 = -0.025434962;
                }
            } else {
                if (input[0] < 29.0) {
                    var180 = -0.017833393;
                } else {
                    var180 = 0.04661811;
                }
            }
        }
    } else {
        if (input[20] < 1.0) {
            var180 = 0.04447264;
        } else {
            if (input[0] < 29.0) {
                var180 = 0.0063038515;
            } else {
                var180 = -0.010103018;
            }
        }
    }
    var var181;
    if (input[0] < 22.0) {
        var181 = 0.027225003;
    } else {
        if (input[4] < 11.0) {
            if (input[4] < 4.0) {
                if (input[9] < 31.0) {
                    var181 = -0.017393857;
                } else {
                    var181 = 0.020394623;
                }
            } else {
                if (input[5] < 1.0) {
                    var181 = 0.016224025;
                } else {
                    var181 = -0.013290043;
                }
            }
        } else {
            if (input[5] < 10.0) {
                if (input[3] < 24.0) {
                    var181 = 0.033029288;
                } else {
                    var181 = -0.0312909;
                }
            } else {
                if (input[5] < 12.0) {
                    var181 = -0.02876538;
                } else {
                    var181 = 0.004777558;
                }
            }
        }
    }
    var var182;
    if (input[19] < 1.0) {
        if (input[0] < 28.0) {
            if (input[8] < 13.0) {
                if (input[8] < 4.0) {
                    var182 = 0.018755797;
                } else {
                    var182 = -0.013194472;
                }
            } else {
                if (input[4] < 16.0) {
                    var182 = 0.016270071;
                } else {
                    var182 = -0.019815065;
                }
            }
        } else {
            if (input[5] < 5.0) {
                if (input[6] < 17.0) {
                    var182 = -0.012004562;
                } else {
                    var182 = 0.025508363;
                }
            } else {
                if (input[6] < 29.0) {
                    var182 = -0.0142799765;
                } else {
                    var182 = 0.031535834;
                }
            }
        }
    } else {
        var182 = 0.027899807;
    }
    var var183;
    if (input[6] < 8.0) {
        var183 = 0.03239433;
    } else {
        if (input[1] < 17.0) {
            var183 = 0.03265667;
        } else {
            if (input[1] < 25.0) {
                if (input[6] < 20.0) {
                    var183 = -0.023848772;
                } else {
                    var183 = 0.006424002;
                }
            } else {
                if (input[21] < 1.0) {
                    var183 = -0.0013681626;
                } else {
                    var183 = 0.024521545;
                }
            }
        }
    }
    var var184;
    if (input[1] < 17.0) {
        var184 = 0.03310343;
    } else {
        if (input[6] < 8.0) {
            var184 = 0.026950995;
        } else {
            if (input[9] < 31.0) {
                if (input[8] < 9.0) {
                    var184 = -0.038904797;
                } else {
                    var184 = -0.0034071298;
                }
            } else {
                if (input[3] < 27.0) {
                    var184 = -0.0004458352;
                } else {
                    var184 = 0.03063567;
                }
            }
        }
    }
    var var185;
    if (input[5] < 6.0) {
        if (input[6] < 17.0) {
            if (input[4] < 7.0) {
                if (input[2] < 11.67) {
                    var185 = -0.009035375;
                } else {
                    var185 = 0.022960484;
                }
            } else {
                if (input[11] < 5.0) {
                    var185 = -0.04438598;
                } else {
                    var185 = 0.00015459894;
                }
            }
        } else {
            if (input[9] < 32.0) {
                if (input[8] < 9.0) {
                    var185 = -0.0034640224;
                } else {
                    var185 = 0.02789922;
                }
            } else {
                var185 = -0.015186478;
            }
        }
    } else {
        if (input[8] < 15.0) {
            if (input[4] < 13.0) {
                if (input[1] < 23.0) {
                    var185 = 0.017277071;
                } else {
                    var185 = -0.018507978;
                }
            } else {
                if (input[6] < 19.0) {
                    var185 = 0.009858678;
                } else {
                    var185 = -0.016010879;
                }
            }
        } else {
            if (input[1] < 26.0) {
                if (input[1] < 25.0) {
                    var185 = -0.011379959;
                } else {
                    var185 = 0.041353207;
                }
            } else {
                var185 = -0.019722726;
            }
        }
    }
    var var186;
    if (input[0] < 30.0) {
        if (input[8] < 6.0) {
            if (input[0] < 28.0) {
                if (input[5] < 4.0) {
                    var186 = 0.0038322478;
                } else {
                    var186 = 0.03828619;
                }
            } else {
                var186 = -0.002365371;
            }
        } else {
            if (input[10] < 3.0) {
                var186 = 0.028141035;
            } else {
                if (input[8] < 12.0) {
                    var186 = -0.014153826;
                } else {
                    var186 = 0.001545123;
                }
            }
        }
    } else {
        if (input[3] < 19.33) {
            if (input[6] < 21.0) {
                var186 = -0.038011517;
            } else {
                if (input[3] < 8.33) {
                    var186 = -0.022208465;
                } else {
                    var186 = 0.013079921;
                }
            }
        } else {
            var186 = 0.020773498;
        }
    }
    var var187;
    if (input[19] < 1.0) {
        if (input[0] < 22.0) {
            var187 = 0.025964042;
        } else {
            if (input[2] < 6.0) {
                if (input[7] < 28.0) {
                    var187 = 0.019153818;
                } else {
                    var187 = -0.03225232;
                }
            } else {
                if (input[15] < 1.0) {
                    var187 = 0.00039353655;
                } else {
                    var187 = -0.022913385;
                }
            }
        }
    } else {
        if (input[6] < 19.0) {
            var187 = 0.038117293;
        } else {
            var187 = -0.0008104182;
        }
    }
    var var188;
    if (input[3] < 15.67) {
        if (input[8] < 15.0) {
            if (input[3] < 11.33) {
                if (input[5] < 12.0) {
                    var188 = -0.0076140496;
                } else {
                    var188 = 0.010353803;
                }
            } else {
                if (input[5] < 10.0) {
                    var188 = -0.007010241;
                } else {
                    var188 = -0.0342693;
                }
            }
        } else {
            if (input[6] < 18.0) {
                var188 = -0.014564316;
            } else {
                if (input[4] < 17.0) {
                    var188 = 0.037914407;
                } else {
                    var188 = -0.004065895;
                }
            }
        }
    } else {
        if (input[3] < 16.33) {
            var188 = 0.04057818;
        } else {
            if (input[3] < 19.33) {
                if (input[4] < 11.0) {
                    var188 = -0.033575524;
                } else {
                    var188 = 0.017982686;
                }
            } else {
                if (input[8] < 14.0) {
                    var188 = 0.017837448;
                } else {
                    var188 = -0.019756388;
                }
            }
        }
    }
    var var189;
    if (input[21] < 1.0) {
        if (input[1] < 17.0) {
            var189 = 0.029396022;
        } else {
            if (input[9] < 31.0) {
                if (input[6] < 9.0) {
                    var189 = 0.030140925;
                } else {
                    var189 = -0.023009216;
                }
            } else {
                if (input[3] < 25.67) {
                    var189 = -0.0008486584;
                } else {
                    var189 = 0.028668;
                }
            }
        }
    } else {
        if (input[10] < 5.0) {
            var189 = 0.0032821142;
        } else {
            var189 = 0.037837118;
        }
    }
    var var190;
    if (input[4] < 4.0) {
        if (input[2] < 9.67) {
            var190 = 0.036310066;
        } else {
            if (input[6] < 14.0) {
                var190 = 0.020056799;
            } else {
                var190 = -0.014341627;
            }
        }
    } else {
        if (input[0] < 26.0) {
            if (input[20] < 1.0) {
                if (input[0] < 22.0) {
                    var190 = 0.01906318;
                } else {
                    var190 = -0.020631468;
                }
            } else {
                var190 = 0.02416401;
            }
        } else {
            if (input[2] < 8.33) {
                if (input[7] < 28.0) {
                    var190 = 0.030023227;
                } else {
                    var190 = -0.0080852285;
                }
            } else {
                if (input[4] < 5.0) {
                    var190 = -0.039803263;
                } else {
                    var190 = 0.01697637;
                }
            }
        }
    }
    var var191;
    if (input[5] < 16.0) {
        if (input[6] < 8.0) {
            var191 = 0.03063027;
        } else {
            if (input[6] < 10.0) {
                if (input[4] < 8.0) {
                    var191 = 0.005445288;
                } else {
                    var191 = -0.03667501;
                }
            } else {
                if (input[6] < 12.0) {
                    var191 = 0.029463923;
                } else {
                    var191 = -0.002046474;
                }
            }
        }
    } else {
        if (input[6] < 26.0) {
            var191 = -0.033099633;
        } else {
            var191 = -0.0017593995;
        }
    }
    var var192;
    if (input[2] < 6.0) {
        if (input[8] < 12.0) {
            var192 = 0.0055685183;
        } else {
            if (input[5] < 16.0) {
                var192 = -0.034727372;
            } else {
                var192 = 0.0003277406;
            }
        }
    } else {
        if (input[11] < 5.0) {
            if (input[0] < 27.0) {
                if (input[6] < 12.0) {
                    var192 = 0.025027914;
                } else {
                    var192 = -0.021149414;
                }
            } else {
                if (input[2] < 11.33) {
                    var192 = 0.04952109;
                } else {
                    var192 = -0.001305071;
                }
            }
        } else {
            if (input[24] < 1.0) {
                if (input[10] < 5.0) {
                    var192 = 0.006307413;
                } else {
                    var192 = -0.036111716;
                }
            } else {
                if (input[6] < 9.0) {
                    var192 = 0.030442704;
                } else {
                    var192 = -0.0006250016;
                }
            }
        }
    }
    var var193;
    if (input[7] < 26.0) {
        if (input[3] < 14.0) {
            if (input[5] < 12.0) {
                var193 = -0.030584428;
            } else {
                var193 = -0.0019574931;
            }
        } else {
            if (input[6] < 14.0) {
                if (input[3] < 18.67) {
                    var193 = 0.082834534;
                } else {
                    var193 = 0.01387274;
                }
            } else {
                if (input[3] < 19.33) {
                    var193 = -0.010943026;
                } else {
                    var193 = 0.01937804;
                }
            }
        }
    } else {
        if (input[5] < 6.0) {
            if (input[2] < 14.67) {
                if (input[4] < 9.0) {
                    var193 = 0.0077609182;
                } else {
                    var193 = 0.03509354;
                }
            } else {
                if (input[6] < 14.0) {
                    var193 = 0.008926541;
                } else {
                    var193 = -0.037975352;
                }
            }
        } else {
            if (input[5] < 12.0) {
                if (input[1] < 26.0) {
                    var193 = -0.018877057;
                } else {
                    var193 = 0.026457092;
                }
            } else {
                if (input[2] < 7.0) {
                    var193 = -0.022461751;
                } else {
                    var193 = 0.008819292;
                }
            }
        }
    }
    var var194;
    if (input[4] < 18.0) {
        if (input[3] < 11.0) {
            if (input[6] < 27.0) {
                if (input[4] < 15.0) {
                    var194 = -0.032709617;
                } else {
                    var194 = 0.0027291484;
                }
            } else {
                var194 = 0.031152118;
            }
        } else {
            if (input[6] < 8.0) {
                var194 = 0.028238242;
            } else {
                if (input[9] < 23.0) {
                    var194 = -0.025816724;
                } else {
                    var194 = 0.004457209;
                }
            }
        }
    } else {
        if (input[6] < 24.0) {
            var194 = -0.028387502;
        } else {
            var194 = -0.00021332882;
        }
    }
    var var195;
    if (input[4] < 17.0) {
        if (input[2] < 19.0) {
            if (input[2] < 17.0) {
                if (input[0] < 30.0) {
                    var195 = 0.005090439;
                } else {
                    var195 = -0.01367605;
                }
            } else {
                if (input[8] < 9.0) {
                    var195 = -0.05066542;
                } else {
                    var195 = 0.008194704;
                }
            }
        } else {
            var195 = 0.032090023;
        }
    } else {
        if (input[6] < 26.0) {
            var195 = -0.034535028;
        } else {
            var195 = -0.0007312311;
        }
    }
    var var196;
    if (input[5] < 16.0) {
        if (input[6] < 12.0) {
            if (input[7] < 19.0) {
                var196 = -0.011463887;
            } else {
                if (input[7] < 25.0) {
                    var196 = 0.045262057;
                } else {
                    var196 = 0.012850848;
                }
            }
        } else {
            if (input[6] < 17.0) {
                if (input[3] < 16.67) {
                    var196 = -0.033434104;
                } else {
                    var196 = 0.004019416;
                }
            } else {
                if (input[8] < 11.0) {
                    var196 = -0.011114932;
                } else {
                    var196 = 0.010084634;
                }
            }
        }
    } else {
        if (input[7] < 30.0) {
            var196 = -0.03207391;
        } else {
            var196 = 0.012372027;
        }
    }
    var var197;
    if (input[24] < 1.0) {
        if (input[11] < 5.0) {
            var197 = 0.0043594115;
        } else {
            var197 = -0.036177203;
        }
    } else {
        if (input[4] < 18.0) {
            if (input[7] < 28.0) {
                if (input[4] < 14.0) {
                    var197 = 0.0030466013;
                } else {
                    var197 = 0.06466206;
                }
            } else {
                if (input[2] < 17.0) {
                    var197 = 0.006020866;
                } else {
                    var197 = -0.024207572;
                }
            }
        } else {
            if (input[0] < 30.0) {
                var197 = -0.024995008;
            } else {
                var197 = -0.00042729365;
            }
        }
    }
    var var198;
    if (input[23] < 1.0) {
        if (input[0] < 30.0) {
            if (input[5] < 1.0) {
                if (input[1] < 25.0) {
                    var198 = 0.0009379322;
                } else {
                    var198 = 0.027782867;
                }
            } else {
                if (input[5] < 2.0) {
                    var198 = -0.023639768;
                } else {
                    var198 = 0.00032853152;
                }
            }
        } else {
            if (input[6] < 27.0) {
                if (input[4] < 16.0) {
                    var198 = -0.036093544;
                } else {
                    var198 = -0.00071929797;
                }
            } else {
                var198 = 0.015954914;
            }
        }
    } else {
        if (input[10] < 5.0) {
            if (input[0] < 27.0) {
                var198 = -0.011559081;
            } else {
                var198 = 0.0071824268;
            }
        } else {
            if (input[6] < 20.0) {
                if (input[16] < 1.0) {
                    var198 = 0.059415665;
                } else {
                    var198 = 0.010238602;
                }
            } else {
                var198 = -0.007634815;
            }
        }
    }
    var var199;
    if (input[4] < 18.0) {
        if (input[1] < 17.0) {
            var199 = 0.031699672;
        } else {
            if (input[1] < 22.0) {
                if (input[0] < 27.0) {
                    var199 = -0.027539736;
                } else {
                    var199 = 0.015744817;
                }
            } else {
                if (input[8] < 7.0) {
                    var199 = 0.023888314;
                } else {
                    var199 = 0.0025180643;
                }
            }
        }
    } else {
        if (input[8] < 15.0) {
            var199 = -0.026527274;
        } else {
            var199 = -0.0009846991;
        }
    }
    var var200;
    if (input[4] < 17.0) {
        if (input[19] < 1.0) {
            if (input[6] < 8.0) {
                var200 = 0.02655077;
            } else {
                if (input[6] < 17.0) {
                    var200 = -0.01126819;
                } else {
                    var200 = 0.000049472972;
                }
            }
        } else {
            if (input[6] < 19.0) {
                var200 = 0.031576533;
            } else {
                var200 = -0.0005374501;
            }
        }
    } else {
        if (input[6] < 25.0) {
            var200 = -0.03132161;
        } else {
            var200 = -0.0019321237;
        }
    }
    var var201;
    if (input[10] < 3.0) {
        if (input[6] < 14.0) {
            var201 = 0.036145058;
        } else {
            var201 = -0.0003053755;
        }
    } else {
        if (input[3] < 26.33) {
            if (input[2] < 14.67) {
                if (input[0] < 30.0) {
                    var201 = 0.0012203408;
                } else {
                    var201 = -0.014162242;
                }
            } else {
                if (input[10] < 5.0) {
                    var201 = -0.00086452084;
                } else {
                    var201 = -0.039203074;
                }
            }
        } else {
            if (input[0] < 24.0) {
                var201 = -0.0068804147;
            } else {
                var201 = 0.027836744;
            }
        }
    }
    var var202;
    if (input[19] < 1.0) {
        if (input[6] < 12.0) {
            if (input[5] < 3.0) {
                if (input[0] < 26.0) {
                    var202 = 0.018042954;
                } else {
                    var202 = -0.029970238;
                }
            } else {
                if (input[6] < 10.0) {
                    var202 = 0.0018365838;
                } else {
                    var202 = 0.034350283;
                }
            }
        } else {
            if (input[6] < 27.0) {
                if (input[5] < 14.0) {
                    var202 = -0.0031796508;
                } else {
                    var202 = -0.02233733;
                }
            } else {
                if (input[0] < 29.0) {
                    var202 = -0.014934334;
                } else {
                    var202 = 0.047038507;
                }
            }
        }
    } else {
        if (input[6] < 19.0) {
            var202 = 0.033774823;
        } else {
            var202 = 0.0049422546;
        }
    }
    var var203;
    if (input[1] < 26.0) {
        if (input[24] < 1.0) {
            if (input[11] < 5.0) {
                var203 = 0.004512353;
            } else {
                if (input[10] < 5.0) {
                    var203 = 0.0004528083;
                } else {
                    var203 = -0.029832223;
                }
            }
        } else {
            if (input[10] < 5.0) {
                if (input[18] < 1.0) {
                    var203 = -0.010123671;
                } else {
                    var203 = 0.022696374;
                }
            } else {
                if (input[6] < 23.0) {
                    var203 = 0.0047757034;
                } else {
                    var203 = 0.034141038;
                }
            }
        }
    } else {
        if (input[8] < 14.0) {
            var203 = -0.036165316;
        } else {
            var203 = -0.00064884627;
        }
    }
    var var204;
    if (input[1] < 19.0) {
        var204 = 0.0268958;
    } else {
        if (input[6] < 8.0) {
            var204 = 0.026991;
        } else {
            if (input[9] < 23.0) {
                var204 = -0.02642923;
            } else {
                if (input[3] < 27.0) {
                    var204 = -0.0022946892;
                } else {
                    var204 = 0.030701477;
                }
            }
        }
    }
    var var205;
    if (input[10] < 3.0) {
        if (input[5] < 5.0) {
            var205 = -0.0064714737;
        } else {
            var205 = 0.038988534;
        }
    } else {
        if (input[6] < 29.0) {
            if (input[3] < 11.0) {
                if (input[6] < 26.0) {
                    var205 = -0.02614528;
                } else {
                    var205 = 0.016370391;
                }
            } else {
                if (input[5] < 1.0) {
                    var205 = 0.018335458;
                } else {
                    var205 = -0.0023893728;
                }
            }
        } else {
            if (input[2] < 6.33) {
                var205 = -0.002706782;
            } else {
                var205 = 0.03248778;
            }
        }
    }
    var var206;
    if (input[24] < 1.0) {
        if (input[3] < 17.33) {
            var206 = -0.02598357;
        } else {
            if (input[7] < 29.0) {
                var206 = -0.014369798;
            } else {
                var206 = 0.014624568;
            }
        }
    } else {
        if (input[8] < 15.0) {
            if (input[6] < 24.0) {
                if (input[6] < 23.0) {
                    var206 = 0.001369425;
                } else {
                    var206 = 0.03943714;
                }
            } else {
                if (input[3] < 16.67) {
                    var206 = -0.032654975;
                } else {
                    var206 = 0.004409464;
                }
            }
        } else {
            if (input[1] < 26.0) {
                if (input[24] < 2.0) {
                    var206 = 0.05437186;
                } else {
                    var206 = -0.015317187;
                }
            } else {
                var206 = -0.019000612;
            }
        }
    }
    var var207;
    if (input[4] < 11.0) {
        if (input[5] < 1.0) {
            if (input[4] < 2.0) {
                var207 = -0.016942378;
            } else {
                var207 = 0.026543612;
            }
        } else {
            if (input[4] < 3.0) {
                var207 = 0.027630353;
            } else {
                if (input[5] < 2.0) {
                    var207 = -0.04512767;
                } else {
                    var207 = -0.007915318;
                }
            }
        }
    } else {
        if (input[5] < 10.0) {
            if (input[2] < 12.0) {
                if (input[3] < 15.0) {
                    var207 = 0.016625647;
                } else {
                    var207 = 0.06753896;
                }
            } else {
                if (input[3] < 24.0) {
                    var207 = 0.0003947605;
                } else {
                    var207 = -0.029514939;
                }
            }
        } else {
            if (input[2] < 7.0) {
                if (input[5] < 16.0) {
                    var207 = -0.02491453;
                } else {
                    var207 = -0.0023945244;
                }
            } else {
                if (input[5] < 12.0) {
                    var207 = -0.020317959;
                } else {
                    var207 = 0.008194367;
                }
            }
        }
    }
    var var208;
    if (input[24] < 1.0) {
        if (input[3] < 17.33) {
            var208 = -0.033772234;
        } else {
            if (input[10] < 5.0) {
                var208 = 0.011600977;
            } else {
                var208 = -0.012479056;
            }
        }
    } else {
        if (input[7] < 30.0) {
            if (input[5] < 16.0) {
                if (input[19] < 1.0) {
                    var208 = -0.001664757;
                } else {
                    var208 = 0.027720058;
                }
            } else {
                var208 = -0.030497545;
            }
        } else {
            if (input[5] < 13.0) {
                if (input[3] < 15.0) {
                    var208 = -0.020867089;
                } else {
                    var208 = 0.014840879;
                }
            } else {
                var208 = 0.0452754;
            }
        }
    }
    var var209;
    if (input[6] < 18.0) {
        if (input[3] < 17.67) {
            if (input[4] < 11.0) {
                if (input[6] < 17.0) {
                    var209 = -0.04040048;
                } else {
                    var209 = 0.004299791;
                }
            } else {
                if (input[5] < 11.0) {
                    var209 = 0.034234;
                } else {
                    var209 = -0.012286297;
                }
            }
        } else {
            if (input[0] < 24.0) {
                if (input[6] < 14.0) {
                    var209 = 0.0064616664;
                } else {
                    var209 = -0.04238228;
                }
            } else {
                if (input[6] < 17.0) {
                    var209 = 0.013902678;
                } else {
                    var209 = -0.013257869;
                }
            }
        }
    } else {
        if (input[5] < 9.0) {
            if (input[1] < 22.0) {
                var209 = -0.028876832;
            } else {
                if (input[4] < 11.0) {
                    var209 = 0.011245515;
                } else {
                    var209 = 0.042845685;
                }
            }
        } else {
            if (input[5] < 12.0) {
                if (input[8] < 14.0) {
                    var209 = -0.036136925;
                } else {
                    var209 = 0.03426775;
                }
            } else {
                if (input[2] < 7.0) {
                    var209 = -0.016280606;
                } else {
                    var209 = 0.018213518;
                }
            }
        }
    }
    var var210;
    if (input[22] < 1.0) {
        if (input[1] < 19.0) {
            var210 = 0.028456315;
        } else {
            if (input[21] < 1.0) {
                if (input[5] < 10.0) {
                    var210 = 0.006193631;
                } else {
                    var210 = -0.005563635;
                }
            } else {
                var210 = 0.03515699;
            }
        }
    } else {
        if (input[19] < 1.0) {
            if (input[3] < 18.67) {
                if (input[18] < 1.0) {
                    var210 = -0.03973115;
                } else {
                    var210 = -0.0073862835;
                }
            } else {
                var210 = 0.005505727;
            }
        } else {
            var210 = 0.021075932;
        }
    }
    var var211;
    if (input[1] < 26.0) {
        if (input[2] < 4.0) {
            if (input[6] < 26.0) {
                var211 = -0.024459727;
            } else {
                var211 = -0.00026491212;
            }
        } else {
            if (input[8] < 15.0) {
                if (input[4] < 13.0) {
                    var211 = -0.00032369304;
                } else {
                    var211 = 0.009889747;
                }
            } else {
                if (input[6] < 18.0) {
                    var211 = -0.0038733545;
                } else {
                    var211 = 0.040742226;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            var211 = -0.0016535356;
        } else {
            var211 = -0.032827478;
        }
    }
    var var212;
    if (input[24] < 1.0) {
        if (input[10] < 5.0) {
            if (input[10] < 4.0) {
                var212 = -0.006194568;
            } else {
                var212 = 0.016201926;
            }
        } else {
            if (input[3] < 11.33) {
                var212 = -0.0044352156;
            } else {
                var212 = -0.036510326;
            }
        }
    } else {
        if (input[6] < 27.0) {
            if (input[5] < 14.0) {
                if (input[4] < 11.0) {
                    var212 = -0.00013683637;
                } else {
                    var212 = 0.010515771;
                }
            } else {
                if (input[5] < 15.0) {
                    var212 = -0.028487531;
                } else {
                    var212 = -0.0092925355;
                }
            }
        } else {
            if (input[3] < 11.67) {
                var212 = 0.047479507;
            } else {
                var212 = -0.0015508117;
            }
        }
    }
    var var213;
    if (input[5] < 10.0) {
        if (input[4] < 11.0) {
            if (input[6] < 19.0) {
                if (input[6] < 9.0) {
                    var213 = 0.024788328;
                } else {
                    var213 = -0.007129499;
                }
            } else {
                if (input[2] < 8.33) {
                    var213 = -0.0193072;
                } else {
                    var213 = 0.032722116;
                }
            }
        } else {
            if (input[2] < 12.0) {
                if (input[2] < 9.67) {
                    var213 = 0.021892918;
                } else {
                    var213 = 0.06782779;
                }
            } else {
                var213 = -0.013950904;
            }
        }
    } else {
        if (input[6] < 19.0) {
            if (input[5] < 12.0) {
                if (input[2] < 10.67) {
                    var213 = -0.03171303;
                } else {
                    var213 = 0.021414699;
                }
            } else {
                if (input[7] < 29.0) {
                    var213 = 0.014529047;
                } else {
                    var213 = -0.019841192;
                }
            }
        } else {
            if (input[7] < 30.0) {
                if (input[7] < 26.0) {
                    var213 = 0.023011398;
                } else {
                    var213 = -0.043912705;
                }
            } else {
                if (input[5] < 13.0) {
                    var213 = -0.024913577;
                } else {
                    var213 = 0.04897538;
                }
            }
        }
    }
    var var214;
    if (input[1] < 17.0) {
        var214 = 0.029830834;
    } else {
        if (input[11] < 5.0) {
            if (input[8] < 12.0) {
                if (input[8] < 7.0) {
                    var214 = 0.02084562;
                } else {
                    var214 = -0.016039034;
                }
            } else {
                if (input[0] < 27.0) {
                    var214 = -0.010994279;
                } else {
                    var214 = 0.03628967;
                }
            }
        } else {
            if (input[1] < 26.0) {
                if (input[24] < 1.0) {
                    var214 = -0.018068833;
                } else {
                    var214 = 0.0006260427;
                }
            } else {
                if (input[1] < 28.0) {
                    var214 = -0.031519007;
                } else {
                    var214 = -0.0033654745;
                }
            }
        }
    }
    var var215;
    if (input[0] < 30.0) {
        if (input[0] < 27.0) {
            if (input[18] < 1.0) {
                if (input[0] < 22.0) {
                    var215 = 0.025045091;
                } else {
                    var215 = -0.008454682;
                }
            } else {
                var215 = 0.027982617;
            }
        } else {
            if (input[11] < 5.0) {
                if (input[8] < 12.0) {
                    var215 = 0.0004923668;
                } else {
                    var215 = 0.054434665;
                }
            } else {
                if (input[5] < 12.0) {
                    var215 = -0.0055325073;
                } else {
                    var215 = 0.013968239;
                }
            }
        }
    } else {
        if (input[8] < 10.0) {
            var215 = 0.018799094;
        } else {
            if (input[5] < 4.0) {
                var215 = 0.012645947;
            } else {
                if (input[5] < 17.0) {
                    var215 = -0.036907587;
                } else {
                    var215 = -0.0040500625;
                }
            }
        }
    }
    var var216;
    if (input[4] < 6.0) {
        if (input[0] < 25.0) {
            if (input[1] < 24.0) {
                var216 = -0.003364265;
            } else {
                var216 = 0.023016041;
            }
        } else {
            if (input[4] < 4.0) {
                if (input[2] < 8.0) {
                    var216 = 0.01718075;
                } else {
                    var216 = -0.015502996;
                }
            } else {
                if (input[6] < 19.0) {
                    var216 = -0.044723466;
                } else {
                    var216 = 0.007404519;
                }
            }
        }
    } else {
        if (input[5] < 5.0) {
            if (input[11] < 5.0) {
                var216 = 0.0014676767;
            } else {
                if (input[6] < 14.0) {
                    var216 = 0.0036686093;
                } else {
                    var216 = 0.030260472;
                }
            }
        } else {
            if (input[7] < 26.0) {
                if (input[5] < 7.0) {
                    var216 = -0.012139972;
                } else {
                    var216 = 0.03055313;
                }
            } else {
                if (input[4] < 14.0) {
                    var216 = 0.0016720807;
                } else {
                    var216 = -0.014328708;
                }
            }
        }
    }
    var var217;
    if (input[0] < 28.0) {
        if (input[8] < 13.0) {
            if (input[3] < 19.67) {
                if (input[0] < 27.0) {
                    var217 = -0.036453806;
                } else {
                    var217 = 0.008121663;
                }
            } else {
                if (input[3] < 21.33) {
                    var217 = 0.040243972;
                } else {
                    var217 = 0.0010965347;
                }
            }
        } else {
            if (input[10] < 5.0) {
                if (input[10] < 3.0) {
                    var217 = 0.021869116;
                } else {
                    var217 = -0.021558926;
                }
            } else {
                if (input[3] < 13.33) {
                    var217 = 0.011068661;
                } else {
                    var217 = 0.048808493;
                }
            }
        }
    } else {
        if (input[20] < 1.0) {
            if (input[16] < 1.0) {
                if (input[6] < 30.0) {
                    var217 = -0.0045963884;
                } else {
                    var217 = 0.03294178;
                }
            } else {
                var217 = 0.032464877;
            }
        } else {
            if (input[15] < 1.0) {
                if (input[24] < 4.0) {
                    var217 = -0.030142797;
                } else {
                    var217 = 0.019260824;
                }
            } else {
                if (input[3] < 11.67) {
                    var217 = -0.05440216;
                } else {
                    var217 = -0.0018039391;
                }
            }
        }
    }
    var var218;
    if (input[5] < 10.0) {
        if (input[6] < 19.0) {
            if (input[0] < 29.0) {
                if (input[2] < 17.0) {
                    var218 = 0.010375026;
                } else {
                    var218 = -0.020781292;
                }
            } else {
                if (input[3] < 17.33) {
                    var218 = -0.02835369;
                } else {
                    var218 = 0.0070978566;
                }
            }
        } else {
            if (input[0] < 27.0) {
                if (input[3] < 21.0) {
                    var218 = -0.022876237;
                } else {
                    var218 = 0.0031200033;
                }
            } else {
                if (input[10] < 5.0) {
                    var218 = -0.010361421;
                } else {
                    var218 = 0.05570183;
                }
            }
        }
    } else {
        if (input[4] < 9.0) {
            if (input[0] < 28.0) {
                var218 = -0.0028016483;
            } else {
                var218 = 0.037236642;
            }
        } else {
            if (input[10] < 3.0) {
                var218 = 0.022970755;
            } else {
                if (input[3] < 25.67) {
                    var218 = -0.017069485;
                } else {
                    var218 = 0.01578934;
                }
            }
        }
    }
    var var219;
    if (input[24] < 1.0) {
        if (input[11] < 5.0) {
            var219 = 0.0063220276;
        } else {
            if (input[3] < 11.33) {
                var219 = -0.0052887383;
            } else {
                var219 = -0.028962592;
            }
        }
    } else {
        if (input[8] < 15.0) {
            if (input[15] < 1.0) {
                if (input[21] < 1.0) {
                    var219 = 0.002583707;
                } else {
                    var219 = 0.039007846;
                }
            } else {
                if (input[3] < 19.0) {
                    var219 = -0.025738388;
                } else {
                    var219 = 0.013636375;
                }
            }
        } else {
            if (input[1] < 25.0) {
                var219 = -0.011664388;
            } else {
                if (input[24] < 2.0) {
                    var219 = 0.046294495;
                } else {
                    var219 = -0.007993591;
                }
            }
        }
    }
    var var220;
    var220 = sigmoid(var0 + var1 + var2 + var3 + var4 + var5 + var6 + var7 + var8 + var9 + var10 + var11 + var12 + var13 + var14 + var15 + var16 + var17 + var18 + var19 + var20 + var21 + var22 + var23 + var24 + var25 + var26 + var27 + var28 + var29 + var30 + var31 + var32 + var33 + var34 + var35 + var36 + var37 + var38 + var39 + var40 + var41 + var42 + var43 + var44 + var45 + var46 + var47 + var48 + var49 + var50 + var51 + var52 + var53 + var54 + var55 + var56 + var57 + var58 + var59 + var60 + var61 + var62 + var63 + var64 + var65 + var66 + var67 + var68 + var69 + var70 + var71 + var72 + var73 + var74 + var75 + var76 + var77 + var78 + var79 + var80 + var81 + var82 + var83 + var84 + var85 + var86 + var87 + var88 + var89 + var90 + var91 + var92 + var93 + var94 + var95 + var96 + var97 + var98 + var99 + var100 + var101 + var102 + var103 + var104 + var105 + var106 + var107 + var108 + var109 + var110 + var111 + var112 + var113 + var114 + var115 + var116 + var117 + var118 + var119 + var120 + var121 + var122 + var123 + var124 + var125 + var126 + var127 + var128 + var129 + var130 + var131 + var132 + var133 + var134 + var135 + var136 + var137 + var138 + var139 + var140 + var141 + var142 + var143 + var144 + var145 + var146 + var147 + var148 + var149 + var150 + var151 + var152 + var153 + var154 + var155 + var156 + var157 + var158 + var159 + var160 + var161 + var162 + var163 + var164 + var165 + var166 + var167 + var168 + var169 + var170 + var171 + var172 + var173 + var174 + var175 + var176 + var177 + var178 + var179 + var180 + var181 + var182 + var183 + var184 + var185 + var186 + var187 + var188 + var189 + var190 + var191 + var192 + var193 + var194 + var195 + var196 + var197 + var198 + var199 + var200 + var201 + var202 + var203 + var204 + var205 + var206 + var207 + var208 + var209 + var210 + var211 + var212 + var213 + var214 + var215 + var216 + var217 + var218 + var219);
    return [1.0 - var220, var220];
}
function sigmoid(x) {
    if (x < 0.0) {
        var z = Math.exp(x);
        return z / (1.0 + z);
    }
    return 1.0 / (1.0 + Math.exp(-x));
}
export const MODEL_FEATURES = [
  "MMSCORE",
  "MOCA",
  "ADAS_TOT",
  "ADAS_13",
  "LIMMTOTAL",
  "LDELTOTAL",
  "CATANIMSC",
  "BNTTOTAL",
  "AVDELTOT",
  "MINTTOTAL",
  "CLOCKSCOR",
  "COPYSCOR",
  "NPIA",
  "NPIB",
  "NPIC",
  "NPID",
  "NPIE",
  "NPIF",
  "NPIG",
  "NPIH",
  "NPII",
  "NPIJ",
  "NPIK",
  "NPIL",
  "NPIQ_COUNT"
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
