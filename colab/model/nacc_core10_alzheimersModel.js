// AUTO-GENERATED FULL NACC OFFLINE MODEL (XGB_d4, core_screening, n=169,433)
// Features expected in exact order: ["NACCAGE", "EDUC", "NACCSEX", "NACCMMSE", "NACCMOCA", "FAQ_CLEAN", "NPI_COUNT", "NACCGDS", "NACCFAM", "DEP2YRS"]
function scoreRaw(input) {
    var var0;
    if (input[5] < 4.0) {
        if (input[3] < 25.0) {
            if (input[5] < 1.0) {
                if (input[3] < 20.0) {
                    var0 = 0.08032787;
                } else {
                    var0 = -0.034840427;
                }
            } else {
                if (input[1] < 9.0) {
                    var0 = 0.02345679;
                } else {
                    var0 = 0.078964405;
                }
            }
        } else {
            if (input[5] < 2.0) {
                if (input[5] < 1.0) {
                    var0 = -0.09645541;
                } else {
                    var0 = -0.08290156;
                }
            } else {
                if (input[3] < 28.0) {
                    var0 = 0.0073094866;
                } else {
                    var0 = -0.056200903;
                }
            }
        }
    } else {
        if (input[5] < 7.0) {
            if (input[3] < 28.0) {
                if (input[3] < 26.0) {
                    var0 = 0.08957952;
                } else {
                    var0 = 0.05510949;
                }
            } else {
                if (input[3] < 29.0) {
                    var0 = 0.025185797;
                } else {
                    var0 = -0.041762453;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 12.0) {
                    var0 = 0.08429941;
                } else {
                    var0 = 0.09836945;
                }
            } else {
                if (input[5] < 12.0) {
                    var0 = 0.018337408;
                } else {
                    var0 = 0.07212389;
                }
            }
        }
    }
    var var1;
    if (input[5] < 4.0) {
        if (input[3] < 25.0) {
            if (input[5] < 1.0) {
                if (input[3] < 21.0) {
                    var1 = 0.06918368;
                } else {
                    var1 = -0.036439504;
                }
            } else {
                if (input[1] < 11.0) {
                    var1 = 0.02853976;
                } else {
                    var1 = 0.07688273;
                }
            }
        } else {
            if (input[4] < 19.0) {
                if (input[5] < 1.0) {
                    var1 = -0.01616511;
                } else {
                    var1 = 0.072012894;
                }
            } else {
                if (input[5] < 2.0) {
                    var1 = -0.091826744;
                } else {
                    var1 = -0.053071458;
                }
            }
        }
    } else {
        if (input[5] < 7.0) {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var1 = 0.05459843;
                } else {
                    var1 = -0.04320586;
                }
            } else {
                if (input[6] < 8.0) {
                    var1 = -0.08047553;
                } else {
                    var1 = 0.0045345454;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var1 = 0.09215;
                } else {
                    var1 = 0.0018638168;
                }
            } else {
                if (input[5] < 11.0) {
                    var1 = 0.012544759;
                } else {
                    var1 = 0.06442426;
                }
            }
        }
    }
    var var2;
    if (input[5] < 4.0) {
        if (input[5] < 2.0) {
            if (input[4] < 17.0) {
                if (input[4] < 13.0) {
                    var2 = 0.07870445;
                } else {
                    var2 = -0.0038253535;
                }
            } else {
                if (input[6] < 1.0) {
                    var2 = -0.0895346;
                } else {
                    var2 = -0.08052679;
                }
            }
        } else {
            if (input[4] < 22.0) {
                if (input[4] < 20.0) {
                    var2 = 0.07272609;
                } else {
                    var2 = 0.01329916;
                }
            } else {
                if (input[4] < 27.0) {
                    var2 = -0.032812275;
                } else {
                    var2 = -0.08825945;
                }
            }
        }
    } else {
        if (input[5] < 7.0) {
            if (input[4] < 27.0) {
                if (input[4] < 23.0) {
                    var2 = 0.077559635;
                } else {
                    var2 = 0.029405197;
                }
            } else {
                if (input[0] < 67.0) {
                    var2 = -0.037545994;
                } else {
                    var2 = -0.08312922;
                }
            }
        } else {
            if (input[5] < 12.0) {
                if (input[4] < 27.0) {
                    var2 = 0.07450853;
                } else {
                    var2 = -0.017201526;
                }
            } else {
                if (input[4] < 27.0) {
                    var2 = 0.0895569;
                } else {
                    var2 = 0.034081712;
                }
            }
        }
    }
    var var3;
    if (input[5] < 4.0) {
        if (input[3] < 25.0) {
            if (input[3] < 23.0) {
                if (input[1] < 11.0) {
                    var3 = 0.021152252;
                } else {
                    var3 = 0.071527354;
                }
            } else {
                if (input[5] < 1.0) {
                    var3 = -0.041571062;
                } else {
                    var3 = 0.052708924;
                }
            }
        } else {
            if (input[4] < 20.0) {
                if (input[5] < 1.0) {
                    var3 = -0.028372455;
                } else {
                    var3 = 0.061869353;
                }
            } else {
                if (input[5] < 2.0) {
                    var3 = -0.084447354;
                } else {
                    var3 = -0.051349342;
                }
            }
        }
    } else {
        if (input[5] < 8.0) {
            if (input[3] < 27.0) {
                if (input[3] < 25.0) {
                    var3 = 0.08614214;
                } else {
                    var3 = 0.06151694;
                }
            } else {
                if (input[4] < 23.0) {
                    var3 = 0.07587349;
                } else {
                    var3 = -0.005768417;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var3 = 0.08520977;
                } else {
                    var3 = 0.01633293;
                }
            } else {
                if (input[5] < 12.0) {
                    var3 = 0.008035383;
                } else {
                    var3 = 0.061943676;
                }
            }
        }
    }
    var var4;
    if (input[5] < 4.0) {
        if (input[3] < 25.0) {
            if (input[5] < 1.0) {
                if (input[3] < 21.0) {
                    var4 = 0.0655024;
                } else {
                    var4 = -0.030812709;
                }
            } else {
                if (input[3] < 24.0) {
                    var4 = 0.07427856;
                } else {
                    var4 = 0.04169654;
                }
            }
        } else {
            if (input[4] < 19.0) {
                if (input[5] < 1.0) {
                    var4 = -0.011293068;
                } else {
                    var4 = 0.06602285;
                }
            } else {
                if (input[5] < 2.0) {
                    var4 = -0.08116854;
                } else {
                    var4 = -0.047283776;
                }
            }
        }
    } else {
        if (input[5] < 8.0) {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var4 = 0.052554604;
                } else {
                    var4 = -0.033784207;
                }
            } else {
                if (input[0] < 69.0) {
                    var4 = -0.04219818;
                } else {
                    var4 = -0.08082744;
                }
            }
        } else {
            if (input[3] < 30.0) {
                if (input[4] < 27.0) {
                    var4 = 0.08171095;
                } else {
                    var4 = 0.019210601;
                }
            } else {
                if (input[2] < 2.0) {
                    var4 = 0.030629894;
                } else {
                    var4 = -0.023753768;
                }
            }
        }
    }
    var var5;
    if (input[6] < 2.0) {
        if (input[3] < 26.0) {
            if (input[3] < 24.0) {
                if (input[1] < 12.0) {
                    var5 = 0.05214051;
                } else {
                    var5 = 0.07708088;
                }
            } else {
                if (input[1] < 16.0) {
                    var5 = -0.0061073746;
                } else {
                    var5 = 0.04358096;
                }
            }
        } else {
            if (input[4] < 20.0) {
                if (input[4] < 17.0) {
                    var5 = 0.06973978;
                } else {
                    var5 = 0.018240849;
                }
            } else {
                if (input[6] < 1.0) {
                    var5 = -0.07489651;
                } else {
                    var5 = -0.05696125;
                }
            }
        }
    } else {
        if (input[3] < 29.0) {
            if (input[4] < 27.0) {
                if (input[3] < 26.0) {
                    var5 = 0.08015873;
                } else {
                    var5 = 0.046185534;
                }
            } else {
                if (input[6] < 6.0) {
                    var5 = -0.07719143;
                } else {
                    var5 = -0.04024879;
                }
            }
        } else {
            if (input[6] < 6.0) {
                if (input[3] < 30.0) {
                    var5 = -0.05279256;
                } else {
                    var5 = -0.07191334;
                }
            } else {
                if (input[3] < 30.0) {
                    var5 = 0.03079899;
                } else {
                    var5 = -0.023540538;
                }
            }
        }
    }
    var var6;
    if (input[6] < 2.0) {
        if (input[3] < 26.0) {
            if (input[3] < 24.0) {
                if (input[1] < 12.0) {
                    var6 = 0.04917125;
                } else {
                    var6 = 0.07448752;
                }
            } else {
                if (input[1] < 15.0) {
                    var6 = -0.004848102;
                } else {
                    var6 = 0.038663812;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[3] < 29.0) {
                    var6 = -0.06533727;
                } else {
                    var6 = -0.07856122;
                }
            } else {
                if (input[3] < 29.0) {
                    var6 = -0.038015448;
                } else {
                    var6 = -0.07589334;
                }
            }
        }
    } else {
        if (input[3] < 29.0) {
            if (input[3] < 26.0) {
                if (input[3] < 24.0) {
                    var6 = 0.078871295;
                } else {
                    var6 = 0.06926657;
                }
            } else {
                if (input[6] < 4.0) {
                    var6 = 0.007296213;
                } else {
                    var6 = 0.054722156;
                }
            }
        } else {
            if (input[6] < 6.0) {
                if (input[2] < 2.0) {
                    var6 = -0.0485796;
                } else {
                    var6 = -0.069025345;
                }
            } else {
                if (input[3] < 30.0) {
                    var6 = 0.029594053;
                } else {
                    var6 = -0.025946775;
                }
            }
        }
    }
    var var7;
    if (input[5] < 4.0) {
        if (input[3] < 25.0) {
            if (input[5] < 1.0) {
                if (input[3] < 19.0) {
                    var7 = 0.07509276;
                } else {
                    var7 = -0.02794525;
                }
            } else {
                if (input[5] < 2.0) {
                    var7 = 0.032846536;
                } else {
                    var7 = 0.06737873;
                }
            }
        } else {
            if (input[5] < 2.0) {
                if (input[3] < 27.0) {
                    var7 = -0.05460611;
                } else {
                    var7 = -0.07452041;
                }
            } else {
                if (input[3] < 28.0) {
                    var7 = 0.014593546;
                } else {
                    var7 = -0.044243228;
                }
            }
        }
    } else {
        if (input[5] < 8.0) {
            if (input[3] < 28.0) {
                if (input[0] < 91.0) {
                    var7 = 0.06583708;
                } else {
                    var7 = -0.0016611529;
                }
            } else {
                if (input[3] < 29.0) {
                    var7 = 0.023401989;
                } else {
                    var7 = -0.02698102;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 13.0) {
                    var7 = 0.067809746;
                } else {
                    var7 = 0.07775868;
                }
            } else {
                if (input[5] < 12.0) {
                    var7 = 0.013989967;
                } else {
                    var7 = 0.060426712;
                }
            }
        }
    }
    var var8;
    if (input[5] < 4.0) {
        if (input[3] < 26.0) {
            if (input[5] < 1.0) {
                if (input[3] < 21.0) {
                    var8 = 0.057918757;
                } else {
                    var8 = -0.04219437;
                }
            } else {
                if (input[1] < 9.0) {
                    var8 = -0.0011699777;
                } else {
                    var8 = 0.055045277;
                }
            }
        } else {
            if (input[4] < 19.0) {
                if (input[5] < 1.0) {
                    var8 = -0.008169309;
                } else {
                    var8 = 0.061508697;
                }
            } else {
                if (input[5] < 2.0) {
                    var8 = -0.07275509;
                } else {
                    var8 = -0.04393232;
                }
            }
        }
    } else {
        if (input[5] < 8.0) {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var8 = 0.046119027;
                } else {
                    var8 = -0.024167955;
                }
            } else {
                if (input[6] < 8.0) {
                    var8 = -0.065611415;
                } else {
                    var8 = 0.0046992875;
                }
            }
        } else {
            if (input[3] < 30.0) {
                if (input[4] < 27.0) {
                    var8 = 0.074038;
                } else {
                    var8 = 0.013158122;
                }
            } else {
                if (input[2] < 2.0) {
                    var8 = 0.036005996;
                } else {
                    var8 = -0.01741385;
                }
            }
        }
    }
    var var9;
    if (input[5] < 4.0) {
        if (input[3] < 25.0) {
            if (input[5] < 1.0) {
                if (input[3] < 19.0) {
                    var9 = 0.071454324;
                } else {
                    var9 = -0.023304341;
                }
            } else {
                if (input[5] < 2.0) {
                    var9 = 0.032211136;
                } else {
                    var9 = 0.06239718;
                }
            }
        } else {
            if (input[4] < 20.0) {
                if (input[5] < 1.0) {
                    var9 = -0.021147711;
                } else {
                    var9 = 0.057270955;
                }
            } else {
                if (input[5] < 2.0) {
                    var9 = -0.07077783;
                } else {
                    var9 = -0.040506896;
                }
            }
        }
    } else {
        if (input[5] < 7.0) {
            if (input[3] < 27.0) {
                if (input[0] < 92.0) {
                    var9 = 0.06493133;
                } else {
                    var9 = -0.0021602155;
                }
            } else {
                if (input[4] < 23.0) {
                    var9 = 0.06517679;
                } else {
                    var9 = -0.012934609;
                }
            }
        } else {
            if (input[5] < 11.0) {
                if (input[4] < 27.0) {
                    var9 = 0.058087487;
                } else {
                    var9 = -0.031011274;
                }
            } else {
                if (input[3] < 29.0) {
                    var9 = 0.07313629;
                } else {
                    var9 = 0.050308984;
                }
            }
        }
    }
    var var10;
    if (input[5] < 4.0) {
        if (input[3] < 26.0) {
            if (input[5] < 1.0) {
                if (input[3] < 20.0) {
                    var10 = 0.06272225;
                } else {
                    var10 = -0.03623495;
                }
            } else {
                if (input[1] < 9.0) {
                    var10 = -0.009681404;
                } else {
                    var10 = 0.051238175;
                }
            }
        } else {
            if (input[4] < 20.0) {
                if (input[5] < 1.0) {
                    var10 = -0.021200111;
                } else {
                    var10 = 0.052301764;
                }
            } else {
                if (input[5] < 2.0) {
                    var10 = -0.069222726;
                } else {
                    var10 = -0.042218346;
                }
            }
        }
    } else {
        if (input[5] < 8.0) {
            if (input[3] < 27.0) {
                if (input[1] < 11.0) {
                    var10 = 0.03642288;
                } else {
                    var10 = 0.06647801;
                }
            } else {
                if (input[4] < 23.0) {
                    var10 = 0.06463825;
                } else {
                    var10 = -0.005993984;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var10 = 0.07058952;
                } else {
                    var10 = 0.010895713;
                }
            } else {
                if (input[5] < 12.0) {
                    var10 = 0.0060637235;
                } else {
                    var10 = 0.0521716;
                }
            }
        }
    }
    var var11;
    if (input[5] < 4.0) {
        if (input[3] < 26.0) {
            if (input[3] < 23.0) {
                if (input[1] < 11.0) {
                    var11 = 0.0075286813;
                } else {
                    var11 = 0.055772107;
                }
            } else {
                if (input[5] < 1.0) {
                    var11 = -0.04303454;
                } else {
                    var11 = 0.029995129;
                }
            }
        } else {
            if (input[4] < 19.0) {
                if (input[1] < 16.0) {
                    var11 = -0.013983922;
                } else {
                    var11 = 0.058686372;
                }
            } else {
                if (input[5] < 2.0) {
                    var11 = -0.06747194;
                } else {
                    var11 = -0.03900373;
                }
            }
        }
    } else {
        if (input[5] < 9.0) {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var11 = 0.044044133;
                } else {
                    var11 = -0.019883215;
                }
            } else {
                if (input[0] < 72.0) {
                    var11 = -0.033504937;
                } else {
                    var11 = -0.07329213;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var11 = 0.06917585;
                } else {
                    var11 = 0.019672753;
                }
            } else {
                if (input[5] < 12.0) {
                    var11 = 0.0065566446;
                } else {
                    var11 = 0.050390895;
                }
            }
        }
    }
    var var12;
    if (input[5] < 4.0) {
        if (input[3] < 26.0) {
            if (input[5] < 1.0) {
                if (input[3] < 21.0) {
                    var12 = 0.049919415;
                } else {
                    var12 = -0.03595306;
                }
            } else {
                if (input[5] < 2.0) {
                    var12 = 0.017324625;
                } else {
                    var12 = 0.054454554;
                }
            }
        } else {
            if (input[4] < 21.0) {
                if (input[5] < 1.0) {
                    var12 = -0.028369976;
                } else {
                    var12 = 0.049599063;
                }
            } else {
                if (input[5] < 2.0) {
                    var12 = -0.06606052;
                } else {
                    var12 = -0.040031593;
                }
            }
        }
    } else {
        if (input[5] < 7.0) {
            if (input[3] < 28.0) {
                if (input[3] < 26.0) {
                    var12 = 0.06360491;
                } else {
                    var12 = 0.036091324;
                }
            } else {
                if (input[4] < 23.0) {
                    var12 = 0.059056904;
                } else {
                    var12 = -0.01940028;
                }
            }
        } else {
            if (input[5] < 12.0) {
                if (input[4] < 27.0) {
                    var12 = 0.054147016;
                } else {
                    var12 = -0.025367094;
                }
            } else {
                if (input[3] < 29.0) {
                    var12 = 0.06844917;
                } else {
                    var12 = 0.04684355;
                }
            }
        }
    }
    var var13;
    if (input[5] < 4.0) {
        if (input[3] < 27.0) {
            if (input[5] < 1.0) {
                if (input[3] < 21.0) {
                    var13 = 0.04611185;
                } else {
                    var13 = -0.041804504;
                }
            } else {
                if (input[0] < 85.0) {
                    var13 = 0.04188187;
                } else {
                    var13 = -0.006241144;
                }
            }
        } else {
            if (input[4] < 20.0) {
                if (input[4] < 16.0) {
                    var13 = 0.051263846;
                } else {
                    var13 = -0.01654534;
                }
            } else {
                if (input[5] < 2.0) {
                    var13 = -0.064951584;
                } else {
                    var13 = -0.040840644;
                }
            }
        }
    } else {
        if (input[5] < 8.0) {
            if (input[3] < 27.0) {
                if (input[3] < 25.0) {
                    var13 = 0.065513544;
                } else {
                    var13 = 0.045164015;
                }
            } else {
                if (input[4] < 23.0) {
                    var13 = 0.05924518;
                } else {
                    var13 = -0.0065659867;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 14.0) {
                    var13 = 0.05714357;
                } else {
                    var13 = 0.06752538;
                }
            } else {
                if (input[5] < 12.0) {
                    var13 = 0.0037639525;
                } else {
                    var13 = 0.046018507;
                }
            }
        }
    }
    var var14;
    if (input[5] < 5.0) {
        if (input[5] < 2.0) {
            if (input[3] < 24.0) {
                if (input[3] < 19.0) {
                    var14 = 0.06436587;
                } else {
                    var14 = -0.0008799789;
                }
            } else {
                if (input[4] < 16.0) {
                    var14 = 0.04282763;
                } else {
                    var14 = -0.06266763;
                }
            }
        } else {
            if (input[3] < 27.0) {
                if (input[0] < 91.0) {
                    var14 = 0.048594516;
                } else {
                    var14 = -0.022565857;
                }
            } else {
                if (input[4] < 22.0) {
                    var14 = 0.05021703;
                } else {
                    var14 = -0.040028524;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var14 = 0.048875153;
                } else {
                    var14 = -0.005387785;
                }
            } else {
                if (input[0] < 73.0) {
                    var14 = -0.011144183;
                } else {
                    var14 = -0.06928624;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[4] < 27.0) {
                    var14 = 0.059337564;
                } else {
                    var14 = 0.00599413;
                }
            } else {
                if (input[4] < 29.0) {
                    var14 = 0.06656814;
                } else {
                    var14 = 0.00963436;
                }
            }
        }
    }
    var var15;
    if (input[5] < 3.0) {
        if (input[3] < 26.0) {
            if (input[3] < 22.0) {
                if (input[1] < 12.0) {
                    var15 = 0.0015427143;
                } else {
                    var15 = 0.057172157;
                }
            } else {
                if (input[5] < 1.0) {
                    var15 = -0.032108054;
                } else {
                    var15 = 0.019496089;
                }
            }
        } else {
            if (input[4] < 18.0) {
                if (input[1] < 12.0) {
                    var15 = -0.04662692;
                } else {
                    var15 = 0.03991809;
                }
            } else {
                if (input[5] < 1.0) {
                    var15 = -0.062796205;
                } else {
                    var15 = -0.047152657;
                }
            }
        }
    } else {
        if (input[5] < 7.0) {
            if (input[3] < 28.0) {
                if (input[0] < 91.0) {
                    var15 = 0.050613966;
                } else {
                    var15 = -0.013168004;
                }
            } else {
                if (input[4] < 24.0) {
                    var15 = 0.049431816;
                } else {
                    var15 = -0.025620153;
                }
            }
        } else {
            if (input[5] < 13.0) {
                if (input[3] < 27.0) {
                    var15 = 0.062415805;
                } else {
                    var15 = 0.040024128;
                }
            } else {
                if (input[3] < 29.0) {
                    var15 = 0.06476246;
                } else {
                    var15 = 0.04381978;
                }
            }
        }
    }
    var var16;
    if (input[6] < 2.0) {
        if (input[3] < 26.0) {
            if (input[3] < 24.0) {
                if (input[1] < 12.0) {
                    var16 = 0.031881798;
                } else {
                    var16 = 0.059556127;
                }
            } else {
                if (input[1] < 15.0) {
                    var16 = -0.00647615;
                } else {
                    var16 = 0.030117152;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[7] < 1.0) {
                    var16 = -0.061199214;
                } else {
                    var16 = -0.050210487;
                }
            } else {
                if (input[3] < 29.0) {
                    var16 = -0.026385376;
                } else {
                    var16 = -0.060768288;
                }
            }
        }
    } else {
        if (input[3] < 29.0) {
            if (input[3] < 26.0) {
                if (input[3] < 24.0) {
                    var16 = 0.06385462;
                } else {
                    var16 = 0.054310847;
                }
            } else {
                if (input[6] < 4.0) {
                    var16 = 0.0055186814;
                } else {
                    var16 = 0.042468905;
                }
            }
        } else {
            if (input[6] < 6.0) {
                if (input[2] < 2.0) {
                    var16 = -0.03482765;
                } else {
                    var16 = -0.0543738;
                }
            } else {
                if (input[3] < 30.0) {
                    var16 = 0.031528767;
                } else {
                    var16 = -0.019928873;
                }
            }
        }
    }
    var var17;
    if (input[5] < 3.0) {
        if (input[3] < 25.0) {
            if (input[3] < 20.0) {
                if (input[1] < 4.0) {
                    var17 = -0.021284511;
                } else {
                    var17 = 0.06005956;
                }
            } else {
                if (input[1] < 14.0) {
                    var17 = -0.026413158;
                } else {
                    var17 = 0.020883922;
                }
            }
        } else {
            if (input[4] < 19.0) {
                if (input[1] < 16.0) {
                    var17 = -0.017199742;
                } else {
                    var17 = 0.051149853;
                }
            } else {
                if (input[5] < 1.0) {
                    var17 = -0.060734816;
                } else {
                    var17 = -0.043922286;
                }
            }
        }
    } else {
        if (input[5] < 7.0) {
            if (input[3] < 28.0) {
                if (input[0] < 89.0) {
                    var17 = 0.05011923;
                } else {
                    var17 = -0.000003994553;
                }
            } else {
                if (input[4] < 23.0) {
                    var17 = 0.051192887;
                } else {
                    var17 = -0.02110941;
                }
            }
        } else {
            if (input[5] < 12.0) {
                if (input[0] < 90.0) {
                    var17 = 0.048818007;
                } else {
                    var17 = -0.004620253;
                }
            } else {
                if (input[5] < 16.0) {
                    var17 = 0.05671177;
                } else {
                    var17 = 0.06374578;
                }
            }
        }
    }
    var var18;
    if (input[5] < 3.0) {
        if (input[4] < 17.0) {
            if (input[4] < 13.0) {
                if (input[7] < 1.0) {
                    var18 = 0.024363142;
                } else {
                    var18 = 0.07935365;
                }
            } else {
                if (input[2] < 2.0) {
                    var18 = 0.05227545;
                } else {
                    var18 = -0.018859817;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var18 = -0.06177489;
                } else {
                    var18 = -0.052781112;
                }
            } else {
                if (input[4] < 27.0) {
                    var18 = -0.031292003;
                } else {
                    var18 = -0.06433695;
                }
            }
        }
    } else {
        if (input[5] < 7.0) {
            if (input[4] < 27.0) {
                if (input[4] < 21.0) {
                    var18 = 0.057275143;
                } else {
                    var18 = 0.011559389;
                }
            } else {
                if (input[6] < 8.0) {
                    var18 = -0.059932746;
                } else {
                    var18 = 0.015284741;
                }
            }
        } else {
            if (input[5] < 14.0) {
                if (input[4] < 27.0) {
                    var18 = 0.048387323;
                } else {
                    var18 = -0.019702895;
                }
            } else {
                if (input[4] < 27.0) {
                    var18 = 0.062373377;
                } else {
                    var18 = 0.013992608;
                }
            }
        }
    }
    var var19;
    if (input[5] < 3.0) {
        if (input[3] < 26.0) {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var19 = -0.043526247;
                } else {
                    var19 = 0.023020541;
                }
            } else {
                if (input[3] < 20.0) {
                    var19 = 0.059905905;
                } else {
                    var19 = 0.0090578385;
                }
            }
        } else {
            if (input[4] < 21.0) {
                if (input[4] < 14.0) {
                    var19 = 0.06065297;
                } else {
                    var19 = -0.017679801;
                }
            } else {
                if (input[5] < 1.0) {
                    var19 = -0.0591841;
                } else {
                    var19 = -0.044193815;
                }
            }
        }
    } else {
        if (input[5] < 8.0) {
            if (input[3] < 27.0) {
                if (input[0] < 91.0) {
                    var19 = 0.05372752;
                } else {
                    var19 = -0.005085507;
                }
            } else {
                if (input[4] < 23.0) {
                    var19 = 0.051637776;
                } else {
                    var19 = -0.012434588;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var19 = 0.059766527;
                } else {
                    var19 = -0.00037256884;
                }
            } else {
                if (input[5] < 15.0) {
                    var19 = 0.0074156336;
                } else {
                    var19 = 0.045183994;
                }
            }
        }
    }
    var var20;
    if (input[6] < 2.0) {
        if (input[3] < 26.0) {
            if (input[3] < 23.0) {
                if (input[1] < 12.0) {
                    var20 = 0.03556461;
                } else {
                    var20 = 0.058776814;
                }
            } else {
                if (input[1] < 15.0) {
                    var20 = -0.0024005747;
                } else {
                    var20 = 0.03385886;
                }
            }
        } else {
            if (input[4] < 21.0) {
                if (input[4] < 16.0) {
                    var20 = 0.05821545;
                } else {
                    var20 = 0.0149401575;
                }
            } else {
                if (input[7] < 1.0) {
                    var20 = -0.05882713;
                } else {
                    var20 = -0.042973798;
                }
            }
        }
    } else {
        if (input[4] < 27.0) {
            if (input[3] < 29.0) {
                if (input[3] < 26.0) {
                    var20 = 0.05887611;
                } else {
                    var20 = 0.03210877;
                }
            } else {
                if (input[6] < 7.0) {
                    var20 = -0.040753387;
                } else {
                    var20 = 0.022733388;
                }
            }
        } else {
            if (input[6] < 7.0) {
                if (input[7] < 11.0) {
                    var20 = -0.059935868;
                } else {
                    var20 = -0.028536752;
                }
            } else {
                if (input[0] < 75.0) {
                    var20 = -0.0076785996;
                } else {
                    var20 = -0.04288521;
                }
            }
        }
    }
    var var21;
    if (input[5] < 5.0) {
        if (input[5] < 2.0) {
            if (input[3] < 24.0) {
                if (input[6] < 1.0) {
                    var21 = -0.018314257;
                } else {
                    var21 = 0.036574073;
                }
            } else {
                if (input[4] < 16.0) {
                    var21 = 0.03473684;
                } else {
                    var21 = -0.05599115;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[0] < 89.0) {
                    var21 = 0.037288032;
                } else {
                    var21 = -0.018900964;
                }
            } else {
                if (input[4] < 23.0) {
                    var21 = 0.03713102;
                } else {
                    var21 = -0.036263783;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[3] < 27.0) {
                if (input[3] < 25.0) {
                    var21 = 0.06004777;
                } else {
                    var21 = 0.044247694;
                }
            } else {
                if (input[4] < 23.0) {
                    var21 = 0.056804635;
                } else {
                    var21 = 0.0064444514;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[3] < 30.0) {
                    var21 = 0.052785475;
                } else {
                    var21 = -0.0011656595;
                }
            } else {
                if (input[0] < 41.0) {
                    var21 = 0.028963342;
                } else {
                    var21 = 0.060715895;
                }
            }
        }
    }
    var var22;
    if (input[5] < 5.0) {
        if (input[5] < 2.0) {
            if (input[3] < 27.0) {
                if (input[6] < 1.0) {
                    var22 = -0.038614284;
                } else {
                    var22 = 0.007558871;
                }
            } else {
                if (input[4] < 16.0) {
                    var22 = 0.03336533;
                } else {
                    var22 = -0.055923697;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[3] < 24.0) {
                    var22 = 0.05182121;
                } else {
                    var22 = 0.019945048;
                }
            } else {
                if (input[4] < 24.0) {
                    var22 = 0.028946776;
                } else {
                    var22 = -0.037735935;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var22 = 0.04099771;
                } else {
                    var22 = -0.0044037276;
                }
            } else {
                if (input[2] < 2.0) {
                    var22 = -0.02428412;
                } else {
                    var22 = -0.0542259;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 16.0) {
                    var22 = 0.052729663;
                } else {
                    var22 = 0.060079914;
                }
            } else {
                if (input[6] < 1.0) {
                    var22 = -0.008478141;
                } else {
                    var22 = 0.035678443;
                }
            }
        }
    }
    var var23;
    if (input[5] < 4.0) {
        if (input[3] < 27.0) {
            if (input[5] < 1.0) {
                if (input[3] < 19.0) {
                    var23 = 0.056020834;
                } else {
                    var23 = -0.02833685;
                }
            } else {
                if (input[1] < 12.0) {
                    var23 = -0.013439789;
                } else {
                    var23 = 0.036437824;
                }
            }
        } else {
            if (input[5] < 2.0) {
                if (input[6] < 1.0) {
                    var23 = -0.058005434;
                } else {
                    var23 = -0.04895746;
                }
            } else {
                if (input[3] < 29.0) {
                    var23 = -0.017024921;
                } else {
                    var23 = -0.041555997;
                }
            }
        }
    } else {
        if (input[5] < 9.0) {
            if (input[3] < 26.0) {
                if (input[1] < 9.0) {
                    var23 = 0.021494862;
                } else {
                    var23 = 0.054293603;
                }
            } else {
                if (input[0] < 86.0) {
                    var23 = 0.0177275;
                } else {
                    var23 = -0.027080366;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[3] < 29.0) {
                    var23 = 0.049491882;
                } else {
                    var23 = 0.013304884;
                }
            } else {
                if (input[3] < 30.0) {
                    var23 = 0.059357356;
                } else {
                    var23 = 0.02337422;
                }
            }
        }
    }
    var var24;
    if (input[5] < 3.0) {
        if (input[3] < 27.0) {
            if (input[3] < 23.0) {
                if (input[1] < 12.0) {
                    var24 = -0.0052777342;
                } else {
                    var24 = 0.04234308;
                }
            } else {
                if (input[5] < 1.0) {
                    var24 = -0.033110145;
                } else {
                    var24 = 0.011292081;
                }
            }
        } else {
            if (input[4] < 21.0) {
                if (input[1] < 16.0) {
                    var24 = -0.027553989;
                } else {
                    var24 = 0.0327831;
                }
            } else {
                if (input[5] < 1.0) {
                    var24 = -0.055533346;
                } else {
                    var24 = -0.041411426;
                }
            }
        }
    } else {
        if (input[5] < 7.0) {
            if (input[3] < 28.0) {
                if (input[0] < 87.0) {
                    var24 = 0.04365344;
                } else {
                    var24 = -0.000033006436;
                }
            } else {
                if (input[4] < 24.0) {
                    var24 = 0.04006521;
                } else {
                    var24 = -0.019334143;
                }
            }
        } else {
            if (input[5] < 14.0) {
                if (input[3] < 26.0) {
                    var24 = 0.056249227;
                } else {
                    var24 = 0.033573683;
                }
            } else {
                if (input[3] < 30.0) {
                    var24 = 0.058057487;
                } else {
                    var24 = 0.015127976;
                }
            }
        }
    }
    var var25;
    if (input[5] < 5.0) {
        if (input[5] < 2.0) {
            if (input[3] < 27.0) {
                if (input[6] < 1.0) {
                    var25 = -0.036200654;
                } else {
                    var25 = 0.0058219763;
                }
            } else {
                if (input[4] < 18.0) {
                    var25 = 0.015720738;
                } else {
                    var25 = -0.053781886;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[0] < 85.0) {
                    var25 = 0.03497048;
                } else {
                    var25 = -0.005825227;
                }
            } else {
                if (input[4] < 23.0) {
                    var25 = 0.036098104;
                } else {
                    var25 = -0.032888275;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[3] < 27.0) {
                if (input[3] < 25.0) {
                    var25 = 0.056389857;
                } else {
                    var25 = 0.039258514;
                }
            } else {
                if (input[4] < 23.0) {
                    var25 = 0.05316205;
                } else {
                    var25 = 0.0043630037;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var25 = 0.056681283;
                } else {
                    var25 = 0.02803628;
                }
            } else {
                if (input[1] < 19.0) {
                    var25 = -0.01061906;
                } else {
                    var25 = 0.037939098;
                }
            }
        }
    }
    var var26;
    if (input[5] < 5.0) {
        if (input[5] < 2.0) {
            if (input[3] < 27.0) {
                if (input[3] < 20.0) {
                    var26 = 0.046142988;
                } else {
                    var26 = -0.02075808;
                }
            } else {
                if (input[6] < 1.0) {
                    var26 = -0.056183215;
                } else {
                    var26 = -0.045845333;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[3] < 25.0) {
                    var26 = 0.046010476;
                } else {
                    var26 = 0.013098038;
                }
            } else {
                if (input[2] < 2.0) {
                    var26 = -0.008983078;
                } else {
                    var26 = -0.029734317;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[3] < 27.0) {
                if (input[3] < 25.0) {
                    var26 = 0.055610593;
                } else {
                    var26 = 0.038735166;
                }
            } else {
                if (input[0] < 91.0) {
                    var26 = 0.022790302;
                } else {
                    var26 = -0.048860084;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[3] < 29.0) {
                    var26 = 0.049036585;
                } else {
                    var26 = 0.020011144;
                }
            } else {
                if (input[3] < 30.0) {
                    var26 = 0.057400566;
                } else {
                    var26 = 0.022789156;
                }
            }
        }
    }
    var var27;
    if (input[5] < 3.0) {
        if (input[3] < 27.0) {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var27 = -0.0413524;
                } else {
                    var27 = 0.015998194;
                }
            } else {
                if (input[3] < 23.0) {
                    var27 = 0.04060508;
                } else {
                    var27 = -0.0017110271;
                }
            }
        } else {
            if (input[4] < 21.0) {
                if (input[4] < 13.0) {
                    var27 = 0.06516715;
                } else {
                    var27 = -0.009976822;
                }
            } else {
                if (input[5] < 1.0) {
                    var27 = -0.053571314;
                } else {
                    var27 = -0.0382684;
                }
            }
        }
    } else {
        if (input[5] < 9.0) {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var27 = 0.026016647;
                } else {
                    var27 = -0.019780306;
                }
            } else {
                if (input[0] < 70.0) {
                    var27 = -0.026556393;
                } else {
                    var27 = -0.056279212;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[3] < 29.0) {
                    var27 = 0.045759;
                } else {
                    var27 = 0.008302187;
                }
            } else {
                if (input[3] < 30.0) {
                    var27 = 0.056858506;
                } else {
                    var27 = 0.022323975;
                }
            }
        }
    }
    var var28;
    if (input[5] < 3.0) {
        if (input[3] < 27.0) {
            if (input[3] < 23.0) {
                if (input[1] < 12.0) {
                    var28 = -0.0078098327;
                } else {
                    var28 = 0.0419182;
                }
            } else {
                if (input[5] < 1.0) {
                    var28 = -0.030427337;
                } else {
                    var28 = 0.014153118;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[7] < 1.0) {
                    var28 = -0.056447607;
                } else {
                    var28 = -0.048737437;
                }
            } else {
                if (input[3] < 28.0) {
                    var28 = 0.0007510172;
                } else {
                    var28 = -0.034063183;
                }
            }
        }
    } else {
        if (input[5] < 9.0) {
            if (input[3] < 27.0) {
                if (input[1] < 11.0) {
                    var28 = 0.009034231;
                } else {
                    var28 = 0.047141567;
                }
            } else {
                if (input[0] < 86.0) {
                    var28 = 0.008643845;
                } else {
                    var28 = -0.029419174;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[3] < 29.0) {
                    var28 = 0.044814352;
                } else {
                    var28 = 0.0046794703;
                }
            } else {
                if (input[3] < 29.0) {
                    var28 = 0.056383397;
                } else {
                    var28 = 0.034678828;
                }
            }
        }
    }
    var var29;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[3] < 24.0) {
                if (input[3] < 18.0) {
                    var29 = 0.057908695;
                } else {
                    var29 = -0.004584733;
                }
            } else {
                if (input[4] < 15.0) {
                    var29 = 0.04192682;
                } else {
                    var29 = -0.051086314;
                }
            }
        } else {
            if (input[4] < 22.0) {
                if (input[1] < 15.0) {
                    var29 = 0.016018724;
                } else {
                    var29 = 0.057934564;
                }
            } else {
                if (input[3] < 28.0) {
                    var29 = 0.019936932;
                } else {
                    var29 = -0.034285877;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var29 = 0.034711014;
                } else {
                    var29 = -0.0058214557;
                }
            } else {
                if (input[0] < 73.0) {
                    var29 = -0.0076451376;
                } else {
                    var29 = -0.06272788;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[4] < 27.0) {
                    var29 = 0.04556523;
                } else {
                    var29 = -0.0118527915;
                }
            } else {
                if (input[0] < 41.0) {
                    var29 = 0.011217103;
                } else {
                    var29 = 0.05562457;
                }
            }
        }
    }
    var var30;
    if (input[5] < 5.0) {
        if (input[5] < 2.0) {
            if (input[3] < 27.0) {
                if (input[6] < 1.0) {
                    var30 = -0.032825526;
                } else {
                    var30 = 0.0066032666;
                }
            } else {
                if (input[6] < 1.0) {
                    var30 = -0.05422857;
                } else {
                    var30 = -0.041571703;
                }
            }
        } else {
            if (input[3] < 27.0) {
                if (input[3] < 24.0) {
                    var30 = 0.04831916;
                } else {
                    var30 = 0.019606274;
                }
            } else {
                if (input[2] < 2.0) {
                    var30 = -0.0042074993;
                } else {
                    var30 = -0.024645608;
                }
            }
        }
    } else {
        if (input[5] < 12.0) {
            if (input[3] < 27.0) {
                if (input[3] < 25.0) {
                    var30 = 0.053923894;
                } else {
                    var30 = 0.03605662;
                }
            } else {
                if (input[0] < 90.0) {
                    var30 = 0.020925751;
                } else {
                    var30 = -0.042112928;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 17.0) {
                    var30 = 0.04713069;
                } else {
                    var30 = 0.055548795;
                }
            } else {
                if (input[6] < 1.0) {
                    var30 = -0.03565345;
                } else {
                    var30 = 0.030481065;
                }
            }
        }
    }
    var var31;
    if (input[6] < 2.0) {
        if (input[3] < 25.0) {
            if (input[3] < 22.0) {
                if (input[1] < 12.0) {
                    var31 = 0.030040432;
                } else {
                    var31 = 0.05345545;
                }
            } else {
                if (input[1] < 12.0) {
                    var31 = -0.023212709;
                } else {
                    var31 = 0.030846758;
                }
            }
        } else {
            if (input[4] < 21.0) {
                if (input[1] < 16.0) {
                    var31 = 0.010088144;
                } else {
                    var31 = 0.049593065;
                }
            } else {
                if (input[6] < 1.0) {
                    var31 = -0.04746836;
                } else {
                    var31 = -0.027664846;
                }
            }
        }
    } else {
        if (input[4] < 27.0) {
            if (input[3] < 29.0) {
                if (input[3] < 25.0) {
                    var31 = 0.053852152;
                } else {
                    var31 = 0.026824592;
                }
            } else {
                if (input[2] < 2.0) {
                    var31 = -0.01404575;
                } else {
                    var31 = -0.041300967;
                }
            }
        } else {
            if (input[6] < 6.0) {
                if (input[2] < 2.0) {
                    var31 = -0.046979886;
                } else {
                    var31 = -0.056856114;
                }
            } else {
                if (input[0] < 75.0) {
                    var31 = -0.011600526;
                } else {
                    var31 = -0.050100572;
                }
            }
        }
    }
    var var32;
    if (input[5] < 3.0) {
        if (input[4] < 21.0) {
            if (input[4] < 13.0) {
                if (input[7] < 1.0) {
                    var32 = 0.022162944;
                } else {
                    var32 = 0.0721309;
                }
            } else {
                if (input[5] < 1.0) {
                    var32 = -0.018272346;
                } else {
                    var32 = 0.031081328;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var32 = -0.05354902;
                } else {
                    var32 = -0.04117355;
                }
            } else {
                if (input[4] < 27.0) {
                    var32 = -0.020169253;
                } else {
                    var32 = -0.055482835;
                }
            }
        }
    } else {
        if (input[5] < 9.0) {
            if (input[4] < 22.0) {
                if (input[4] < 17.0) {
                    var32 = 0.059006613;
                } else {
                    var32 = 0.039855506;
                }
            } else {
                if (input[4] < 27.0) {
                    var32 = 0.00911996;
                } else {
                    var32 = -0.044564873;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[4] < 23.0) {
                    var32 = 0.05495881;
                } else {
                    var32 = 0.03422409;
                }
            } else {
                if (input[0] < 41.0) {
                    var32 = 0.014329913;
                } else {
                    var32 = 0.054519482;
                }
            }
        }
    }
    var var33;
    if (input[5] < 3.0) {
        if (input[3] < 27.0) {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var33 = -0.041614484;
                } else {
                    var33 = 0.0026435915;
                }
            } else {
                if (input[3] < 19.0) {
                    var33 = 0.0571748;
                } else {
                    var33 = 0.0017112099;
                }
            }
        } else {
            if (input[4] < 22.0) {
                if (input[1] < 16.0) {
                    var33 = -0.023513053;
                } else {
                    var33 = 0.026562238;
                }
            } else {
                if (input[5] < 1.0) {
                    var33 = -0.050277013;
                } else {
                    var33 = -0.03383324;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[4] < 27.0) {
                if (input[3] < 25.0) {
                    var33 = 0.05004816;
                } else {
                    var33 = 0.013383185;
                }
            } else {
                if (input[0] < 71.0) {
                    var33 = -0.023301687;
                } else {
                    var33 = -0.055038553;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 16.0) {
                    var33 = 0.043948337;
                } else {
                    var33 = 0.054288812;
                }
            } else {
                if (input[2] < 2.0) {
                    var33 = 0.030745834;
                } else {
                    var33 = -0.0032288458;
                }
            }
        }
    }
    var var34;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[3] < 26.0) {
                if (input[6] < 1.0) {
                    var34 = -0.03241402;
                } else {
                    var34 = 0.015002586;
                }
            } else {
                if (input[4] < 19.0) {
                    var34 = 0.0061525665;
                } else {
                    var34 = -0.04911202;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[0] < 86.0) {
                    var34 = 0.026156604;
                } else {
                    var34 = -0.021613829;
                }
            } else {
                if (input[4] < 23.0) {
                    var34 = 0.029925644;
                } else {
                    var34 = -0.031499512;
                }
            }
        }
    } else {
        if (input[5] < 12.0) {
            if (input[4] < 22.0) {
                if (input[1] < 11.0) {
                    var34 = 0.018294398;
                } else {
                    var34 = 0.053067666;
                }
            } else {
                if (input[3] < 28.0) {
                    var34 = 0.042182717;
                } else {
                    var34 = -0.0028185237;
                }
            }
        } else {
            if (input[5] < 17.0) {
                if (input[3] < 26.0) {
                    var34 = 0.05299258;
                } else {
                    var34 = 0.038201652;
                }
            } else {
                if (input[0] < 45.0) {
                    var34 = 0.014604961;
                } else {
                    var34 = 0.05401359;
                }
            }
        }
    }
    var var35;
    if (input[5] < 3.0) {
        if (input[3] < 27.0) {
            if (input[9] < 1.0) {
                if (input[3] < 19.0) {
                    var35 = 0.052864023;
                } else {
                    var35 = -0.016347762;
                }
            } else {
                if (input[1] < 9.0) {
                    var35 = -0.006813377;
                } else {
                    var35 = 0.03431296;
                }
            }
        } else {
            if (input[4] < 22.0) {
                if (input[1] < 16.0) {
                    var35 = -0.023627155;
                } else {
                    var35 = 0.025976865;
                }
            } else {
                if (input[6] < 1.0) {
                    var35 = -0.052175947;
                } else {
                    var35 = -0.039742436;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[3] < 27.0) {
                if (input[3] < 25.0) {
                    var35 = 0.04875093;
                } else {
                    var35 = 0.025577514;
                }
            } else {
                if (input[4] < 23.0) {
                    var35 = 0.043718938;
                } else {
                    var35 = -0.007024923;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[3] < 26.0) {
                    var35 = 0.052229296;
                } else {
                    var35 = 0.032887485;
                }
            } else {
                if (input[0] < 46.0) {
                    var35 = 0.01807207;
                } else {
                    var35 = 0.053265728;
                }
            }
        }
    }
    var var36;
    if (input[5] < 3.0) {
        if (input[3] < 27.0) {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var36 = -0.039373886;
                } else {
                    var36 = 0.002874176;
                }
            } else {
                if (input[3] < 20.0) {
                    var36 = 0.050411414;
                } else {
                    var36 = 0.0020481308;
                }
            }
        } else {
            if (input[4] < 21.0) {
                if (input[1] < 16.0) {
                    var36 = -0.0146888;
                } else {
                    var36 = 0.03418658;
                }
            } else {
                if (input[6] < 1.0) {
                    var36 = -0.051595766;
                } else {
                    var36 = -0.038426146;
                }
            }
        }
    } else {
        if (input[5] < 9.0) {
            if (input[3] < 27.0) {
                if (input[1] < 11.0) {
                    var36 = 0.0015077407;
                } else {
                    var36 = 0.041859675;
                }
            } else {
                if (input[4] < 22.0) {
                    var36 = 0.042940147;
                } else {
                    var36 = -0.0075339675;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[3] < 26.0) {
                    var36 = 0.05161755;
                } else {
                    var36 = 0.029150521;
                }
            } else {
                if (input[3] < 30.0) {
                    var36 = 0.052841064;
                } else {
                    var36 = 0.009623786;
                }
            }
        }
    }
    var var37;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[3] < 27.0) {
                if (input[6] < 1.0) {
                    var37 = -0.031668175;
                } else {
                    var37 = 0.0067294375;
                }
            } else {
                if (input[4] < 18.0) {
                    var37 = 0.0141967535;
                } else {
                    var37 = -0.047606777;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var37 = 0.0025175887;
                } else {
                    var37 = -0.032268245;
                }
            } else {
                if (input[6] < 7.0) {
                    var37 = -0.053065795;
                } else {
                    var37 = -0.006298706;
                }
            }
        }
    } else {
        if (input[5] < 12.0) {
            if (input[3] < 27.0) {
                if (input[3] < 25.0) {
                    var37 = 0.05035603;
                } else {
                    var37 = 0.031779207;
                }
            } else {
                if (input[4] < 23.0) {
                    var37 = 0.047538232;
                } else {
                    var37 = 0.00032406423;
                }
            }
        } else {
            if (input[5] < 17.0) {
                if (input[3] < 25.0) {
                    var37 = 0.05315528;
                } else {
                    var37 = 0.036245618;
                }
            } else {
                if (input[4] < 27.0) {
                    var37 = 0.052790325;
                } else {
                    var37 = 0.0043184506;
                }
            }
        }
    }
    var var38;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[3] < 26.0) {
                if (input[3] < 19.0) {
                    var38 = 0.048523616;
                } else {
                    var38 = -0.011332303;
                }
            } else {
                if (input[4] < 14.0) {
                    var38 = 0.053471472;
                } else {
                    var38 = -0.04648507;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[1] < 11.0) {
                    var38 = -0.023260724;
                } else {
                    var38 = 0.02496726;
                }
            } else {
                if (input[4] < 23.0) {
                    var38 = 0.028042754;
                } else {
                    var38 = -0.02790066;
                }
            }
        }
    } else {
        if (input[5] < 12.0) {
            if (input[0] < 90.0) {
                if (input[4] < 22.0) {
                    var38 = 0.050473154;
                } else {
                    var38 = 0.019203559;
                }
            } else {
                if (input[3] < 25.0) {
                    var38 = 0.029001629;
                } else {
                    var38 = -0.04497541;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[5] < 17.0) {
                    var38 = 0.041503232;
                } else {
                    var38 = 0.052355457;
                }
            } else {
                if (input[0] < 83.0) {
                    var38 = -0.0015262507;
                } else {
                    var38 = -0.06061214;
                }
            }
        }
    }
    var var39;
    if (input[5] < 3.0) {
        if (input[6] < 1.0) {
            if (input[5] < 1.0) {
                if (input[4] < 22.0) {
                    var39 = -0.030723426;
                } else {
                    var39 = -0.05101448;
                }
            } else {
                if (input[4] < 24.0) {
                    var39 = 0.018731568;
                } else {
                    var39 = -0.026719144;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[7] < 1.0) {
                    var39 = -0.043223936;
                } else {
                    var39 = -0.014912176;
                }
            } else {
                if (input[6] < 7.0) {
                    var39 = -0.053753644;
                } else {
                    var39 = -0.016099263;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[4] < 21.0) {
                if (input[0] < 89.0) {
                    var39 = 0.04748046;
                } else {
                    var39 = 0.010686289;
                }
            } else {
                if (input[4] < 27.0) {
                    var39 = 0.010471428;
                } else {
                    var39 = -0.03864365;
                }
            }
        } else {
            if (input[5] < 17.0) {
                if (input[4] < 23.0) {
                    var39 = 0.051948436;
                } else {
                    var39 = 0.032872856;
                }
            } else {
                if (input[0] < 45.0) {
                    var39 = 0.006568926;
                } else {
                    var39 = 0.05190311;
                }
            }
        }
    }
    var var40;
    if (input[5] < 3.0) {
        if (input[3] < 27.0) {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var40 = -0.03550707;
                } else {
                    var40 = -0.00015859409;
                }
            } else {
                if (input[1] < 14.0) {
                    var40 = -0.007888537;
                } else {
                    var40 = 0.024894837;
                }
            }
        } else {
            if (input[4] < 23.0) {
                if (input[5] < 1.0) {
                    var40 = -0.015309869;
                } else {
                    var40 = 0.02937985;
                }
            } else {
                if (input[6] < 1.0) {
                    var40 = -0.05045968;
                } else {
                    var40 = -0.036833074;
                }
            }
        }
    } else {
        if (input[5] < 12.0) {
            if (input[3] < 27.0) {
                if (input[3] < 25.0) {
                    var40 = 0.04759342;
                } else {
                    var40 = 0.024653153;
                }
            } else {
                if (input[4] < 23.0) {
                    var40 = 0.040943548;
                } else {
                    var40 = -0.007237095;
                }
            }
        } else {
            if (input[5] < 17.0) {
                if (input[3] < 25.0) {
                    var40 = 0.05187399;
                } else {
                    var40 = 0.03230849;
                }
            } else {
                if (input[3] < 29.0) {
                    var40 = 0.05171113;
                } else {
                    var40 = 0.019772513;
                }
            }
        }
    }
    var var41;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 28.0) {
                    var41 = -0.033078086;
                } else {
                    var41 = -0.05103544;
                }
            } else {
                if (input[3] < 26.0) {
                    var41 = 0.015635725;
                } else {
                    var41 = -0.034345854;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var41 = 0.0040695583;
                } else {
                    var41 = -0.030168056;
                }
            } else {
                if (input[6] < 7.0) {
                    var41 = -0.0508784;
                } else {
                    var41 = 0.0021145039;
                }
            }
        }
    } else {
        if (input[5] < 14.0) {
            if (input[3] < 25.0) {
                if (input[1] < 3.0) {
                    var41 = -0.025938442;
                } else {
                    var41 = 0.049871515;
                }
            } else {
                if (input[4] < 23.0) {
                    var41 = 0.046767324;
                } else {
                    var41 = 0.004855472;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var41 = 0.050580192;
                } else {
                    var41 = -0.01652145;
                }
            } else {
                if (input[2] < 2.0) {
                    var41 = 0.028810916;
                } else {
                    var41 = -0.015440977;
                }
            }
        }
    }
    var var42;
    if (input[5] < 3.0) {
        if (input[3] < 28.0) {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var42 = -0.036373194;
                } else {
                    var42 = -0.0031201406;
                }
            } else {
                if (input[3] < 20.0) {
                    var42 = 0.05029883;
                } else {
                    var42 = -0.001386348;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var42 = -0.050737437;
                } else {
                    var42 = -0.027679747;
                }
            } else {
                if (input[7] < 1.0) {
                    var42 = -0.047889408;
                } else {
                    var42 = -0.024921324;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[3] < 28.0) {
                if (input[3] < 25.0) {
                    var42 = 0.04539212;
                } else {
                    var42 = 0.021086244;
                }
            } else {
                if (input[0] < 86.0) {
                    var42 = 0.006344477;
                } else {
                    var42 = -0.029770095;
                }
            }
        } else {
            if (input[5] < 16.0) {
                if (input[3] < 25.0) {
                    var42 = 0.051152807;
                } else {
                    var42 = 0.027255038;
                }
            } else {
                if (input[0] < 45.0) {
                    var42 = 0.0029746555;
                } else {
                    var42 = 0.050568044;
                }
            }
        }
    }
    var var43;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[3] < 27.0) {
                if (input[3] < 19.0) {
                    var43 = 0.048577566;
                } else {
                    var43 = -0.013501847;
                }
            } else {
                if (input[4] < 21.0) {
                    var43 = 0.0025803656;
                } else {
                    var43 = -0.045116346;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var43 = 0.0029222702;
                } else {
                    var43 = -0.029380305;
                }
            } else {
                if (input[9] < 1.0) {
                    var43 = -0.050316762;
                } else {
                    var43 = -0.025977114;
                }
            }
        }
    } else {
        if (input[5] < 14.0) {
            if (input[3] < 26.0) {
                if (input[1] < 3.0) {
                    var43 = -0.031296466;
                } else {
                    var43 = 0.045859102;
                }
            } else {
                if (input[4] < 23.0) {
                    var43 = 0.044930305;
                } else {
                    var43 = 0.0012991027;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var43 = 0.049635194;
                } else {
                    var43 = 0.014677432;
                }
            } else {
                if (input[1] < 17.0) {
                    var43 = -0.05325976;
                } else {
                    var43 = 0.0142881945;
                }
            }
        }
    }
    var var44;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[3] < 26.0) {
                if (input[3] < 18.0) {
                    var44 = 0.04927893;
                } else {
                    var44 = -0.007161654;
                }
            } else {
                if (input[4] < 21.0) {
                    var44 = 0.0018648083;
                } else {
                    var44 = -0.044014316;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[4] < 22.0) {
                    var44 = 0.030572299;
                } else {
                    var44 = -0.0078279935;
                }
            } else {
                if (input[9] < 1.0) {
                    var44 = -0.048874702;
                } else {
                    var44 = -0.021203019;
                }
            }
        }
    } else {
        if (input[5] < 14.0) {
            if (input[3] < 25.0) {
                if (input[8] < 9.0) {
                    var44 = 0.04994857;
                } else {
                    var44 = 0.027793515;
                }
            } else {
                if (input[4] < 23.0) {
                    var44 = 0.044387363;
                } else {
                    var44 = 0.0042225583;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var44 = 0.04933816;
                } else {
                    var44 = 0.014562485;
                }
            } else {
                if (input[0] < 65.0) {
                    var44 = -0.053418577;
                } else {
                    var44 = -0.006986582;
                }
            }
        }
    }
    var var45;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 27.0) {
                    var45 = -0.02577068;
                } else {
                    var45 = -0.049444716;
                }
            } else {
                if (input[4] < 27.0) {
                    var45 = -0.02104763;
                } else {
                    var45 = -0.05274122;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var45 = 0.0030455897;
                } else {
                    var45 = -0.027492791;
                }
            } else {
                if (input[6] < 7.0) {
                    var45 = -0.049397588;
                } else {
                    var45 = 0.005200016;
                }
            }
        }
    } else {
        if (input[5] < 14.0) {
            if (input[3] < 25.0) {
                if (input[1] < 3.0) {
                    var45 = -0.03349422;
                } else {
                    var45 = 0.048337646;
                }
            } else {
                if (input[4] < 22.0) {
                    var45 = 0.04600617;
                } else {
                    var45 = 0.0036371953;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var45 = 0.04871482;
                } else {
                    var45 = -0.022626644;
                }
            } else {
                if (input[2] < 2.0) {
                    var45 = 0.022608789;
                } else {
                    var45 = -0.011398836;
                }
            }
        }
    }
    var var46;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 27.0) {
                    var46 = -0.023579668;
                } else {
                    var46 = -0.049034383;
                }
            } else {
                if (input[4] < 27.0) {
                    var46 = -0.020432621;
                } else {
                    var46 = -0.05224303;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[4] < 20.0) {
                    var46 = 0.039193574;
                } else {
                    var46 = -0.005336361;
                }
            } else {
                if (input[6] < 8.0) {
                    var46 = -0.046932746;
                } else {
                    var46 = 0.020121498;
                }
            }
        }
    } else {
        if (input[5] < 15.0) {
            if (input[4] < 22.0) {
                if (input[1] < 8.0) {
                    var46 = -0.023482185;
                } else {
                    var46 = 0.049120594;
                }
            } else {
                if (input[3] < 28.0) {
                    var46 = 0.0369112;
                } else {
                    var46 = -0.00028273114;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 29.0) {
                    var46 = 0.049144875;
                } else {
                    var46 = -0.037158486;
                }
            } else {
                if (input[8] < 9.0) {
                    var46 = 0.021092035;
                } else {
                    var46 = -0.06999412;
                }
            }
        }
    }
    var var47;
    if (input[6] < 1.0) {
        if (input[3] < 28.0) {
            if (input[3] < 24.0) {
                if (input[1] < 12.0) {
                    var47 = 0.0019995575;
                } else {
                    var47 = 0.039310936;
                }
            } else {
                if (input[2] < 2.0) {
                    var47 = 0.0058004875;
                } else {
                    var47 = -0.022860281;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[3] < 29.0) {
                    var47 = -0.044803638;
                } else {
                    var47 = -0.051450074;
                }
            } else {
                if (input[3] < 29.0) {
                    var47 = -0.029047702;
                } else {
                    var47 = -0.046486527;
                }
            }
        }
    } else {
        if (input[3] < 26.0) {
            if (input[3] < 23.0) {
                if (input[8] < 9.0) {
                    var47 = 0.050906952;
                } else {
                    var47 = 0.03310394;
                }
            } else {
                if (input[1] < 9.0) {
                    var47 = -0.043676224;
                } else {
                    var47 = 0.03410636;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[6] < 5.0) {
                    var47 = -0.0011380588;
                } else {
                    var47 = 0.030453553;
                }
            } else {
                if (input[6] < 3.0) {
                    var47 = -0.04044608;
                } else {
                    var47 = -0.01304766;
                }
            }
        }
    }
    var var48;
    if (input[5] < 3.0) {
        if (input[3] < 28.0) {
            if (input[9] < 1.0) {
                if (input[5] < 1.0) {
                    var48 = -0.01897165;
                } else {
                    var48 = 0.011865677;
                }
            } else {
                if (input[1] < 19.0) {
                    var48 = 0.015892005;
                } else {
                    var48 = 0.06393678;
                }
            }
        } else {
            if (input[4] < 22.0) {
                if (input[1] < 16.0) {
                    var48 = -0.015115698;
                } else {
                    var48 = 0.035049837;
                }
            } else {
                if (input[6] < 1.0) {
                    var48 = -0.048350047;
                } else {
                    var48 = -0.031514164;
                }
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[3] < 26.0) {
                if (input[1] < 9.0) {
                    var48 = 0.006929514;
                } else {
                    var48 = 0.042849082;
                }
            } else {
                if (input[4] < 21.0) {
                    var48 = 0.04348051;
                } else {
                    var48 = -0.00147436;
                }
            }
        } else {
            if (input[5] < 20.0) {
                if (input[3] < 25.0) {
                    var48 = 0.05042022;
                } else {
                    var48 = 0.03171533;
                }
            } else {
                if (input[0] < 49.0) {
                    var48 = 0.0077723637;
                } else {
                    var48 = 0.050680805;
                }
            }
        }
    }
    var var49;
    if (input[5] < 2.0) {
        if (input[6] < 1.0) {
            if (input[3] < 28.0) {
                if (input[5] < 1.0) {
                    var49 = -0.028274417;
                } else {
                    var49 = 0.014450814;
                }
            } else {
                if (input[4] < 23.0) {
                    var49 = -0.018462438;
                } else {
                    var49 = -0.04940153;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var49 = -0.0059193447;
                } else {
                    var49 = -0.046256665;
                }
            } else {
                if (input[6] < 7.0) {
                    var49 = -0.051832397;
                } else {
                    var49 = 0.00080719776;
                }
            }
        }
    } else {
        if (input[5] < 12.0) {
            if (input[3] < 26.0) {
                if (input[1] < 9.0) {
                    var49 = 0.0005125632;
                } else {
                    var49 = 0.04092655;
                }
            } else {
                if (input[4] < 22.0) {
                    var49 = 0.03759135;
                } else {
                    var49 = -0.0060380027;
                }
            }
        } else {
            if (input[5] < 17.0) {
                if (input[3] < 25.0) {
                    var49 = 0.048961204;
                } else {
                    var49 = 0.02570718;
                }
            } else {
                if (input[0] < 49.0) {
                    var49 = 0.00451105;
                } else {
                    var49 = 0.048924692;
                }
            }
        }
    }
    var var50;
    if (input[5] < 5.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 28.0) {
                    var50 = -0.026503194;
                } else {
                    var50 = -0.048149955;
                }
            } else {
                if (input[3] < 29.0) {
                    var50 = -0.017479893;
                } else {
                    var50 = -0.048145708;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[0] < 86.0) {
                    var50 = 0.022615463;
                } else {
                    var50 = -0.029142529;
                }
            } else {
                if (input[2] < 2.0) {
                    var50 = -0.0022572493;
                } else {
                    var50 = -0.022585655;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[0] < 90.0) {
                if (input[3] < 28.0) {
                    var50 = 0.038476538;
                } else {
                    var50 = 0.013639651;
                }
            } else {
                if (input[3] < 25.0) {
                    var50 = 0.031087354;
                } else {
                    var50 = -0.044897668;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[0] < 50.0) {
                    var50 = 0.0072534913;
                } else {
                    var50 = 0.048853725;
                }
            } else {
                if (input[0] < 75.0) {
                    var50 = 0.031185953;
                } else {
                    var50 = -0.019456413;
                }
            }
        }
    }
    var var51;
    if (input[6] < 1.0) {
        if (input[3] < 28.0) {
            if (input[3] < 23.0) {
                if (input[8] < 9.0) {
                    var51 = 0.037830528;
                } else {
                    var51 = 0.003916886;
                }
            } else {
                if (input[2] < 2.0) {
                    var51 = 0.008269151;
                } else {
                    var51 = -0.0196772;
                }
            }
        } else {
            if (input[4] < 21.0) {
                if (input[4] < 17.0) {
                    var51 = 0.03986136;
                } else {
                    var51 = 0.002587017;
                }
            } else {
                if (input[7] < 1.0) {
                    var51 = -0.048371606;
                } else {
                    var51 = -0.03594029;
                }
            }
        }
    } else {
        if (input[4] < 27.0) {
            if (input[3] < 29.0) {
                if (input[3] < 24.0) {
                    var51 = 0.046768673;
                } else {
                    var51 = 0.01431696;
                }
            } else {
                if (input[2] < 2.0) {
                    var51 = -0.014112822;
                } else {
                    var51 = -0.039925214;
                }
            }
        } else {
            if (input[6] < 4.0) {
                if (input[9] < 1.0) {
                    var51 = -0.049762648;
                } else {
                    var51 = -0.035580218;
                }
            } else {
                if (input[0] < 76.0) {
                    var51 = -0.027108168;
                } else {
                    var51 = -0.05135974;
                }
            }
        }
    }
    var var52;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 28.0) {
                    var52 = -0.02718625;
                } else {
                    var52 = -0.04763327;
                }
            } else {
                if (input[4] < 27.0) {
                    var52 = -0.017059207;
                } else {
                    var52 = -0.051195182;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 30.0) {
                    var52 = 0.0023905865;
                } else {
                    var52 = -0.034243226;
                }
            } else {
                if (input[6] < 8.0) {
                    var52 = -0.044040915;
                } else {
                    var52 = 0.027049217;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[3] < 25.0) {
                if (input[1] < 3.0) {
                    var52 = -0.0076348977;
                } else {
                    var52 = 0.047950316;
                }
            } else {
                if (input[4] < 23.0) {
                    var52 = 0.043693747;
                } else {
                    var52 = 0.004747713;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 23.0) {
                    var52 = 0.042748254;
                } else {
                    var52 = 0.050813925;
                }
            } else {
                if (input[8] < 9.0) {
                    var52 = 0.021244755;
                } else {
                    var52 = -0.04969991;
                }
            }
        }
    }
    var var53;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 28.0) {
                    var53 = -0.025423339;
                } else {
                    var53 = -0.04749487;
                }
            } else {
                if (input[3] < 29.0) {
                    var53 = -0.015609075;
                } else {
                    var53 = -0.046831172;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[0] < 86.0) {
                    var53 = 0.021160513;
                } else {
                    var53 = -0.02537525;
                }
            } else {
                if (input[2] < 2.0) {
                    var53 = -0.0010576872;
                } else {
                    var53 = -0.019175794;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[3] < 25.0) {
                if (input[1] < 7.0) {
                    var53 = 0.018971814;
                } else {
                    var53 = 0.04810546;
                }
            } else {
                if (input[0] < 86.0) {
                    var53 = 0.01952078;
                } else {
                    var53 = -0.021851348;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[0] < 49.0) {
                    var53 = 0.0034906473;
                } else {
                    var53 = 0.04821725;
                }
            } else {
                if (input[8] < 9.0) {
                    var53 = 0.021380072;
                } else {
                    var53 = -0.059746902;
                }
            }
        }
    }
    var var54;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 28.0) {
                    var54 = -0.02470946;
                } else {
                    var54 = -0.046906684;
                }
            } else {
                if (input[7] < 1.0) {
                    var54 = -0.043925967;
                } else {
                    var54 = -0.012699047;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[2] < 2.0) {
                    var54 = 0.011731989;
                } else {
                    var54 = -0.01108579;
                }
            } else {
                if (input[6] < 7.0) {
                    var54 = -0.04572981;
                } else {
                    var54 = 0.0047127567;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[4] < 23.0) {
                if (input[0] < 91.0) {
                    var54 = 0.045113556;
                } else {
                    var54 = 0.00499948;
                }
            } else {
                if (input[3] < 26.0) {
                    var54 = 0.041814838;
                } else {
                    var54 = 0.002948704;
                }
            }
        } else {
            if (input[0] < 51.0) {
                if (input[6] < 6.0) {
                    var54 = -0.022823354;
                } else {
                    var54 = 0.03964087;
                }
            } else {
                if (input[3] < 29.0) {
                    var54 = 0.047992256;
                } else {
                    var54 = 0.014768687;
                }
            }
        }
    }
    var var55;
    if (input[5] < 2.0) {
        if (input[6] < 1.0) {
            if (input[3] < 28.0) {
                if (input[5] < 1.0) {
                    var55 = -0.023189971;
                } else {
                    var55 = 0.012407902;
                }
            } else {
                if (input[4] < 23.0) {
                    var55 = -0.012973196;
                } else {
                    var55 = -0.047470912;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var55 = -0.0035103187;
                } else {
                    var55 = -0.043710258;
                }
            } else {
                if (input[6] < 8.0) {
                    var55 = -0.05026486;
                } else {
                    var55 = 0.014415975;
                }
            }
        }
    } else {
        if (input[5] < 11.0) {
            if (input[4] < 20.0) {
                if (input[1] < 11.0) {
                    var55 = -0.016982492;
                } else {
                    var55 = 0.04411322;
                }
            } else {
                if (input[3] < 28.0) {
                    var55 = 0.022415997;
                } else {
                    var55 = -0.008146628;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[3] < 25.0) {
                    var55 = 0.04876048;
                } else {
                    var55 = 0.025594635;
                }
            } else {
                if (input[0] < 46.0) {
                    var55 = 0.001396211;
                } else {
                    var55 = 0.05010873;
                }
            }
        }
    }
    var var56;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 27.0) {
                    var56 = -0.018570041;
                } else {
                    var56 = -0.04573045;
                }
            } else {
                if (input[4] < 27.0) {
                    var56 = -0.014152895;
                } else {
                    var56 = -0.050183065;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[0] < 86.0) {
                    var56 = 0.004168611;
                } else {
                    var56 = -0.028776502;
                }
            } else {
                if (input[6] < 8.0) {
                    var56 = -0.043916043;
                } else {
                    var56 = 0.021582192;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[0] < 89.0) {
                if (input[4] < 22.0) {
                    var56 = 0.04673889;
                } else {
                    var56 = 0.016553558;
                }
            } else {
                if (input[2] < 2.0) {
                    var56 = 0.0014641299;
                } else {
                    var56 = -0.043969397;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 22.0) {
                    var56 = 0.039626423;
                } else {
                    var56 = 0.049606066;
                }
            } else {
                if (input[5] < 30.0) {
                    var56 = 0.018609961;
                } else {
                    var56 = -0.056644756;
                }
            }
        }
    }
    var var57;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 28.0) {
                    var57 = -0.021259848;
                } else {
                    var57 = -0.04586517;
                }
            } else {
                if (input[4] < 27.0) {
                    var57 = -0.013232427;
                } else {
                    var57 = -0.050391164;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[4] < 19.0) {
                    var57 = 0.03988188;
                } else {
                    var57 = -0.002847702;
                }
            } else {
                if (input[6] < 6.0) {
                    var57 = -0.043873843;
                } else {
                    var57 = -0.00624771;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[4] < 23.0) {
                if (input[4] < 20.0) {
                    var57 = 0.047510542;
                } else {
                    var57 = 0.031460665;
                }
            } else {
                if (input[3] < 28.0) {
                    var57 = 0.03251346;
                } else {
                    var57 = -0.0032251568;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var57 = 0.04672191;
                } else {
                    var57 = -0.018241262;
                }
            } else {
                if (input[5] < 30.0) {
                    var57 = 0.01844517;
                } else {
                    var57 = -0.054835428;
                }
            }
        }
    }
    var var58;
    if (input[5] < 2.0) {
        if (input[6] < 1.0) {
            if (input[4] < 23.0) {
                if (input[2] < 2.0) {
                    var58 = 0.018937493;
                } else {
                    var58 = -0.026633201;
                }
            } else {
                if (input[5] < 1.0) {
                    var58 = -0.044417303;
                } else {
                    var58 = -0.021986088;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[7] < 1.0) {
                    var58 = -0.036960162;
                } else {
                    var58 = -0.003236788;
                }
            } else {
                if (input[6] < 7.0) {
                    var58 = -0.04984846;
                } else {
                    var58 = 0.0022205848;
                }
            }
        }
    } else {
        if (input[5] < 14.0) {
            if (input[4] < 22.0) {
                if (input[1] < 9.0) {
                    var58 = -0.032494944;
                } else {
                    var58 = 0.03821371;
                }
            } else {
                if (input[4] < 27.0) {
                    var58 = 0.005325969;
                } else {
                    var58 = -0.034129534;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[4] < 27.0) {
                    var58 = 0.034388985;
                } else {
                    var58 = -0.04039302;
                }
            } else {
                if (input[4] < 28.0) {
                    var58 = 0.04888775;
                } else {
                    var58 = 0.0037833136;
                }
            }
        }
    }
    var var59;
    if (input[5] < 2.0) {
        if (input[7] < 1.0) {
            if (input[3] < 28.0) {
                if (input[1] < 16.0) {
                    var59 = -0.031994987;
                } else {
                    var59 = -0.010352784;
                }
            } else {
                if (input[5] < 1.0) {
                    var59 = -0.047396384;
                } else {
                    var59 = -0.029710798;
                }
            }
        } else {
            if (input[3] < 27.0) {
                if (input[0] < 70.0) {
                    var59 = 0.051075887;
                } else {
                    var59 = 0.0057523474;
                }
            } else {
                if (input[6] < 1.0) {
                    var59 = -0.038588535;
                } else {
                    var59 = -0.013670188;
                }
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[0] < 86.0) {
                if (input[3] < 28.0) {
                    var59 = 0.027372375;
                } else {
                    var59 = 0.0035796997;
                }
            } else {
                if (input[3] < 25.0) {
                    var59 = 0.027116189;
                } else {
                    var59 = -0.028776629;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[3] < 25.0) {
                    var59 = 0.04875002;
                } else {
                    var59 = 0.024649065;
                }
            } else {
                if (input[0] < 52.0) {
                    var59 = 0.0056483704;
                } else {
                    var59 = 0.04917645;
                }
            }
        }
    }
    var var60;
    if (input[5] < 2.0) {
        if (input[4] < 21.0) {
            if (input[1] < 16.0) {
                if (input[4] < 13.0) {
                    var60 = 0.060972895;
                } else {
                    var60 = -0.014187059;
                }
            } else {
                if (input[7] < 1.0) {
                    var60 = 0.008547005;
                } else {
                    var60 = 0.06599974;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var60 = -0.04589974;
                } else {
                    var60 = -0.02853213;
                }
            } else {
                if (input[4] < 27.0) {
                    var60 = -0.016803924;
                } else {
                    var60 = -0.04902486;
                }
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[4] < 20.0) {
                if (input[1] < 11.0) {
                    var60 = -0.0075500566;
                } else {
                    var60 = 0.044616234;
                }
            } else {
                if (input[0] < 91.0) {
                    var60 = 0.004301297;
                } else {
                    var60 = -0.043475546;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[4] < 22.0) {
                    var60 = 0.04812374;
                } else {
                    var60 = 0.025824903;
                }
            } else {
                if (input[0] < 38.0) {
                    var60 = -0.022130927;
                } else {
                    var60 = 0.048537284;
                }
            }
        }
    }
    var var61;
    if (input[5] < 6.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 28.0) {
                    var61 = -0.018014817;
                } else {
                    var61 = -0.04448828;
                }
            } else {
                if (input[3] < 29.0) {
                    var61 = -0.009989664;
                } else {
                    var61 = -0.0450836;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[1] < 9.0) {
                    var61 = -0.043031078;
                } else {
                    var61 = 0.019905554;
                }
            } else {
                if (input[0] < 83.0) {
                    var61 = -0.0062106648;
                } else {
                    var61 = -0.024886532;
                }
            }
        }
    } else {
        if (input[5] < 17.0) {
            if (input[3] < 25.0) {
                if (input[1] < 3.0) {
                    var61 = -0.023789613;
                } else {
                    var61 = 0.045620944;
                }
            } else {
                if (input[0] < 86.0) {
                    var61 = 0.015702415;
                } else {
                    var61 = -0.019349458;
                }
            }
        } else {
            if (input[0] < 49.0) {
                if (input[6] < 6.0) {
                    var61 = -0.041879572;
                } else {
                    var61 = 0.038155954;
                }
            } else {
                if (input[3] < 29.0) {
                    var61 = 0.0461949;
                } else {
                    var61 = 0.0064575667;
                }
            }
        }
    }
    var var62;
    if (input[5] < 2.0) {
        if (input[4] < 23.0) {
            if (input[4] < 16.0) {
                if (input[4] < 11.0) {
                    var62 = 0.075434744;
                } else {
                    var62 = 0.03362527;
                }
            } else {
                if (input[2] < 2.0) {
                    var62 = 0.028019655;
                } else {
                    var62 = -0.012576302;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[9] < 1.0) {
                    var62 = -0.006376553;
                } else {
                    var62 = 0.026924554;
                }
            } else {
                if (input[6] < 1.0) {
                    var62 = -0.045449488;
                } else {
                    var62 = -0.025931329;
                }
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[3] < 25.0) {
                if (input[8] < 9.0) {
                    var62 = 0.040390972;
                } else {
                    var62 = 0.0063434388;
                }
            } else {
                if (input[4] < 22.0) {
                    var62 = 0.03211797;
                } else {
                    var62 = -0.003996097;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[3] < 25.0) {
                    var62 = 0.047939736;
                } else {
                    var62 = 0.022261359;
                }
            } else {
                if (input[3] < 30.0) {
                    var62 = 0.047961768;
                } else {
                    var62 = -0.004865626;
                }
            }
        }
    }
    var var63;
    if (input[5] < 6.0) {
        if (input[4] < 27.0) {
            if (input[3] < 29.0) {
                if (input[9] < 1.0) {
                    var63 = -0.010946819;
                } else {
                    var63 = 0.026149912;
                }
            } else {
                if (input[5] < 1.0) {
                    var63 = -0.046929937;
                } else {
                    var63 = -0.017443174;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[7] < 11.0) {
                    var63 = -0.05000758;
                } else {
                    var63 = -0.0052183885;
                }
            } else {
                if (input[9] < 1.0) {
                    var63 = -0.041547623;
                } else {
                    var63 = -0.011080089;
                }
            }
        }
    } else {
        if (input[5] < 17.0) {
            if (input[3] < 25.0) {
                if (input[1] < 9.0) {
                    var63 = 0.017962802;
                } else {
                    var63 = 0.046679832;
                }
            } else {
                if (input[4] < 23.0) {
                    var63 = 0.040340226;
                } else {
                    var63 = 0.00053721457;
                }
            }
        } else {
            if (input[0] < 45.0) {
                if (input[8] < 1.0) {
                    var63 = -0.062712245;
                } else {
                    var63 = 0.016515343;
                }
            } else {
                if (input[3] < 29.0) {
                    var63 = 0.045402862;
                } else {
                    var63 = 0.005027148;
                }
            }
        }
    }
    var var64;
    if (input[5] < 2.0) {
        if (input[7] < 1.0) {
            if (input[3] < 28.0) {
                if (input[6] < 2.0) {
                    var64 = -0.025452524;
                } else {
                    var64 = 0.0021261736;
                }
            } else {
                if (input[4] < 16.0) {
                    var64 = 0.027124574;
                } else {
                    var64 = -0.046174966;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var64 = -0.0015182833;
                } else {
                    var64 = -0.041473623;
                }
            } else {
                if (input[6] < 6.0) {
                    var64 = -0.048839238;
                } else {
                    var64 = -0.0066232644;
                }
            }
        }
    } else {
        if (input[5] < 14.0) {
            if (input[4] < 20.0) {
                if (input[1] < 8.0) {
                    var64 = -0.038270053;
                } else {
                    var64 = 0.043323692;
                }
            } else {
                if (input[3] < 25.0) {
                    var64 = 0.035864748;
                } else {
                    var64 = -0.0023846317;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[3] < 25.0) {
                    var64 = 0.04881964;
                } else {
                    var64 = 0.022660753;
                }
            } else {
                if (input[4] < 28.0) {
                    var64 = 0.047432885;
                } else {
                    var64 = -0.01443237;
                }
            }
        }
    }
    var var65;
    if (input[5] < 7.0) {
        if (input[4] < 27.0) {
            if (input[3] < 29.0) {
                if (input[9] < 1.0) {
                    var65 = -0.009227059;
                } else {
                    var65 = 0.025198145;
                }
            } else {
                if (input[5] < 1.0) {
                    var65 = -0.046078574;
                } else {
                    var65 = -0.016074661;
                }
            }
        } else {
            if (input[5] < 3.0) {
                if (input[6] < 7.0) {
                    var65 = -0.049481418;
                } else {
                    var65 = 0.007063386;
                }
            } else {
                if (input[0] < 70.0) {
                    var65 = -0.012248613;
                } else {
                    var65 = -0.040020283;
                }
            }
        }
    } else {
        if (input[5] < 17.0) {
            if (input[4] < 23.0) {
                if (input[4] < 17.0) {
                    var65 = 0.049065273;
                } else {
                    var65 = 0.03523526;
                }
            } else {
                if (input[3] < 27.0) {
                    var65 = 0.035732877;
                } else {
                    var65 = -0.0036740792;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[0] < 41.0) {
                    var65 = -0.028429015;
                } else {
                    var65 = 0.044536825;
                }
            } else {
                if (input[0] < 66.0) {
                    var65 = -0.06006066;
                } else {
                    var65 = 0.0052016475;
                }
            }
        }
    }
    var var66;
    if (input[5] < 3.0) {
        if (input[7] < 1.0) {
            if (input[3] < 28.0) {
                if (input[3] < 21.0) {
                    var66 = 0.03043125;
                } else {
                    var66 = -0.019745931;
                }
            } else {
                if (input[5] < 1.0) {
                    var66 = -0.046072215;
                } else {
                    var66 = -0.025586337;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[9] < 1.0) {
                    var66 = -0.012941793;
                } else {
                    var66 = 0.024280569;
                }
            } else {
                if (input[5] < 1.0) {
                    var66 = -0.043484416;
                } else {
                    var66 = -0.016527127;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[0] < 86.0) {
                if (input[3] < 30.0) {
                    var66 = 0.015535809;
                } else {
                    var66 = -0.026297454;
                }
            } else {
                if (input[2] < 2.0) {
                    var66 = -0.0006345559;
                } else {
                    var66 = -0.037100296;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[0] < 51.0) {
                    var66 = -0.007629284;
                } else {
                    var66 = 0.044027742;
                }
            } else {
                if (input[0] < 72.0) {
                    var66 = 0.026701203;
                } else {
                    var66 = -0.03033382;
                }
            }
        }
    }
    var var67;
    if (input[5] < 7.0) {
        if (input[5] < 1.0) {
            if (input[6] < 1.0) {
                if (input[3] < 27.0) {
                    var67 = -0.011671552;
                } else {
                    var67 = -0.042220607;
                }
            } else {
                if (input[7] < 1.0) {
                    var67 = -0.03833009;
                } else {
                    var67 = -0.004998235;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[3] < 28.0) {
                    var67 = 0.025358785;
                } else {
                    var67 = 0.003048517;
                }
            } else {
                if (input[0] < 74.0) {
                    var67 = 0.001712179;
                } else {
                    var67 = -0.019437375;
                }
            }
        }
    } else {
        if (input[5] < 17.0) {
            if (input[3] < 25.0) {
                if (input[1] < 3.0) {
                    var67 = -0.011738614;
                } else {
                    var67 = 0.04594352;
                }
            } else {
                if (input[0] < 90.0) {
                    var67 = 0.012757733;
                } else {
                    var67 = -0.031279225;
                }
            }
        } else {
            if (input[0] < 49.0) {
                if (input[6] < 6.0) {
                    var67 = -0.05213955;
                } else {
                    var67 = 0.036461793;
                }
            } else {
                if (input[5] < 22.0) {
                    var67 = 0.032197427;
                } else {
                    var67 = 0.04737959;
                }
            }
        }
    }
    var var68;
    if (input[5] < 6.0) {
        if (input[4] < 27.0) {
            if (input[3] < 29.0) {
                if (input[7] < 1.0) {
                    var68 = -0.025585879;
                } else {
                    var68 = 0.0031930336;
                }
            } else {
                if (input[5] < 1.0) {
                    var68 = -0.045101944;
                } else {
                    var68 = -0.016175345;
                }
            }
        } else {
            if (input[5] < 3.0) {
                if (input[7] < 11.0) {
                    var68 = -0.048561543;
                } else {
                    var68 = -0.0011925237;
                }
            } else {
                if (input[0] < 67.0) {
                    var68 = -0.009771467;
                } else {
                    var68 = -0.037228208;
                }
            }
        }
    } else {
        if (input[5] < 17.0) {
            if (input[3] < 25.0) {
                if (input[7] < 12.0) {
                    var68 = 0.043971438;
                } else {
                    var68 = -0.005466138;
                }
            } else {
                if (input[4] < 23.0) {
                    var68 = 0.03860331;
                } else {
                    var68 = 0.001055113;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[0] < 49.0) {
                    var68 = -0.0072381;
                } else {
                    var68 = 0.043759402;
                }
            } else {
                if (input[0] < 66.0) {
                    var68 = -0.061332263;
                } else {
                    var68 = -0.0005933916;
                }
            }
        }
    }
    var var69;
    if (input[5] < 2.0) {
        if (input[7] < 1.0) {
            if (input[3] < 28.0) {
                if (input[3] < 21.0) {
                    var69 = 0.018921072;
                } else {
                    var69 = -0.01867347;
                }
            } else {
                if (input[4] < 16.0) {
                    var69 = 0.031072913;
                } else {
                    var69 = -0.044362437;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var69 = 0.0007785265;
                } else {
                    var69 = -0.039661553;
                }
            } else {
                if (input[7] < 12.0) {
                    var69 = -0.04790675;
                } else {
                    var69 = 0.006977354;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[3] < 25.0) {
                if (input[8] < 9.0) {
                    var69 = 0.03923521;
                } else {
                    var69 = 0.0039216545;
                }
            } else {
                if (input[4] < 22.0) {
                    var69 = 0.031173153;
                } else {
                    var69 = -0.003866569;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[3] < 25.0) {
                    var69 = 0.047531124;
                } else {
                    var69 = 0.02003886;
                }
            } else {
                if (input[0] < 53.0) {
                    var69 = 0.0029995935;
                } else {
                    var69 = 0.0471789;
                }
            }
        }
    }
    var var70;
    if (input[4] < 27.0) {
        if (input[3] < 29.0) {
            if (input[3] < 24.0) {
                if (input[1] < 12.0) {
                    var70 = 0.012525934;
                } else {
                    var70 = 0.044181347;
                }
            } else {
                if (input[4] < 20.0) {
                    var70 = 0.03752245;
                } else {
                    var70 = -0.0024642046;
                }
            }
        } else {
            if (input[6] < 2.0) {
                if (input[2] < 2.0) {
                    var70 = -0.02808394;
                } else {
                    var70 = -0.045499884;
                }
            } else {
                if (input[3] < 30.0) {
                    var70 = 0.008870987;
                } else {
                    var70 = -0.028477063;
                }
            }
        }
    } else {
        if (input[6] < 4.0) {
            if (input[7] < 10.0) {
                if (input[4] < 28.0) {
                    var70 = -0.04205138;
                } else {
                    var70 = -0.048588254;
                }
            } else {
                if (input[6] < 2.0) {
                    var70 = -0.026658496;
                } else {
                    var70 = 0.012824977;
                }
            }
        } else {
            if (input[0] < 76.0) {
                if (input[0] < 58.0) {
                    var70 = -0.04908672;
                } else {
                    var70 = -0.00427694;
                }
            } else {
                if (input[7] < 8.0) {
                    var70 = -0.052439746;
                } else {
                    var70 = -0.0032546432;
                }
            }
        }
    }
    var var71;
    if (input[5] < 2.0) {
        if (input[6] < 1.0) {
            if (input[3] < 27.0) {
                if (input[3] < 23.0) {
                    var71 = 0.018770738;
                } else {
                    var71 = -0.013364387;
                }
            } else {
                if (input[4] < 23.0) {
                    var71 = 0.0006656789;
                } else {
                    var71 = -0.042070992;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var71 = 0.002952014;
                } else {
                    var71 = -0.03685839;
                }
            } else {
                if (input[7] < 11.0) {
                    var71 = -0.046731155;
                } else {
                    var71 = 0.0060256696;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[4] < 18.0) {
                if (input[1] < 8.0) {
                    var71 = -0.015501934;
                } else {
                    var71 = 0.047018323;
                }
            } else {
                if (input[3] < 27.0) {
                    var71 = 0.024350753;
                } else {
                    var71 = -0.002935765;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[3] < 25.0) {
                    var71 = 0.047788016;
                } else {
                    var71 = 0.018497095;
                }
            } else {
                if (input[3] < 30.0) {
                    var71 = 0.045973122;
                } else {
                    var71 = -0.004075137;
                }
            }
        }
    }
    var var72;
    if (input[5] < 6.0) {
        if (input[4] < 27.0) {
            if (input[3] < 29.0) {
                if (input[9] < 1.0) {
                    var72 = -0.008855092;
                } else {
                    var72 = 0.023610635;
                }
            } else {
                if (input[5] < 1.0) {
                    var72 = -0.04459406;
                } else {
                    var72 = -0.016344955;
                }
            }
        } else {
            if (input[6] < 6.0) {
                if (input[5] < 3.0) {
                    var72 = -0.047974776;
                } else {
                    var72 = -0.034626734;
                }
            } else {
                if (input[8] < 1.0) {
                    var72 = 0.008746134;
                } else {
                    var72 = -0.020410554;
                }
            }
        }
    } else {
        if (input[5] < 17.0) {
            if (input[4] < 22.0) {
                if (input[5] < 7.0) {
                    var72 = 0.0098926425;
                } else {
                    var72 = 0.043239612;
                }
            } else {
                if (input[3] < 28.0) {
                    var72 = 0.026477745;
                } else {
                    var72 = -0.0032939946;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 22.0) {
                    var72 = 0.030538663;
                } else {
                    var72 = 0.045877926;
                }
            } else {
                if (input[6] < 5.0) {
                    var72 = -0.033890467;
                } else {
                    var72 = 0.018710392;
                }
            }
        }
    }
    var var73;
    if (input[5] < 1.0) {
        if (input[6] < 1.0) {
            if (input[4] < 23.0) {
                if (input[1] < 20.0) {
                    var73 = -0.013902518;
                } else {
                    var73 = 0.07486134;
                }
            } else {
                if (input[7] < 8.0) {
                    var73 = -0.039518557;
                } else {
                    var73 = 0.029868731;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[7] < 1.0) {
                    var73 = -0.03250536;
                } else {
                    var73 = 0.0022154762;
                }
            } else {
                if (input[7] < 11.0) {
                    var73 = -0.046787515;
                } else {
                    var73 = 0.002759241;
                }
            }
        }
    } else {
        if (input[5] < 15.0) {
            if (input[2] < 2.0) {
                if (input[4] < 27.0) {
                    var73 = 0.016031383;
                } else {
                    var73 = -0.023159329;
                }
            } else {
                if (input[0] < 86.0) {
                    var73 = -0.0017010339;
                } else {
                    var73 = -0.033886246;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[4] < 21.0) {
                    var73 = 0.04610534;
                } else {
                    var73 = 0.020424623;
                }
            } else {
                if (input[0] < 52.0) {
                    var73 = 0.004633003;
                } else {
                    var73 = 0.046617366;
                }
            }
        }
    }
    var var74;
    if (input[5] < 9.0) {
        if (input[4] < 27.0) {
            if (input[3] < 30.0) {
                if (input[2] < 2.0) {
                    var74 = 0.009171921;
                } else {
                    var74 = -0.0127618415;
                }
            } else {
                if (input[5] < 1.0) {
                    var74 = -0.046914767;
                } else {
                    var74 = -0.026093772;
                }
            }
        } else {
            if (input[5] < 3.0) {
                if (input[7] < 9.0) {
                    var74 = -0.04720146;
                } else {
                    var74 = -0.008815747;
                }
            } else {
                if (input[4] < 28.0) {
                    var74 = -0.0035580613;
                } else {
                    var74 = -0.035986476;
                }
            }
        }
    } else {
        if (input[5] < 22.0) {
            if (input[3] < 25.0) {
                if (input[1] < 3.0) {
                    var74 = -0.02140343;
                } else {
                    var74 = 0.046409924;
                }
            } else {
                if (input[4] < 23.0) {
                    var74 = 0.04220296;
                } else {
                    var74 = 0.0021320737;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var74 = 0.045501206;
                } else {
                    var74 = -0.005519996;
                }
            } else {
                if (input[5] < 28.0) {
                    var74 = 0.02414202;
                } else {
                    var74 = -0.043871846;
                }
            }
        }
    }
    var var75;
    if (input[5] < 6.0) {
        if (input[7] < 1.0) {
            if (input[5] < 1.0) {
                if (input[6] < 3.0) {
                    var75 = -0.040631548;
                } else {
                    var75 = -0.014566818;
                }
            } else {
                if (input[0] < 89.0) {
                    var75 = -0.009454487;
                } else {
                    var75 = -0.045344807;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[9] < 1.0) {
                    var75 = 0.00015180699;
                } else {
                    var75 = 0.029707972;
                }
            } else {
                if (input[6] < 1.0) {
                    var75 = -0.02818172;
                } else {
                    var75 = -0.008263348;
                }
            }
        }
    } else {
        if (input[5] < 17.0) {
            if (input[0] < 93.0) {
                if (input[0] < 74.0) {
                    var75 = 0.023464954;
                } else {
                    var75 = 0.0055299397;
                }
            } else {
                if (input[0] < 100.0) {
                    var75 = -0.038439494;
                } else {
                    var75 = -0.09192908;
                }
            }
        } else {
            if (input[0] < 51.0) {
                if (input[6] < 4.0) {
                    var75 = -0.052891027;
                } else {
                    var75 = 0.022991806;
                }
            } else {
                if (input[5] < 22.0) {
                    var75 = 0.028803313;
                } else {
                    var75 = 0.045461435;
                }
            }
        }
    }
    var var76;
    if (input[5] < 1.0) {
        if (input[6] < 1.0) {
            if (input[4] < 23.0) {
                if (input[2] < 2.0) {
                    var76 = 0.023095539;
                } else {
                    var76 = -0.016988201;
                }
            } else {
                if (input[7] < 3.0) {
                    var76 = -0.040797077;
                } else {
                    var76 = -0.01871038;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[7] < 1.0) {
                    var76 = -0.029338771;
                } else {
                    var76 = 0.003092704;
                }
            } else {
                if (input[7] < 11.0) {
                    var76 = -0.046181228;
                } else {
                    var76 = 0.0028748536;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[4] < 23.0) {
                if (input[4] < 17.0) {
                    var76 = 0.045055065;
                } else {
                    var76 = 0.018424599;
                }
            } else {
                if (input[2] < 2.0) {
                    var76 = 0.009225921;
                } else {
                    var76 = -0.008621361;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[4] < 21.0) {
                    var76 = 0.047542956;
                } else {
                    var76 = 0.016237935;
                }
            } else {
                if (input[0] < 49.0) {
                    var76 = -0.007881427;
                } else {
                    var76 = 0.045091312;
                }
            }
        }
    }
    var var77;
    if (input[5] < 7.0) {
        if (input[4] < 27.0) {
            if (input[3] < 29.0) {
                if (input[7] < 1.0) {
                    var77 = -0.019799678;
                } else {
                    var77 = 0.0036978472;
                }
            } else {
                if (input[5] < 1.0) {
                    var77 = -0.043088388;
                } else {
                    var77 = -0.01223839;
                }
            }
        } else {
            if (input[5] < 3.0) {
                if (input[7] < 9.0) {
                    var77 = -0.047118865;
                } else {
                    var77 = -0.0054835174;
                }
            } else {
                if (input[0] < 70.0) {
                    var77 = -0.005814466;
                } else {
                    var77 = -0.038708854;
                }
            }
        }
    } else {
        if (input[5] < 22.0) {
            if (input[3] < 25.0) {
                if (input[0] < 89.0) {
                    var77 = 0.045481864;
                } else {
                    var77 = 0.022221461;
                }
            } else {
                if (input[4] < 23.0) {
                    var77 = 0.04015415;
                } else {
                    var77 = -0.00047166325;
                }
            }
        } else {
            if (input[0] < 52.0) {
                if (input[6] < 5.0) {
                    var77 = -0.05046148;
                } else {
                    var77 = 0.030856917;
                }
            } else {
                if (input[4] < 27.0) {
                    var77 = 0.04526552;
                } else {
                    var77 = -0.014134996;
                }
            }
        }
    }
    var var78;
    if (input[3] < 25.0) {
        if (input[3] < 19.0) {
            var78 = 0.05031967;
        } else {
            if (input[8] < 9.0) {
                if (input[6] < 2.0) {
                    var78 = 0.019732175;
                } else {
                    var78 = 0.040980075;
                }
            } else {
                if (input[0] < 78.0) {
                    var78 = 0.009951461;
                } else {
                    var78 = -0.03917077;
                }
            }
        }
    } else {
        if (input[4] < 21.0) {
            if (input[4] < 17.0) {
                if (input[4] < 10.0) {
                    var78 = 0.05879364;
                } else {
                    var78 = 0.03823118;
                }
            } else {
                if (input[2] < 2.0) {
                    var78 = 0.03459407;
                } else {
                    var78 = 0.0027340252;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 30.0) {
                    var78 = -0.0042685615;
                } else {
                    var78 = -0.036576055;
                }
            } else {
                if (input[6] < 4.0) {
                    var78 = -0.045128923;
                } else {
                    var78 = -0.020189038;
                }
            }
        }
    }
    var var79;
    if (input[5] < 7.0) {
        if (input[4] < 27.0) {
            if (input[3] < 30.0) {
                if (input[2] < 2.0) {
                    var79 = 0.007163567;
                } else {
                    var79 = -0.012115728;
                }
            } else {
                if (input[5] < 1.0) {
                    var79 = -0.046309054;
                } else {
                    var79 = -0.023234745;
                }
            }
        } else {
            if (input[5] < 3.0) {
                if (input[6] < 6.0) {
                    var79 = -0.04664467;
                } else {
                    var79 = -0.0028778056;
                }
            } else {
                if (input[0] < 67.0) {
                    var79 = -0.001432179;
                } else {
                    var79 = -0.031048093;
                }
            }
        }
    } else {
        if (input[5] < 20.0) {
            if (input[4] < 22.0) {
                if (input[1] < 10.0) {
                    var79 = -0.012341506;
                } else {
                    var79 = 0.0430901;
                }
            } else {
                if (input[3] < 27.0) {
                    var79 = 0.03207009;
                } else {
                    var79 = -0.0022781275;
                }
            }
        } else {
            if (input[0] < 55.0) {
                if (input[6] < 4.0) {
                    var79 = -0.044561;
                } else {
                    var79 = 0.027331421;
                }
            } else {
                if (input[0] < 101.0) {
                    var79 = 0.042850744;
                } else {
                    var79 = -0.0243444;
                }
            }
        }
    }
    var var80;
    if (input[5] < 2.0) {
        if (input[6] < 1.0) {
            if (input[3] < 28.0) {
                if (input[7] < 3.0) {
                    var80 = -0.012109801;
                } else {
                    var80 = 0.020307722;
                }
            } else {
                if (input[4] < 23.0) {
                    var80 = 0.002047983;
                } else {
                    var80 = -0.040797554;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var80 = 0.0041561755;
                } else {
                    var80 = -0.033669386;
                }
            } else {
                if (input[6] < 6.0) {
                    var80 = -0.04572625;
                } else {
                    var80 = 0.003535925;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[3] < 24.0) {
                if (input[8] < 9.0) {
                    var80 = 0.03957369;
                } else {
                    var80 = -0.0064594285;
                }
            } else {
                if (input[4] < 18.0) {
                    var80 = 0.03890599;
                } else {
                    var80 = -0.00035856673;
                }
            }
        } else {
            if (input[5] < 22.0) {
                if (input[3] < 25.0) {
                    var80 = 0.046539735;
                } else {
                    var80 = 0.013512139;
                }
            } else {
                if (input[3] < 30.0) {
                    var80 = 0.04325858;
                } else {
                    var80 = -0.0071603875;
                }
            }
        }
    }
    var var81;
    if (input[5] < 2.0) {
        if (input[7] < 1.0) {
            if (input[3] < 28.0) {
                if (input[3] < 16.0) {
                    var81 = 0.038546782;
                } else {
                    var81 = -0.015793009;
                }
            } else {
                if (input[4] < 22.0) {
                    var81 = -0.0074268742;
                } else {
                    var81 = -0.04282403;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var81 = 0.001416493;
                } else {
                    var81 = -0.03496914;
                }
            } else {
                if (input[7] < 9.0) {
                    var81 = -0.046224028;
                } else {
                    var81 = -0.0010644369;
                }
            }
        }
    } else {
        if (input[5] < 21.0) {
            if (input[3] < 24.0) {
                if (input[1] < 7.0) {
                    var81 = -0.0021505165;
                } else {
                    var81 = 0.040039334;
                }
            } else {
                if (input[4] < 18.0) {
                    var81 = 0.041107144;
                } else {
                    var81 = 0.00023146019;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 24.0) {
                    var81 = 0.032130416;
                } else {
                    var81 = 0.045226138;
                }
            } else {
                if (input[5] < 28.0) {
                    var81 = 0.010745267;
                } else {
                    var81 = -0.0551718;
                }
            }
        }
    }
    var var82;
    if (input[4] < 27.0) {
        if (input[3] < 30.0) {
            if (input[3] < 23.0) {
                if (input[1] < 8.0) {
                    var82 = -0.0016899797;
                } else {
                    var82 = 0.042830575;
                }
            } else {
                if (input[4] < 17.0) {
                    var82 = 0.042680085;
                } else {
                    var82 = -0.0013654393;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[0] < 63.0) {
                    var82 = 0.0022720378;
                } else {
                    var82 = -0.026013529;
                }
            } else {
                if (input[0] < 56.0) {
                    var82 = -0.02107613;
                } else {
                    var82 = -0.04381349;
                }
            }
        }
    } else {
        if (input[6] < 4.0) {
            if (input[6] < 1.0) {
                var82 = -0.047849804;
            } else {
                if (input[4] < 28.0) {
                    var82 = -0.023586482;
                } else {
                    var82 = -0.044269934;
                }
            }
        } else {
            if (input[4] < 29.0) {
                if (input[0] < 76.0) {
                    var82 = 0.001948664;
                } else {
                    var82 = -0.033447944;
                }
            } else {
                if (input[2] < 2.0) {
                    var82 = -0.018288461;
                } else {
                    var82 = -0.057835814;
                }
            }
        }
    }
    var var83;
    if (input[5] < 1.0) {
        if (input[6] < 1.0) {
            if (input[3] < 27.0) {
                if (input[0] < 81.0) {
                    var83 = 0.00470077;
                } else {
                    var83 = -0.021695016;
                }
            } else {
                if (input[4] < 23.0) {
                    var83 = -0.0007198013;
                } else {
                    var83 = -0.03995565;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[4] < 27.0) {
                    var83 = 0.0044334508;
                } else {
                    var83 = -0.044169825;
                }
            } else {
                if (input[0] < 62.0) {
                    var83 = -0.0037295152;
                } else {
                    var83 = -0.040776413;
                }
            }
        }
    } else {
        if (input[5] < 17.0) {
            if (input[0] < 89.0) {
                if (input[4] < 23.0) {
                    var83 = 0.026509369;
                } else {
                    var83 = 0.003096863;
                }
            } else {
                if (input[4] < 19.0) {
                    var83 = 0.02719999;
                } else {
                    var83 = -0.03187555;
                }
            }
        } else {
            if (input[0] < 58.0) {
                if (input[3] < 24.0) {
                    var83 = 0.039865687;
                } else {
                    var83 = -0.017263526;
                }
            } else {
                if (input[3] < 29.0) {
                    var83 = 0.039904546;
                } else {
                    var83 = -0.0116947;
                }
            }
        }
    }
    var var84;
    if (input[5] < 1.0) {
        if (input[6] < 1.0) {
            if (input[4] < 23.0) {
                if (input[1] < 20.0) {
                    var84 = -0.008260089;
                } else {
                    var84 = 0.060469992;
                }
            } else {
                if (input[7] < 3.0) {
                    var84 = -0.03786562;
                } else {
                    var84 = -0.016498735;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[4] < 21.0) {
                    var84 = 0.022995308;
                } else {
                    var84 = -0.015545937;
                }
            } else {
                if (input[7] < 2.0) {
                    var84 = 0.06313405;
                } else {
                    var84 = -0.0073791505;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[0] < 86.0) {
                if (input[4] < 28.0) {
                    var84 = 0.007737639;
                } else {
                    var84 = -0.03436796;
                }
            } else {
                if (input[0] < 93.0) {
                    var84 = -0.015832126;
                } else {
                    var84 = -0.04539531;
                }
            }
        } else {
            if (input[5] < 24.0) {
                if (input[0] < 51.0) {
                    var84 = -0.0454428;
                } else {
                    var84 = 0.024992552;
                }
            } else {
                if (input[0] < 58.0) {
                    var84 = 0.016814426;
                } else {
                    var84 = 0.045159113;
                }
            }
        }
    }
    var var85;
    if (input[4] < 27.0) {
        if (input[3] < 30.0) {
            if (input[3] < 24.0) {
                if (input[8] < 9.0) {
                    var85 = 0.038739566;
                } else {
                    var85 = -0.005425166;
                }
            } else {
                if (input[4] < 18.0) {
                    var85 = 0.03897629;
                } else {
                    var85 = -0.0020900096;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[0] < 79.0) {
                    var85 = -0.026642984;
                } else {
                    var85 = -0.0024676044;
                }
            } else {
                if (input[0] < 53.0) {
                    var85 = -0.002137887;
                } else {
                    var85 = -0.042666398;
                }
            }
        }
    } else {
        if (input[6] < 4.0) {
            if (input[7] < 8.0) {
                if (input[6] < 1.0) {
                    var85 = -0.047652584;
                } else {
                    var85 = -0.039099768;
                }
            } else {
                if (input[8] < 9.0) {
                    var85 = -0.023360511;
                } else {
                    var85 = 0.025229296;
                }
            }
        } else {
            if (input[0] < 76.0) {
                if (input[0] < 59.0) {
                    var85 = -0.045614164;
                } else {
                    var85 = 0.0063688806;
                }
            } else {
                if (input[7] < 5.0) {
                    var85 = -0.045402046;
                } else {
                    var85 = -0.006937912;
                }
            }
        }
    }
    var var86;
    if (input[5] < 1.0) {
        if (input[7] < 1.0) {
            if (input[3] < 28.0) {
                if (input[1] < 14.0) {
                    var86 = -0.02812784;
                } else {
                    var86 = 0.002983651;
                }
            } else {
                if (input[2] < 2.0) {
                    var86 = -0.034189988;
                } else {
                    var86 = -0.04351315;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[3] < 27.0) {
                    var86 = 0.008077632;
                } else {
                    var86 = -0.030234793;
                }
            } else {
                if (input[7] < 2.0) {
                    var86 = 0.019476004;
                } else {
                    var86 = -0.017397402;
                }
            }
        }
    } else {
        if (input[5] < 16.0) {
            if (input[0] < 85.0) {
                if (input[3] < 28.0) {
                    var86 = 0.020635402;
                } else {
                    var86 = 0.00225615;
                }
            } else {
                if (input[2] < 2.0) {
                    var86 = -0.0042803357;
                } else {
                    var86 = -0.026483519;
                }
            }
        } else {
            if (input[5] < 23.0) {
                if (input[3] < 25.0) {
                    var86 = 0.046168193;
                } else {
                    var86 = 0.011632942;
                }
            } else {
                if (input[0] < 58.0) {
                    var86 = 0.007668922;
                } else {
                    var86 = 0.04464931;
                }
            }
        }
    }
    var var87;
    if (input[5] < 5.0) {
        if (input[4] < 27.0) {
            if (input[3] < 29.0) {
                if (input[9] < 1.0) {
                    var87 = -0.0061695296;
                } else {
                    var87 = 0.021157876;
                }
            } else {
                if (input[5] < 1.0) {
                    var87 = -0.04043309;
                } else {
                    var87 = -0.008674121;
                }
            }
        } else {
            if (input[5] < 3.0) {
                if (input[7] < 11.0) {
                    var87 = -0.044883154;
                } else {
                    var87 = 0.006586235;
                }
            } else {
                if (input[8] < 1.0) {
                    var87 = 0.0011173676;
                } else {
                    var87 = -0.03242442;
                }
            }
        }
    } else {
        if (input[5] < 22.0) {
            if (input[3] < 25.0) {
                if (input[1] < 7.0) {
                    var87 = -0.02308515;
                } else {
                    var87 = 0.04151791;
                }
            } else {
                if (input[4] < 21.0) {
                    var87 = 0.036372215;
                } else {
                    var87 = 0.0016194271;
                }
            }
        } else {
            if (input[0] < 53.0) {
                if (input[3] < 28.0) {
                    var87 = 0.02913892;
                } else {
                    var87 = -0.023496678;
                }
            } else {
                if (input[3] < 29.0) {
                    var87 = 0.043651696;
                } else {
                    var87 = -0.0004900944;
                }
            }
        }
    }
    var var88;
    if (input[5] < 1.0) {
        if (input[7] < 1.0) {
            if (input[3] < 26.0) {
                if (input[6] < 2.0) {
                    var88 = -0.016678272;
                } else {
                    var88 = 0.060685165;
                }
            } else {
                if (input[6] < 4.0) {
                    var88 = -0.03948876;
                } else {
                    var88 = -0.006655432;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[3] < 27.0) {
                    var88 = 0.009989097;
                } else {
                    var88 = -0.03044191;
                }
            } else {
                if (input[7] < 2.0) {
                    var88 = 0.019080378;
                } else {
                    var88 = -0.017085046;
                }
            }
        }
    } else {
        if (input[5] < 22.0) {
            if (input[3] < 25.0) {
                if (input[8] < 9.0) {
                    var88 = 0.033746842;
                } else {
                    var88 = -0.009414304;
                }
            } else {
                if (input[2] < 2.0) {
                    var88 = 0.010416719;
                } else {
                    var88 = -0.0071651214;
                }
            }
        } else {
            if (input[0] < 58.0) {
                if (input[6] < 6.0) {
                    var88 = -0.022154314;
                } else {
                    var88 = 0.040096764;
                }
            } else {
                if (input[3] < 29.0) {
                    var88 = 0.043914713;
                } else {
                    var88 = -0.0006686678;
                }
            }
        }
    }
    var var89;
    if (input[5] < 9.0) {
        if (input[4] < 27.0) {
            if (input[3] < 30.0) {
                if (input[2] < 2.0) {
                    var89 = 0.008972749;
                } else {
                    var89 = -0.009833811;
                }
            } else {
                if (input[5] < 1.0) {
                    var89 = -0.043942332;
                } else {
                    var89 = -0.02046821;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[7] < 11.0) {
                    var89 = -0.046449926;
                } else {
                    var89 = 0.007877856;
                }
            } else {
                if (input[4] < 28.0) {
                    var89 = -0.0065143667;
                } else {
                    var89 = -0.035434406;
                }
            }
        }
    } else {
        if (input[3] < 25.0) {
            if (input[1] < 3.0) {
                if (input[3] < 17.0) {
                    var89 = 0.023127748;
                } else {
                    var89 = -0.04734769;
                }
            } else {
                if (input[3] < 22.0) {
                    var89 = 0.049324658;
                } else {
                    var89 = 0.035425454;
                }
            }
        } else {
            if (input[4] < 23.0) {
                if (input[1] < 10.0) {
                    var89 = -0.013301909;
                } else {
                    var89 = 0.041766327;
                }
            } else {
                if (input[5] < 26.0) {
                    var89 = 0.0009138169;
                } else {
                    var89 = 0.04082922;
                }
            }
        }
    }
    var var90;
    if (input[5] < 9.0) {
        if (input[4] < 27.0) {
            if (input[2] < 2.0) {
                if (input[7] < 1.0) {
                    var90 = -0.013151623;
                } else {
                    var90 = 0.011063928;
                }
            } else {
                if (input[3] < 29.0) {
                    var90 = -0.0077081816;
                } else {
                    var90 = -0.033198684;
                }
            }
        } else {
            if (input[6] < 4.0) {
                if (input[5] < 1.0) {
                    var90 = -0.045855027;
                } else {
                    var90 = -0.03060062;
                }
            } else {
                if (input[0] < 76.0) {
                    var90 = -0.0031261311;
                } else {
                    var90 = -0.03949411;
                }
            }
        }
    } else {
        if (input[3] < 24.0) {
            if (input[0] < 92.0) {
                if (input[0] < 44.0) {
                    var90 = 0.0023057659;
                } else {
                    var90 = 0.047500458;
                }
            } else {
                if (input[2] < 2.0) {
                    var90 = -0.020178853;
                } else {
                    var90 = 0.028710887;
                }
            }
        } else {
            if (input[4] < 23.0) {
                if (input[4] < 19.0) {
                    var90 = 0.044262614;
                } else {
                    var90 = 0.029715797;
                }
            } else {
                if (input[5] < 25.0) {
                    var90 = 0.0013378402;
                } else {
                    var90 = 0.037651617;
                }
            }
        }
    }
    var var91;
    if (input[5] < 2.0) {
        if (input[7] < 1.0) {
            if (input[3] < 28.0) {
                if (input[6] < 2.0) {
                    var91 = -0.01496903;
                } else {
                    var91 = 0.009703531;
                }
            } else {
                if (input[4] < 23.0) {
                    var91 = -0.004396608;
                } else {
                    var91 = -0.040371817;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 29.0) {
                    var91 = 0.0022680268;
                } else {
                    var91 = -0.030283624;
                }
            } else {
                if (input[7] < 9.0) {
                    var91 = -0.043419715;
                } else {
                    var91 = -0.0015053971;
                }
            }
        }
    } else {
        if (input[3] < 24.0) {
            if (input[5] < 7.0) {
                if (input[6] < 7.0) {
                    var91 = 0.02740643;
                } else {
                    var91 = -0.030019796;
                }
            } else {
                if (input[0] < 92.0) {
                    var91 = 0.045856643;
                } else {
                    var91 = 0.011416758;
                }
            }
        } else {
            if (input[4] < 18.0) {
                if (input[5] < 7.0) {
                    var91 = 0.029456178;
                } else {
                    var91 = 0.046106417;
                }
            } else {
                if (input[0] < 74.0) {
                    var91 = 0.012648287;
                } else {
                    var91 = -0.005255305;
                }
            }
        }
    }
    var var92;
    if (input[5] < 1.0) {
        if (input[6] < 1.0) {
            if (input[3] < 28.0) {
                if (input[3] < 25.0) {
                    var92 = 0.00418427;
                } else {
                    var92 = -0.01670356;
                }
            } else {
                if (input[4] < 23.0) {
                    var92 = -0.000023734337;
                } else {
                    var92 = -0.038950823;
                }
            }
        } else {
            if (input[6] < 8.0) {
                if (input[3] < 29.0) {
                    var92 = 0.0004789637;
                } else {
                    var92 = -0.033576965;
                }
            } else {
                if (input[3] < 26.0) {
                    var92 = 0.025304124;
                } else {
                    var92 = 0.1634202;
                }
            }
        }
    } else {
        if (input[5] < 21.0) {
            if (input[0] < 90.0) {
                if (input[4] < 23.0) {
                    var92 = 0.024001654;
                } else {
                    var92 = 0.00238201;
                }
            } else {
                if (input[4] < 19.0) {
                    var92 = 0.02164614;
                } else {
                    var92 = -0.032215547;
                }
            }
        } else {
            if (input[0] < 53.0) {
                if (input[6] < 5.0) {
                    var92 = -0.05579396;
                } else {
                    var92 = 0.022449277;
                }
            } else {
                if (input[3] < 29.0) {
                    var92 = 0.041580122;
                } else {
                    var92 = -0.006632035;
                }
            }
        }
    }
    var var93;
    if (input[4] < 27.0) {
        if (input[2] < 2.0) {
            if (input[4] < 19.0) {
                if (input[1] < 12.0) {
                    var93 = 0.00029210825;
                } else {
                    var93 = 0.050097544;
                }
            } else {
                if (input[9] < 1.0) {
                    var93 = 0.0040053385;
                } else {
                    var93 = 0.024700955;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[4] < 15.0) {
                    var93 = 0.035383515;
                } else {
                    var93 = -0.02090912;
                }
            } else {
                if (input[7] < 2.0) {
                    var93 = 0.006842459;
                } else {
                    var93 = -0.00900341;
                }
            }
        }
    } else {
        if (input[6] < 4.0) {
            if (input[4] < 28.0) {
                if (input[6] < 1.0) {
                    var93 = -0.045016285;
                } else {
                    var93 = -0.02239372;
                }
            } else {
                if (input[0] < 69.0) {
                    var93 = -0.037353948;
                } else {
                    var93 = -0.048987407;
                }
            }
        } else {
            if (input[0] < 57.0) {
                if (input[1] < 20.0) {
                    var93 = -0.05127098;
                } else {
                    var93 = 0.0072367117;
                }
            } else {
                if (input[0] < 76.0) {
                    var93 = 0.0011636908;
                } else {
                    var93 = -0.036021963;
                }
            }
        }
    }
    var var94;
    if (input[4] < 27.0) {
        if (input[3] < 30.0) {
            if (input[3] < 23.0) {
                if (input[1] < 12.0) {
                    var94 = 0.00958281;
                } else {
                    var94 = 0.041665442;
                }
            } else {
                if (input[4] < 19.0) {
                    var94 = 0.031667795;
                } else {
                    var94 = -0.0014431104;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[0] < 79.0) {
                    var94 = -0.024352385;
                } else {
                    var94 = 0.0009849236;
                }
            } else {
                if (input[0] < 53.0) {
                    var94 = 0.0028027378;
                } else {
                    var94 = -0.040533293;
                }
            }
        }
    } else {
        if (input[6] < 4.0) {
            if (input[6] < 1.0) {
                var94 = -0.04653937;
            } else {
                if (input[4] < 28.0) {
                    var94 = -0.019685421;
                } else {
                    var94 = -0.039093994;
                }
            }
        } else {
            if (input[0] < 76.0) {
                if (input[7] < 6.0) {
                    var94 = 0.004893267;
                } else {
                    var94 = -0.041825134;
                }
            } else {
                if (input[1] < 19.0) {
                    var94 = -0.044897478;
                } else {
                    var94 = -0.0008759688;
                }
            }
        }
    }
    var var95;
    if (input[5] < 1.0) {
        if (input[7] < 1.0) {
            if (input[3] < 28.0) {
                if (input[6] < 2.0) {
                    var95 = -0.016649492;
                } else {
                    var95 = 0.022789264;
                }
            } else {
                if (input[6] < 4.0) {
                    var95 = -0.038125336;
                } else {
                    var95 = -0.007897967;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[6] < 8.0) {
                    var95 = -0.010814886;
                } else {
                    var95 = 0.148266;
                }
            } else {
                if (input[7] < 2.0) {
                    var95 = 0.058662105;
                } else {
                    var95 = -0.0025835962;
                }
            }
        }
    } else {
        if (input[5] < 22.0) {
            if (input[1] < 11.0) {
                if (input[3] < 19.0) {
                    var95 = 0.038335957;
                } else {
                    var95 = -0.033668194;
                }
            } else {
                if (input[3] < 28.0) {
                    var95 = 0.019680155;
                } else {
                    var95 = -0.00013088589;
                }
            }
        } else {
            if (input[8] < 9.0) {
                if (input[6] < 1.0) {
                    var95 = 0.02311927;
                } else {
                    var95 = 0.043121044;
                }
            } else {
                if (input[5] < 25.0) {
                    var95 = -0.02676985;
                } else {
                    var95 = 0.018491685;
                }
            }
        }
    }
    var var96;
    if (input[5] < 1.0) {
        if (input[6] < 1.0) {
            if (input[3] < 27.0) {
                if (input[7] < 1.0) {
                    var96 = -0.025560359;
                } else {
                    var96 = 0.009438603;
                }
            } else {
                if (input[2] < 2.0) {
                    var96 = -0.021419661;
                } else {
                    var96 = -0.038206812;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[3] < 27.0) {
                    var96 = 0.009574561;
                } else {
                    var96 = -0.03235319;
                }
            } else {
                if (input[7] < 2.0) {
                    var96 = 0.019677086;
                } else {
                    var96 = -0.014985107;
                }
            }
        }
    } else {
        if (input[5] < 24.0) {
            if (input[0] < 89.0) {
                if (input[3] < 23.0) {
                    var96 = 0.03689104;
                } else {
                    var96 = 0.0041081035;
                }
            } else {
                if (input[2] < 2.0) {
                    var96 = -0.008134299;
                } else {
                    var96 = -0.03422035;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[0] < 58.0) {
                    var96 = 0.020250661;
                } else {
                    var96 = 0.04388542;
                }
            } else {
                if (input[6] < 4.0) {
                    var96 = -0.04897155;
                } else {
                    var96 = 0.021968808;
                }
            }
        }
    }
    var var97;
    if (input[4] < 27.0) {
        if (input[5] < 22.0) {
            if (input[2] < 2.0) {
                if (input[4] < 21.0) {
                    var97 = 0.038371693;
                } else {
                    var97 = 0.004981242;
                }
            } else {
                if (input[3] < 29.0) {
                    var97 = -0.004741972;
                } else {
                    var97 = -0.029901642;
                }
            }
        } else {
            if (input[0] < 58.0) {
                if (input[6] < 5.0) {
                    var97 = -0.021463234;
                } else {
                    var97 = 0.034880426;
                }
            } else {
                if (input[3] < 29.0) {
                    var97 = 0.04396864;
                } else {
                    var97 = 0.010470877;
                }
            }
        }
    } else {
        if (input[5] < 3.0) {
            if (input[6] < 7.0) {
                if (input[8] < 9.0) {
                    var97 = -0.043320913;
                } else {
                    var97 = -0.018346218;
                }
            } else {
                var97 = 0.022708317;
            }
        } else {
            if (input[0] < 70.0) {
                if (input[0] < 59.0) {
                    var97 = -0.030305985;
                } else {
                    var97 = 0.01326663;
                }
            } else {
                if (input[1] < 19.0) {
                    var97 = -0.038215306;
                } else {
                    var97 = -0.011538585;
                }
            }
        }
    }
    var var98;
    if (input[3] < 23.0) {
        if (input[8] < 9.0) {
            if (input[3] < 19.0) {
                var98 = 0.04873206;
            } else {
                if (input[8] < 1.0) {
                    var98 = 0.017089566;
                } else {
                    var98 = 0.040334962;
                }
            }
        } else {
            if (input[3] < 18.0) {
                if (input[7] < 1.0) {
                    var98 = -0.0054675844;
                } else {
                    var98 = 0.044081796;
                }
            } else {
                if (input[9] < 1.0) {
                    var98 = -0.03453916;
                } else {
                    var98 = 0.021515464;
                }
            }
        }
    } else {
        if (input[4] < 19.0) {
            if (input[4] < 13.0) {
                if (input[4] < 10.0) {
                    var98 = 0.05760435;
                } else {
                    var98 = 0.042047225;
                }
            } else {
                if (input[2] < 2.0) {
                    var98 = 0.040011194;
                } else {
                    var98 = 0.009909561;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[7] < 1.0) {
                    var98 = -0.035603512;
                } else {
                    var98 = -0.008695361;
                }
            } else {
                if (input[5] < 25.0) {
                    var98 = -0.00055226125;
                } else {
                    var98 = 0.036246896;
                }
            }
        }
    }
    var var99;
    if (input[4] < 27.0) {
        if (input[3] < 30.0) {
            if (input[3] < 22.0) {
                if (input[1] < 12.0) {
                    var99 = 0.013418292;
                } else {
                    var99 = 0.04534636;
                }
            } else {
                if (input[4] < 17.0) {
                    var99 = 0.03627336;
                } else {
                    var99 = -0.00001793461;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[1] < 14.0) {
                    var99 = 0.008564025;
                } else {
                    var99 = -0.02349218;
                }
            } else {
                if (input[7] < 3.0) {
                    var99 = -0.041578107;
                } else {
                    var99 = -0.020174785;
                }
            }
        }
    } else {
        if (input[6] < 4.0) {
            if (input[9] < 1.0) {
                if (input[6] < 1.0) {
                    var99 = -0.044106614;
                } else {
                    var99 = -0.035054043;
                }
            } else {
                if (input[8] < 1.0) {
                    var99 = -0.03944051;
                } else {
                    var99 = 0.008914551;
                }
            }
        } else {
            if (input[7] < 6.0) {
                if (input[2] < 2.0) {
                    var99 = 0.00010790297;
                } else {
                    var99 = -0.024737705;
                }
            } else {
                if (input[9] < 1.0) {
                    var99 = -0.05284859;
                } else {
                    var99 = -0.0019960967;
                }
            }
        }
    }
    var var100;
    if (input[5] < 7.0) {
        if (input[4] < 27.0) {
            if (input[3] < 30.0) {
                if (input[9] < 1.0) {
                    var100 = -0.005409938;
                } else {
                    var100 = 0.016667753;
                }
            } else {
                if (input[5] < 1.0) {
                    var100 = -0.040712845;
                } else {
                    var100 = -0.018162234;
                }
            }
        } else {
            if (input[5] < 3.0) {
                if (input[6] < 6.0) {
                    var100 = -0.04208965;
                } else {
                    var100 = 0.0034554538;
                }
            } else {
                if (input[0] < 70.0) {
                    var100 = 0.002315027;
                } else {
                    var100 = -0.023863355;
                }
            }
        }
    } else {
        if (input[3] < 25.0) {
            if (input[1] < 3.0) {
                if (input[3] < 18.0) {
                    var100 = 0.021050058;
                } else {
                    var100 = -0.07300802;
                }
            } else {
                if (input[0] < 91.0) {
                    var100 = 0.04464705;
                } else {
                    var100 = 0.0068812408;
                }
            }
        } else {
            if (input[4] < 21.0) {
                if (input[1] < 11.0) {
                    var100 = -0.0052455156;
                } else {
                    var100 = 0.041573476;
                }
            } else {
                if (input[5] < 26.0) {
                    var100 = 0.0021389474;
                } else {
                    var100 = 0.036538478;
                }
            }
        }
    }
    var var101;
    if (input[4] < 27.0) {
        if (input[5] < 9.0) {
            if (input[9] < 1.0) {
                if (input[4] < 23.0) {
                    var101 = 0.012744769;
                } else {
                    var101 = -0.009945408;
                }
            } else {
                if (input[3] < 29.0) {
                    var101 = 0.020293072;
                } else {
                    var101 = -0.0062849107;
                }
            }
        } else {
            if (input[3] < 24.0) {
                if (input[1] < 2.0) {
                    var101 = -0.012594384;
                } else {
                    var101 = 0.04453155;
                }
            } else {
                if (input[4] < 23.0) {
                    var101 = 0.037928306;
                } else {
                    var101 = 0.0072464123;
                }
            }
        }
    } else {
        if (input[5] < 2.0) {
            if (input[6] < 6.0) {
                if (input[6] < 4.0) {
                    var101 = -0.044255998;
                } else {
                    var101 = -0.020972406;
                }
            } else {
                if (input[1] < 18.0) {
                    var101 = -0.0042018485;
                } else {
                    var101 = 0.032334384;
                }
            }
        } else {
            if (input[0] < 74.0) {
                if (input[5] < 14.0) {
                    var101 = 0.0008298477;
                } else {
                    var101 = -0.064375415;
                }
            } else {
                if (input[4] < 28.0) {
                    var101 = -0.02022859;
                } else {
                    var101 = -0.044037532;
                }
            }
        }
    }
    var var102;
    if (input[5] < 5.0) {
        if (input[7] < 1.0) {
            if (input[3] < 28.0) {
                if (input[1] < 16.0) {
                    var102 = -0.016779983;
                } else {
                    var102 = 0.013153774;
                }
            } else {
                if (input[5] < 1.0) {
                    var102 = -0.036015447;
                } else {
                    var102 = -0.01623991;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[9] < 1.0) {
                    var102 = 0.0031465075;
                } else {
                    var102 = 0.027196204;
                }
            } else {
                if (input[3] < 29.0) {
                    var102 = -0.0053835614;
                } else {
                    var102 = -0.028664721;
                }
            }
        }
    } else {
        if (input[3] < 25.0) {
            if (input[1] < 3.0) {
                if (input[3] < 20.0) {
                    var102 = 0.024200624;
                } else {
                    var102 = -0.084611624;
                }
            } else {
                if (input[5] < 11.0) {
                    var102 = 0.026968127;
                } else {
                    var102 = 0.044887803;
                }
            }
        } else {
            if (input[0] < 90.0) {
                if (input[7] < 3.0) {
                    var102 = 0.014563295;
                } else {
                    var102 = -0.0015571833;
                }
            } else {
                if (input[5] < 20.0) {
                    var102 = -0.030862195;
                } else {
                    var102 = 0.03552861;
                }
            }
        }
    }
    var var103;
    if (input[4] < 27.0) {
        if (input[3] < 30.0) {
            if (input[5] < 16.0) {
                if (input[2] < 2.0) {
                    var103 = 0.008769011;
                } else {
                    var103 = -0.0059074103;
                }
            } else {
                if (input[0] < 48.0) {
                    var103 = -0.043461647;
                } else {
                    var103 = 0.030118857;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 3.0) {
                    var103 = -0.043802924;
                } else {
                    var103 = -0.014025892;
                }
            } else {
                if (input[2] < 2.0) {
                    var103 = -0.006031276;
                } else {
                    var103 = -0.02458424;
                }
            }
        }
    } else {
        if (input[5] < 3.0) {
            if (input[6] < 6.0) {
                if (input[8] < 9.0) {
                    var103 = -0.042153686;
                } else {
                    var103 = -0.017980931;
                }
            } else {
                if (input[5] < 2.0) {
                    var103 = 0.0212709;
                } else {
                    var103 = -0.0126548605;
                }
            }
        } else {
            if (input[0] < 74.0) {
                if (input[5] < 14.0) {
                    var103 = 0.007883807;
                } else {
                    var103 = -0.0563081;
                }
            } else {
                if (input[5] < 4.0) {
                    var103 = 0.0031167686;
                } else {
                    var103 = -0.03674403;
                }
            }
        }
    }
    var var104;
    if (input[4] < 17.0) {
        if (input[1] < 12.0) {
            if (input[4] < 11.0) {
                if (input[0] < 83.0) {
                    var104 = 0.044636592;
                } else {
                    var104 = -0.012401093;
                }
            } else {
                if (input[0] < 78.0) {
                    var104 = -0.012914898;
                } else {
                    var104 = -0.056599643;
                }
            }
        } else {
            if (input[4] < 15.0) {
                if (input[0] < 77.0) {
                    var104 = 0.05835193;
                } else {
                    var104 = 0.041206762;
                }
            } else {
                if (input[6] < 2.0) {
                    var104 = 0.021739198;
                } else {
                    var104 = 0.050317626;
                }
            }
        }
    } else {
        if (input[3] < 25.0) {
            if (input[1] < 12.0) {
                if (input[3] < 19.0) {
                    var104 = 0.041269217;
                } else {
                    var104 = -0.03238366;
                }
            } else {
                if (input[3] < 21.0) {
                    var104 = 0.046170603;
                } else {
                    var104 = 0.023182431;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[3] < 28.0) {
                    var104 = -0.0017510522;
                } else {
                    var104 = -0.024623545;
                }
            } else {
                if (input[7] < 2.0) {
                    var104 = 0.0063138157;
                } else {
                    var104 = -0.008807275;
                }
            }
        }
    }
    var var105;
    if (input[4] < 20.0) {
        if (input[4] < 12.0) {
            if (input[0] < 81.0) {
                if (input[5] < 30.0) {
                    var105 = 0.056461077;
                } else {
                    var105 = 0.00434303;
                }
            } else {
                if (input[4] < 9.0) {
                    var105 = 0.046150323;
                } else {
                    var105 = 0.014233025;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[0] < 82.0) {
                    var105 = 0.04118946;
                } else {
                    var105 = 0.0075044455;
                }
            } else {
                if (input[0] < 74.0) {
                    var105 = 0.02448505;
                } else {
                    var105 = -0.00010983929;
                }
            }
        }
    } else {
        if (input[3] < 28.0) {
            if (input[3] < 19.0) {
                if (input[3] < 18.0) {
                    var105 = 0.049316764;
                } else {
                    var105 = 0.025611494;
                }
            } else {
                if (input[0] < 72.0) {
                    var105 = 0.024908824;
                } else {
                    var105 = 0.0011566431;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var105 = -0.038144592;
                } else {
                    var105 = -0.012980543;
                }
            } else {
                if (input[7] < 2.0) {
                    var105 = 0.0061060092;
                } else {
                    var105 = -0.014471145;
                }
            }
        }
    }
    var var106;
    if (input[5] < 9.0) {
        if (input[2] < 2.0) {
            if (input[7] < 1.0) {
                if (input[3] < 28.0) {
                    var106 = 0.0058608362;
                } else {
                    var106 = -0.017659511;
                }
            } else {
                if (input[0] < 69.0) {
                    var106 = 0.02249687;
                } else {
                    var106 = 0.004252417;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var106 = -0.031069735;
                } else {
                    var106 = -0.004818835;
                }
            } else {
                if (input[7] < 2.0) {
                    var106 = 0.0014356844;
                } else {
                    var106 = -0.013387379;
                }
            }
        }
    } else {
        if (input[3] < 24.0) {
            if (input[1] < 3.0) {
                var106 = -0.01519072;
            } else {
                var106 = 0.046075422;
            }
        } else {
            if (input[0] < 52.0) {
                if (input[6] < 3.0) {
                    var106 = -0.12504295;
                } else {
                    var106 = -0.008558071;
                }
            } else {
                if (input[5] < 25.0) {
                    var106 = 0.009595141;
                } else {
                    var106 = 0.037192073;
                }
            }
        }
    }
    var var107;
    if (input[3] < 25.0) {
        if (input[8] < 9.0) {
            if (input[3] < 19.0) {
                var107 = 0.046993915;
            } else {
                if (input[0] < 91.0) {
                    var107 = 0.02200821;
                } else {
                    var107 = -0.017834833;
                }
            }
        } else {
            if (input[3] < 18.0) {
                if (input[0] < 89.0) {
                    var107 = 0.03979407;
                } else {
                    var107 = 0.0056320047;
                }
            } else {
                if (input[0] < 70.0) {
                    var107 = 0.0216078;
                } else {
                    var107 = -0.03734206;
                }
            }
        }
    } else {
        if (input[4] < 23.0) {
            if (input[4] < 12.0) {
                if (input[0] < 81.0) {
                    var107 = 0.055439986;
                } else {
                    var107 = 0.03036393;
                }
            } else {
                if (input[2] < 2.0) {
                    var107 = 0.026006375;
                } else {
                    var107 = 0.0018644162;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[5] < 1.0) {
                    var107 = -0.020011818;
                } else {
                    var107 = -0.003583505;
                }
            } else {
                if (input[7] < 2.0) {
                    var107 = 0.020661099;
                } else {
                    var107 = -0.0005786208;
                }
            }
        }
    }
    var var108;
    if (input[4] < 27.0) {
        if (input[3] < 30.0) {
            if (input[9] < 1.0) {
                if (input[4] < 20.0) {
                    var108 = 0.022840906;
                } else {
                    var108 = -0.0029765067;
                }
            } else {
                if (input[7] < 4.0) {
                    var108 = 0.024283709;
                } else {
                    var108 = 0.0031045356;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[0] < 53.0) {
                    var108 = -0.0094115585;
                } else {
                    var108 = -0.04118396;
                }
            } else {
                if (input[2] < 2.0) {
                    var108 = 0.0000023398468;
                } else {
                    var108 = -0.02437189;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[7] < 9.0) {
                var108 = -0.042684164;
            } else {
                if (input[1] < 17.0) {
                    var108 = -0.0073887357;
                } else {
                    var108 = 0.0155969355;
                }
            }
        } else {
            if (input[0] < 76.0) {
                if (input[4] < 28.0) {
                    var108 = 0.009284593;
                } else {
                    var108 = -0.018967072;
                }
            } else {
                if (input[5] < 13.0) {
                    var108 = -0.039112087;
                } else {
                    var108 = -0.0006693416;
                }
            }
        }
    }
    var var109;
    if (input[2] < 2.0) {
        if (input[4] < 23.0) {
            if (input[1] < 16.0) {
                if (input[4] < 16.0) {
                    var109 = 0.03643471;
                } else {
                    var109 = -0.0063677556;
                }
            } else {
                if (input[0] < 86.0) {
                    var109 = 0.046309877;
                } else {
                    var109 = 0.0014292524;
                }
            }
        } else {
            if (input[4] < 26.0) {
                if (input[4] < 25.0) {
                    var109 = -0.010676896;
                } else {
                    var109 = -0.03934521;
                }
            } else {
                if (input[4] < 28.0) {
                    var109 = 0.009257218;
                } else {
                    var109 = -0.032907974;
                }
            }
        }
    } else {
        if (input[5] < 18.0) {
            if (input[9] < 1.0) {
                if (input[4] < 13.0) {
                    var109 = 0.040507104;
                } else {
                    var109 = -0.014265734;
                }
            } else {
                if (input[3] < 29.0) {
                    var109 = 0.0097091;
                } else {
                    var109 = -0.01618973;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 25.0) {
                    var109 = 0.01931368;
                } else {
                    var109 = 0.04107736;
                }
            } else {
                if (input[6] < 4.0) {
                    var109 = -0.053440083;
                } else {
                    var109 = 0.011617029;
                }
            }
        }
    }
    var var110;
    if (input[4] < 27.0) {
        if (input[4] < 17.0) {
            if (input[1] < 12.0) {
                if (input[4] < 11.0) {
                    var110 = 0.032287683;
                } else {
                    var110 = -0.043276805;
                }
            } else {
                if (input[1] < 13.0) {
                    var110 = 0.0303642;
                } else {
                    var110 = 0.048822336;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[9] < 1.0) {
                    var110 = 0.0025779037;
                } else {
                    var110 = 0.019770838;
                }
            } else {
                if (input[6] < 1.0) {
                    var110 = -0.016391749;
                } else {
                    var110 = -0.0018414494;
                }
            }
        }
    } else {
        if (input[6] < 2.0) {
            if (input[0] < 67.0) {
                if (input[0] < 64.0) {
                    var110 = -0.03729444;
                } else {
                    var110 = 0.003526369;
                }
            } else {
                var110 = -0.042391397;
            }
        } else {
            if (input[4] < 28.0) {
                if (input[1] < 16.0) {
                    var110 = -0.029431928;
                } else {
                    var110 = 0.0119524915;
                }
            } else {
                if (input[7] < 5.0) {
                    var110 = -0.03454403;
                } else {
                    var110 = -0.008411444;
                }
            }
        }
    }
    var var111;
    if (input[4] < 27.0) {
        if (input[3] < 30.0) {
            if (input[1] < 7.0) {
                if (input[3] < 17.0) {
                    var111 = 0.029802097;
                } else {
                    var111 = -0.04467606;
                }
            } else {
                if (input[3] < 23.0) {
                    var111 = 0.033132084;
                } else {
                    var111 = 0.0019129964;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[0] < 79.0) {
                    var111 = -0.017432816;
                } else {
                    var111 = 0.004945;
                }
            } else {
                if (input[0] < 53.0) {
                    var111 = 0.012522741;
                } else {
                    var111 = -0.033890184;
                }
            }
        }
    } else {
        if (input[6] < 1.0) {
            if (input[0] < 69.0) {
                if (input[4] < 29.0) {
                    var111 = -0.02057876;
                } else {
                    var111 = -0.04270431;
                }
            } else {
                var111 = -0.047469996;
            }
        } else {
            if (input[4] < 28.0) {
                if (input[0] < 79.0) {
                    var111 = 0.002790803;
                } else {
                    var111 = -0.03232423;
                }
            } else {
                if (input[2] < 2.0) {
                    var111 = -0.019164259;
                } else {
                    var111 = -0.036355082;
                }
            }
        }
    }
    var var112;
    if (input[4] < 27.0) {
        if (input[3] < 30.0) {
            if (input[5] < 24.0) {
                if (input[9] < 1.0) {
                    var112 = -0.001430875;
                } else {
                    var112 = 0.013839836;
                }
            } else {
                if (input[0] < 58.0) {
                    var112 = 0.004032483;
                } else {
                    var112 = 0.041442875;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 2.0) {
                    var112 = -0.043482646;
                } else {
                    var112 = -0.019936562;
                }
            } else {
                if (input[2] < 2.0) {
                    var112 = -0.0012765381;
                } else {
                    var112 = -0.02027613;
                }
            }
        }
    } else {
        if (input[5] < 2.0) {
            if (input[7] < 4.0) {
                if (input[6] < 6.0) {
                    var112 = -0.042415578;
                } else {
                    var112 = -0.00867791;
                }
            } else {
                if (input[6] < 4.0) {
                    var112 = -0.028369373;
                } else {
                    var112 = 0.017857682;
                }
            }
        } else {
            if (input[0] < 74.0) {
                if (input[5] < 14.0) {
                    var112 = 0.0043577976;
                } else {
                    var112 = -0.047526922;
                }
            } else {
                if (input[5] < 4.0) {
                    var112 = -0.016305339;
                } else {
                    var112 = -0.040394194;
                }
            }
        }
    }
    var var113;
    if (input[4] < 23.0) {
        if (input[4] < 13.0) {
            if (input[4] < 10.0) {
                var113 = 0.054717552;
            } else {
                if (input[7] < 1.0) {
                    var113 = 0.0077077793;
                } else {
                    var113 = 0.041922193;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[0] < 82.0) {
                    var113 = 0.031396933;
                } else {
                    var113 = 0.00059128983;
                }
            } else {
                if (input[5] < 7.0) {
                    var113 = -0.0032734924;
                } else {
                    var113 = 0.023924164;
                }
            }
        }
    } else {
        if (input[4] < 26.0) {
            if (input[4] < 25.0) {
                if (input[5] < 1.0) {
                    var113 = -0.029157747;
                } else {
                    var113 = -0.0013691512;
                }
            } else {
                if (input[7] < 3.0) {
                    var113 = -0.04710903;
                } else {
                    var113 = -0.028664762;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var113 = -0.02503953;
                } else {
                    var113 = -0.00015904554;
                }
            } else {
                if (input[7] < 2.0) {
                    var113 = 0.011340097;
                } else {
                    var113 = -0.0046512573;
                }
            }
        }
    }
    var var114;
    if (input[4] < 27.0) {
        if (input[5] < 24.0) {
            if (input[2] < 2.0) {
                if (input[4] < 23.0) {
                    var114 = 0.024750063;
                } else {
                    var114 = 0.0037663565;
                }
            } else {
                if (input[4] < 14.0) {
                    var114 = 0.03486001;
                } else {
                    var114 = -0.0065894956;
                }
            }
        } else {
            if (input[0] < 58.0) {
                if (input[6] < 6.0) {
                    var114 = -0.027475996;
                } else {
                    var114 = 0.03287671;
                }
            } else {
                if (input[7] < 2.0) {
                    var114 = 0.043466445;
                } else {
                    var114 = 0.02265767;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[7] < 9.0) {
                if (input[6] < 4.0) {
                    var114 = -0.042013638;
                } else {
                    var114 = -0.012424265;
                }
            } else {
                if (input[0] < 69.0) {
                    var114 = -0.0043021664;
                } else {
                    var114 = 0.016308762;
                }
            }
        } else {
            if (input[0] < 76.0) {
                if (input[2] < 2.0) {
                    var114 = 0.00533973;
                } else {
                    var114 = -0.01876436;
                }
            } else {
                if (input[1] < 19.0) {
                    var114 = -0.038613856;
                } else {
                    var114 = -0.014367948;
                }
            }
        }
    }
    var var115;
    if (input[3] < 22.0) {
        if (input[1] < 12.0) {
            if (input[3] < 19.0) {
                if (input[1] < 4.0) {
                    var115 = -0.002451773;
                } else {
                    var115 = 0.049012918;
                }
            } else {
                if (input[5] < 8.0) {
                    var115 = -0.028530886;
                } else {
                    var115 = 0.026593897;
                }
            }
        } else {
            if (input[8] < 9.0) {
                if (input[1] < 19.0) {
                    var115 = 0.04569423;
                } else {
                    var115 = 0.019043667;
                }
            } else {
                if (input[1] < 14.0) {
                    var115 = -0.023500936;
                } else {
                    var115 = 0.03209136;
                }
            }
        }
    } else {
        if (input[4] < 22.0) {
            if (input[1] < 12.0) {
                if (input[4] < 13.0) {
                    var115 = 0.013212368;
                } else {
                    var115 = -0.05552875;
                }
            } else {
                if (input[1] < 16.0) {
                    var115 = 0.0084446035;
                } else {
                    var115 = 0.036799237;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[5] < 1.0) {
                    var115 = -0.016780978;
                } else {
                    var115 = -0.0014717577;
                }
            } else {
                if (input[3] < 30.0) {
                    var115 = 0.010810121;
                } else {
                    var115 = -0.014532578;
                }
            }
        }
    }
    var var116;
    if (input[7] < 1.0) {
        if (input[5] < 3.0) {
            if (input[4] < 20.0) {
                if (input[1] < 16.0) {
                    var116 = -0.017544206;
                } else {
                    var116 = 0.02574077;
                }
            } else {
                if (input[5] < 1.0) {
                    var116 = -0.028328408;
                } else {
                    var116 = -0.013932061;
                }
            }
        } else {
            if (input[0] < 87.0) {
                if (input[5] < 9.0) {
                    var116 = 0.0013781314;
                } else {
                    var116 = 0.018569209;
                }
            } else {
                if (input[4] < 21.0) {
                    var116 = 0.027367506;
                } else {
                    var116 = -0.026237411;
                }
            }
        }
    } else {
        if (input[7] < 2.0) {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var116 = -0.020752734;
                } else {
                    var116 = 0.0025729889;
                }
            } else {
                if (input[9] < 1.0) {
                    var116 = 0.012017574;
                } else {
                    var116 = 0.03468092;
                }
            }
        } else {
            if (input[1] < 7.0) {
                if (input[8] < 1.0) {
                    var116 = -0.06463134;
                } else {
                    var116 = -0.018361267;
                }
            } else {
                if (input[4] < 18.0) {
                    var116 = 0.034663573;
                } else {
                    var116 = -0.0036528942;
                }
            }
        }
    }
    var var117;
    if (input[6] < 1.0) {
        if (input[4] < 27.0) {
            if (input[2] < 2.0) {
                if (input[7] < 2.0) {
                    var117 = -0.005720088;
                } else {
                    var117 = 0.011063495;
                }
            } else {
                if (input[4] < 15.0) {
                    var117 = 0.028729785;
                } else {
                    var117 = -0.01505583;
                }
            }
        } else {
            if (input[0] < 69.0) {
                if (input[7] < 3.0) {
                    var117 = -0.032109864;
                } else {
                    var117 = 0.005692953;
                }
            } else {
                var117 = -0.048161183;
            }
        }
    } else {
        if (input[7] < 2.0) {
            if (input[7] < 1.0) {
                if (input[4] < 18.0) {
                    var117 = 0.024413921;
                } else {
                    var117 = -0.009032857;
                }
            } else {
                if (input[4] < 27.0) {
                    var117 = 0.017189084;
                } else {
                    var117 = -0.017078351;
                }
            }
        } else {
            if (input[1] < 9.0) {
                if (input[9] < 1.0) {
                    var117 = -0.050509214;
                } else {
                    var117 = -0.011947884;
                }
            } else {
                if (input[4] < 23.0) {
                    var117 = 0.018883977;
                } else {
                    var117 = -0.004214145;
                }
            }
        }
    }
    var var118;
    if (input[3] < 24.0) {
        if (input[8] < 9.0) {
            if (input[3] < 18.0) {
                var118 = 0.04833657;
            } else {
                if (input[0] < 86.0) {
                    var118 = 0.02900049;
                } else {
                    var118 = 0.00047193185;
                }
            }
        } else {
            if (input[3] < 18.0) {
                if (input[0] < 86.0) {
                    var118 = 0.039614033;
                } else {
                    var118 = -0.003810885;
                }
            } else {
                if (input[0] < 71.0) {
                    var118 = 0.028181234;
                } else {
                    var118 = -0.03970651;
                }
            }
        }
    } else {
        if (input[4] < 24.0) {
            if (input[4] < 13.0) {
                if (input[0] < 77.0) {
                    var118 = 0.05110404;
                } else {
                    var118 = 0.027690662;
                }
            } else {
                if (input[2] < 2.0) {
                    var118 = 0.0205475;
                } else {
                    var118 = -0.0013221673;
                }
            }
        } else {
            if (input[4] < 26.0) {
                if (input[4] < 25.0) {
                    var118 = -0.020506902;
                } else {
                    var118 = -0.040865954;
                }
            } else {
                if (input[6] < 1.0) {
                    var118 = -0.013558477;
                } else {
                    var118 = 0.0026902584;
                }
            }
        }
    }
    var var119;
    if (input[3] < 26.0) {
        if (input[1] < 12.0) {
            if (input[3] < 19.0) {
                if (input[7] < 1.0) {
                    var119 = 0.00601162;
                } else {
                    var119 = 0.04740907;
                }
            } else {
                if (input[9] < 1.0) {
                    var119 = -0.039458834;
                } else {
                    var119 = 0.0070752874;
                }
            }
        } else {
            if (input[3] < 21.0) {
                if (input[0] < 91.0) {
                    var119 = 0.04633154;
                } else {
                    var119 = 0.0008773814;
                }
            } else {
                if (input[0] < 72.0) {
                    var119 = 0.03684792;
                } else {
                    var119 = 0.012430179;
                }
            }
        }
    } else {
        if (input[4] < 23.0) {
            if (input[1] < 16.0) {
                if (input[1] < 12.0) {
                    var119 = -0.043433316;
                } else {
                    var119 = 0.0018927198;
                }
            } else {
                if (input[0] < 87.0) {
                    var119 = 0.035913672;
                } else {
                    var119 = -0.00724139;
                }
            }
        } else {
            if (input[5] < 2.0) {
                if (input[7] < 1.0) {
                    var119 = -0.030222027;
                } else {
                    var119 = -0.0077173323;
                }
            } else {
                if (input[0] < 72.0) {
                    var119 = 0.010180335;
                } else {
                    var119 = -0.0045982646;
                }
            }
        }
    }
    var var120;
    if (input[3] < 23.0) {
        if (input[1] < 11.0) {
            if (input[3] < 19.0) {
                if (input[1] < 4.0) {
                    var120 = -0.0011666922;
                } else {
                    var120 = 0.046901993;
                }
            } else {
                if (input[5] < 8.0) {
                    var120 = -0.03138094;
                } else {
                    var120 = 0.028729422;
                }
            }
        } else {
            if (input[8] < 9.0) {
                if (input[0] < 87.0) {
                    var120 = 0.042231932;
                } else {
                    var120 = 0.018872006;
                }
            } else {
                if (input[0] < 86.0) {
                    var120 = 0.01734244;
                } else {
                    var120 = -0.030062152;
                }
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[5] < 4.0) {
                if (input[3] < 28.0) {
                    var120 = -0.00630444;
                } else {
                    var120 = -0.025412126;
                }
            } else {
                if (input[0] < 90.0) {
                    var120 = 0.008456423;
                } else {
                    var120 = -0.03076241;
                }
            }
        } else {
            if (input[1] < 12.0) {
                if (input[7] < 2.0) {
                    var120 = -0.0011823685;
                } else {
                    var120 = -0.031953968;
                }
            } else {
                if (input[3] < 30.0) {
                    var120 = 0.004094153;
                } else {
                    var120 = -0.020635864;
                }
            }
        }
    }
    var var121;
    if (input[3] < 23.0) {
        if (input[1] < 8.0) {
            if (input[3] < 17.0) {
                var121 = 0.036892403;
            } else {
                if (input[5] < 8.0) {
                    var121 = -0.03961471;
                } else {
                    var121 = 0.021901894;
                }
            }
        } else {
            if (input[8] < 9.0) {
                if (input[3] < 18.0) {
                    var121 = 0.049273476;
                } else {
                    var121 = 0.030211443;
                }
            } else {
                if (input[0] < 73.0) {
                    var121 = 0.03983478;
                } else {
                    var121 = -0.015259323;
                }
            }
        }
    } else {
        if (input[2] < 2.0) {
            if (input[1] < 19.0) {
                if (input[1] < 9.0) {
                    var121 = -0.034131788;
                } else {
                    var121 = 0.0025166783;
                }
            } else {
                if (input[3] < 30.0) {
                    var121 = 0.02012204;
                } else {
                    var121 = -0.017303227;
                }
            }
        } else {
            if (input[5] < 24.0) {
                if (input[5] < 1.0) {
                    var121 = -0.0149553185;
                } else {
                    var121 = -0.0036184103;
                }
            } else {
                if (input[7] < 3.0) {
                    var121 = 0.040160365;
                } else {
                    var121 = -0.00561024;
                }
            }
        }
    }
    var var122;
    if (input[4] < 27.0) {
        if (input[3] < 30.0) {
            if (input[0] < 67.0) {
                if (input[0] < 52.0) {
                    var122 = -0.017965864;
                } else {
                    var122 = 0.019529248;
                }
            } else {
                if (input[5] < 20.0) {
                    var122 = -0.00090972317;
                } else {
                    var122 = 0.032092344;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 3.0) {
                    var122 = -0.040791657;
                } else {
                    var122 = -0.010836184;
                }
            } else {
                if (input[0] < 79.0) {
                    var122 = -0.015443991;
                } else {
                    var122 = 0.0034229227;
                }
            }
        }
    } else {
        if (input[5] < 3.0) {
            if (input[6] < 7.0) {
                if (input[9] < 1.0) {
                    var122 = -0.03881888;
                } else {
                    var122 = -0.012094448;
                }
            } else {
                var122 = 0.026647879;
            }
        } else {
            if (input[0] < 77.0) {
                if (input[2] < 2.0) {
                    var122 = 0.014400894;
                } else {
                    var122 = -0.020633781;
                }
            } else {
                if (input[7] < 9.0) {
                    var122 = -0.033516236;
                } else {
                    var122 = 0.0048102182;
                }
            }
        }
    }
    var var123;
    if (input[3] < 24.0) {
        if (input[1] < 8.0) {
            if (input[3] < 18.0) {
                if (input[6] < 1.0) {
                    var123 = -0.0043522455;
                } else {
                    var123 = 0.03340904;
                }
            } else {
                if (input[5] < 8.0) {
                    var123 = -0.045372862;
                } else {
                    var123 = 0.004559623;
                }
            }
        } else {
            if (input[8] < 9.0) {
                if (input[3] < 19.0) {
                    var123 = 0.047425833;
                } else {
                    var123 = 0.025303716;
                }
            } else {
                if (input[7] < 1.0) {
                    var123 = -0.051475175;
                } else {
                    var123 = 0.0024862066;
                }
            }
        }
    } else {
        if (input[2] < 2.0) {
            if (input[1] < 19.0) {
                if (input[1] < 9.0) {
                    var123 = -0.03084587;
                } else {
                    var123 = 0.0016579146;
                }
            } else {
                if (input[3] < 30.0) {
                    var123 = 0.016400171;
                } else {
                    var123 = -0.015546373;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 21.0) {
                    var123 = -0.0057501495;
                } else {
                    var123 = 0.0311589;
                }
            } else {
                if (input[5] < 1.0) {
                    var123 = -0.039634597;
                } else {
                    var123 = -0.012300307;
                }
            }
        }
    }
    var var124;
    if (input[4] < 28.0) {
        if (input[3] < 30.0) {
            if (input[0] < 72.0) {
                if (input[0] < 52.0) {
                    var124 = -0.022053948;
                } else {
                    var124 = 0.012944335;
                }
            } else {
                if (input[8] < 1.0) {
                    var124 = -0.011140243;
                } else {
                    var124 = 0.005148095;
                }
            }
        } else {
            if (input[6] < 3.0) {
                if (input[7] < 3.0) {
                    var124 = -0.029039785;
                } else {
                    var124 = -0.011424978;
                }
            } else {
                if (input[0] < 79.0) {
                    var124 = -0.0129294945;
                } else {
                    var124 = 0.014128844;
                }
            }
        }
    } else {
        if (input[0] < 67.0) {
            if (input[0] < 64.0) {
                if (input[6] < 9.0) {
                    var124 = -0.035111427;
                } else {
                    var124 = 0.01748638;
                }
            } else {
                if (input[4] < 30.0) {
                    var124 = 0.023953544;
                } else {
                    var124 = -0.020451048;
                }
            }
        } else {
            if (input[7] < 11.0) {
                if (input[6] < 4.0) {
                    var124 = -0.040728636;
                } else {
                    var124 = -0.023887973;
                }
            } else {
                var124 = 0.0056350757;
            }
        }
    }
    var var125;
    if (input[4] < 27.0) {
        if (input[4] < 16.0) {
            if (input[1] < 12.0) {
                if (input[4] < 13.0) {
                    var125 = 0.019190699;
                } else {
                    var125 = -0.038073774;
                }
            } else {
                if (input[0] < 81.0) {
                    var125 = 0.046366338;
                } else {
                    var125 = 0.027697375;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[6] < 4.0) {
                    var125 = -0.012852593;
                } else {
                    var125 = 0.003885091;
                }
            } else {
                if (input[7] < 2.0) {
                    var125 = 0.008295062;
                } else {
                    var125 = -0.0022456094;
                }
            }
        }
    } else {
        if (input[6] < 1.0) {
            if (input[0] < 69.0) {
                if (input[4] < 29.0) {
                    var125 = -0.0073803985;
                } else {
                    var125 = -0.0404047;
                }
            } else {
                var125 = -0.04560988;
            }
        } else {
            if (input[0] < 76.0) {
                if (input[2] < 2.0) {
                    var125 = -0.0010949653;
                } else {
                    var125 = -0.023007711;
                }
            } else {
                if (input[9] < 1.0) {
                    var125 = -0.037550878;
                } else {
                    var125 = 0.017435614;
                }
            }
        }
    }
    var var126;
    if (input[2] < 2.0) {
        if (input[9] < 1.0) {
            if (input[3] < 28.0) {
                if (input[1] < 9.0) {
                    var126 = -0.037385024;
                } else {
                    var126 = 0.017910276;
                }
            } else {
                if (input[1] < 19.0) {
                    var126 = -0.003368359;
                } else {
                    var126 = 0.010550536;
                }
            }
        } else {
            if (input[3] < 30.0) {
                if (input[8] < 1.0) {
                    var126 = 0.012270057;
                } else {
                    var126 = 0.028191192;
                }
            } else {
                if (input[5] < 1.0) {
                    var126 = -0.030469734;
                } else {
                    var126 = -0.0024899237;
                }
            }
        }
    } else {
        if (input[3] < 22.0) {
            if (input[1] < 12.0) {
                if (input[3] < 19.0) {
                    var126 = 0.038266115;
                } else {
                    var126 = -0.014125833;
                }
            } else {
                if (input[3] < 21.0) {
                    var126 = 0.049799945;
                } else {
                    var126 = 0.025394106;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var126 = -0.02815477;
                } else {
                    var126 = -0.0027437708;
                }
            } else {
                if (input[7] < 2.0) {
                    var126 = 0.003698527;
                } else {
                    var126 = -0.009685534;
                }
            }
        }
    }
    var var127;
    if (input[4] < 16.0) {
        if (input[1] < 12.0) {
            if (input[4] < 9.0) {
                var127 = 0.04030278;
            } else {
                if (input[5] < 4.0) {
                    var127 = -0.04044946;
                } else {
                    var127 = 0.02297483;
                }
            }
        } else {
            if (input[4] < 15.0) {
                if (input[5] < 3.0) {
                    var127 = 0.05302546;
                } else {
                    var127 = 0.035516955;
                }
            } else {
                if (input[6] < 2.0) {
                    var127 = 0.008396762;
                } else {
                    var127 = 0.045940574;
                }
            }
        }
    } else {
        if (input[3] < 27.0) {
            if (input[1] < 12.0) {
                if (input[3] < 19.0) {
                    var127 = 0.036327455;
                } else {
                    var127 = -0.027599288;
                }
            } else {
                if (input[3] < 22.0) {
                    var127 = 0.036602095;
                } else {
                    var127 = 0.013147624;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var127 = -0.029469738;
                } else {
                    var127 = -0.0073088477;
                }
            } else {
                if (input[7] < 2.0) {
                    var127 = 0.006095728;
                } else {
                    var127 = -0.007475233;
                }
            }
        }
    }
    var var128;
    if (input[3] < 22.0) {
        if (input[1] < 4.0) {
            if (input[5] < 2.0) {
                if (input[3] < 17.0) {
                    var128 = -0.009339213;
                } else {
                    var128 = -0.07074527;
                }
            } else {
                if (input[9] < 1.0) {
                    var128 = -0.0154931145;
                } else {
                    var128 = 0.02713353;
                }
            }
        } else {
            if (input[8] < 9.0) {
                if (input[3] < 19.0) {
                    var128 = 0.047260273;
                } else {
                    var128 = 0.026364727;
                }
            } else {
                if (input[0] < 78.0) {
                    var128 = 0.026783193;
                } else {
                    var128 = -0.028252041;
                }
            }
        }
    } else {
        if (input[2] < 2.0) {
            if (input[9] < 1.0) {
                if (input[3] < 28.0) {
                    var128 = 0.0128213735;
                } else {
                    var128 = -0.0014480961;
                }
            } else {
                if (input[9] < 9.0) {
                    var128 = 0.013779971;
                } else {
                    var128 = 0.048714187;
                }
            }
        } else {
            if (input[5] < 2.0) {
                if (input[3] < 29.0) {
                    var128 = -0.009257827;
                } else {
                    var128 = -0.031961408;
                }
            } else {
                if (input[0] < 74.0) {
                    var128 = 0.01167045;
                } else {
                    var128 = -0.009016778;
                }
            }
        }
    }
    var var129;
    if (input[4] < 17.0) {
        if (input[1] < 11.0) {
            if (input[4] < 9.0) {
                var129 = 0.035825435;
            } else {
                if (input[5] < 4.0) {
                    var129 = -0.035700932;
                } else {
                    var129 = 0.012645341;
                }
            }
        } else {
            if (input[4] < 12.0) {
                if (input[5] < 29.0) {
                    var129 = 0.054152455;
                } else {
                    var129 = 0.0060907356;
                }
            } else {
                if (input[1] < 17.0) {
                    var129 = 0.022426922;
                } else {
                    var129 = 0.04864418;
                }
            }
        }
    } else {
        if (input[3] < 27.0) {
            if (input[1] < 12.0) {
                if (input[3] < 19.0) {
                    var129 = 0.03023203;
                } else {
                    var129 = -0.028113324;
                }
            } else {
                if (input[0] < 85.0) {
                    var129 = 0.022876283;
                } else {
                    var129 = -0.005972983;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var129 = -0.025759513;
                } else {
                    var129 = -0.0011540324;
                }
            } else {
                if (input[7] < 2.0) {
                    var129 = 0.005383505;
                } else {
                    var129 = -0.0075878627;
                }
            }
        }
    }
    var var130;
    if (input[4] < 23.0) {
        if (input[1] < 16.0) {
            if (input[1] < 9.0) {
                if (input[4] < 11.0) {
                    var130 = 0.026881183;
                } else {
                    var130 = -0.06124398;
                }
            } else {
                if (input[4] < 15.0) {
                    var130 = 0.03218646;
                } else {
                    var130 = -0.007743552;
                }
            }
        } else {
            if (input[0] < 90.0) {
                if (input[1] < 20.0) {
                    var130 = 0.02969493;
                } else {
                    var130 = 0.056526124;
                }
            } else {
                if (input[1] < 17.0) {
                    var130 = -0.046657816;
                } else {
                    var130 = 0.005190101;
                }
            }
        }
    } else {
        if (input[4] < 26.0) {
            if (input[4] < 25.0) {
                if (input[5] < 2.0) {
                    var130 = -0.025431974;
                } else {
                    var130 = 0.005412799;
                }
            } else {
                if (input[1] < 19.0) {
                    var130 = -0.041628037;
                } else {
                    var130 = -0.020940812;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var130 = -0.020340784;
                } else {
                    var130 = -0.000020866562;
                }
            } else {
                if (input[5] < 23.0) {
                    var130 = 0.0025304046;
                } else {
                    var130 = 0.033884708;
                }
            }
        }
    }
    var var131;
    if (input[4] < 21.0) {
        if (input[4] < 10.0) {
            var131 = 0.051815268;
        } else {
            if (input[0] < 82.0) {
                if (input[5] < 6.0) {
                    var131 = 0.014518614;
                } else {
                    var131 = 0.033482995;
                }
            } else {
                if (input[5] < 10.0) {
                    var131 = -0.010646166;
                } else {
                    var131 = 0.031553794;
                }
            }
        }
    } else {
        if (input[3] < 28.0) {
            if (input[0] < 70.0) {
                if (input[0] < 49.0) {
                    var131 = -0.015649252;
                } else {
                    var131 = 0.028875444;
                }
            } else {
                if (input[3] < 18.0) {
                    var131 = 0.044636328;
                } else {
                    var131 = 0.000523694;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[5] < 2.0) {
                    var131 = -0.030271236;
                } else {
                    var131 = -0.008636064;
                }
            } else {
                if (input[7] < 2.0) {
                    var131 = 0.005479555;
                } else {
                    var131 = -0.011058021;
                }
            }
        }
    }
    var var132;
    if (input[3] < 27.0) {
        if (input[1] < 12.0) {
            if (input[3] < 19.0) {
                if (input[1] < 4.0) {
                    var132 = -0.0026303413;
                } else {
                    var132 = 0.044823825;
                }
            } else {
                if (input[9] < 1.0) {
                    var132 = -0.035987906;
                } else {
                    var132 = 0.0035103918;
                }
            }
        } else {
            if (input[3] < 21.0) {
                if (input[2] < 2.0) {
                    var132 = 0.0316176;
                } else {
                    var132 = 0.048714053;
                }
            } else {
                if (input[1] < 20.0) {
                    var132 = 0.011671132;
                } else {
                    var132 = 0.04216185;
                }
            }
        }
    } else {
        if (input[4] < 17.0) {
            if (input[1] < 12.0) {
                if (input[4] < 13.0) {
                    var132 = 0.017729213;
                } else {
                    var132 = -0.031992383;
                }
            } else {
                if (input[4] < 12.0) {
                    var132 = 0.04830278;
                } else {
                    var132 = 0.02870137;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var132 = -0.03036502;
                } else {
                    var132 = -0.004041913;
                }
            } else {
                if (input[7] < 2.0) {
                    var132 = 0.004791375;
                } else {
                    var132 = -0.006320028;
                }
            }
        }
    }
    var var133;
    if (input[4] < 27.0) {
        if (input[0] < 67.0) {
            if (input[0] < 45.0) {
                if (input[4] < 25.0) {
                    var133 = 0.009045468;
                } else {
                    var133 = -0.044825967;
                }
            } else {
                if (input[1] < 12.0) {
                    var133 = -0.023858745;
                } else {
                    var133 = 0.016006306;
                }
            }
        } else {
            if (input[5] < 26.0) {
                if (input[9] < 1.0) {
                    var133 = -0.0043703048;
                } else {
                    var133 = 0.007670858;
                }
            } else {
                if (input[7] < 2.0) {
                    var133 = 0.043314226;
                } else {
                    var133 = 0.00544818;
                }
            }
        }
    } else {
        if (input[5] < 3.0) {
            if (input[7] < 9.0) {
                if (input[6] < 6.0) {
                    var133 = -0.0360247;
                } else {
                    var133 = 0.0055378494;
                }
            } else {
                if (input[9] < 1.0) {
                    var133 = -0.01152114;
                } else {
                    var133 = 0.04682513;
                }
            }
        } else {
            if (input[0] < 74.0) {
                if (input[5] < 6.0) {
                    var133 = -0.012159001;
                } else {
                    var133 = 0.017147172;
                }
            } else {
                if (input[5] < 4.0) {
                    var133 = 0.010043773;
                } else {
                    var133 = -0.036110636;
                }
            }
        }
    }
    var var134;
    if (input[2] < 2.0) {
        if (input[4] < 17.0) {
            if (input[0] < 93.0) {
                if (input[0] < 52.0) {
                    var134 = 0.004271099;
                } else {
                    var134 = 0.0439351;
                }
            } else {
                var134 = -0.0016940337;
            }
        } else {
            if (input[0] < 45.0) {
                if (input[5] < 9.0) {
                    var134 = -0.019969726;
                } else {
                    var134 = -0.089283474;
                }
            } else {
                if (input[0] < 67.0) {
                    var134 = 0.016454488;
                } else {
                    var134 = 0.0013020476;
                }
            }
        }
    } else {
        if (input[5] < 21.0) {
            if (input[9] < 1.0) {
                if (input[0] < 73.0) {
                    var134 = -0.00085290254;
                } else {
                    var134 = -0.01346939;
                }
            } else {
                if (input[7] < 6.0) {
                    var134 = 0.009632808;
                } else {
                    var134 = -0.01285972;
                }
            }
        } else {
            if (input[6] < 4.0) {
                if (input[0] < 60.0) {
                    var134 = -0.019989468;
                } else {
                    var134 = 0.021609591;
                }
            } else {
                if (input[7] < 9.0) {
                    var134 = 0.043445837;
                } else {
                    var134 = 0.0038764037;
                }
            }
        }
    }
    var var135;
    if (input[4] < 21.0) {
        if (input[1] < 16.0) {
            if (input[1] < 12.0) {
                if (input[4] < 9.0) {
                    var135 = 0.037671182;
                } else {
                    var135 = -0.0405617;
                }
            } else {
                if (input[4] < 15.0) {
                    var135 = 0.033556987;
                } else {
                    var135 = -0.0024652954;
                }
            }
        } else {
            if (input[0] < 85.0) {
                if (input[7] < 1.0) {
                    var135 = 0.022031259;
                } else {
                    var135 = 0.045225367;
                }
            } else {
                if (input[4] < 18.0) {
                    var135 = 0.028323395;
                } else {
                    var135 = -0.011648113;
                }
            }
        }
    } else {
        if (input[9] < 1.0) {
            if (input[5] < 2.0) {
                if (input[6] < 8.0) {
                    var135 = -0.0106651895;
                } else {
                    var135 = 0.13997911;
                }
            } else {
                if (input[0] < 73.0) {
                    var135 = 0.010568834;
                } else {
                    var135 = -0.0050423257;
                }
            }
        } else {
            if (input[7] < 6.0) {
                if (input[6] < 1.0) {
                    var135 = -0.004607831;
                } else {
                    var135 = 0.01405689;
                }
            } else {
                if (input[5] < 6.0) {
                    var135 = -0.00041118983;
                } else {
                    var135 = -0.016066259;
                }
            }
        }
    }
    var var136;
    if (input[3] < 30.0) {
        if (input[4] < 28.0) {
            if (input[2] < 2.0) {
                if (input[1] < 19.0) {
                    var136 = 0.0039331135;
                } else {
                    var136 = 0.018970503;
                }
            } else {
                if (input[3] < 22.0) {
                    var136 = 0.02904064;
                } else {
                    var136 = -0.0035307128;
                }
            }
        } else {
            if (input[5] < 3.0) {
                if (input[9] < 1.0) {
                    var136 = -0.03726914;
                } else {
                    var136 = -0.0014474894;
                }
            } else {
                if (input[5] < 14.0) {
                    var136 = -0.0059287692;
                } else {
                    var136 = -0.04239514;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[6] < 3.0) {
                if (input[7] < 9.0) {
                    var136 = -0.040409666;
                } else {
                    var136 = -0.00034629335;
                }
            } else {
                if (input[1] < 19.0) {
                    var136 = 0.007348869;
                } else {
                    var136 = -0.024039676;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[1] < 14.0) {
                    var136 = 0.02422802;
                } else {
                    var136 = -0.0056933034;
                }
            } else {
                if (input[5] < 11.0) {
                    var136 = -0.012148007;
                } else {
                    var136 = -0.060283102;
                }
            }
        }
    }
    var var137;
    if (input[4] < 23.0) {
        if (input[1] < 16.0) {
            if (input[1] < 12.0) {
                if (input[4] < 13.0) {
                    var137 = 0.012105695;
                } else {
                    var137 = -0.044840954;
                }
            } else {
                if (input[4] < 16.0) {
                    var137 = 0.031592265;
                } else {
                    var137 = -0.0049591977;
                }
            }
        } else {
            if (input[0] < 86.0) {
                if (input[1] < 20.0) {
                    var137 = 0.028502038;
                } else {
                    var137 = 0.059567917;
                }
            } else {
                if (input[5] < 9.0) {
                    var137 = -0.013667393;
                } else {
                    var137 = 0.03539227;
                }
            }
        }
    } else {
        if (input[4] < 26.0) {
            if (input[4] < 24.0) {
                if (input[1] < 17.0) {
                    var137 = -0.013582828;
                } else {
                    var137 = 0.025611801;
                }
            } else {
                if (input[7] < 3.0) {
                    var137 = -0.03581041;
                } else {
                    var137 = -0.010403978;
                }
            }
        } else {
            if (input[4] < 27.0) {
                if (input[3] < 30.0) {
                    var137 = 0.0035198343;
                } else {
                    var137 = -0.015777776;
                }
            } else {
                if (input[5] < 1.0) {
                    var137 = -0.034145694;
                } else {
                    var137 = -0.0125945825;
                }
            }
        }
    }
    var var138;
    if (input[3] < 30.0) {
        if (input[0] < 67.0) {
            if (input[0] < 52.0) {
                if (input[0] < 41.0) {
                    var138 = -0.04799126;
                } else {
                    var138 = -0.0072067245;
                }
            } else {
                if (input[1] < 12.0) {
                    var138 = -0.023452856;
                } else {
                    var138 = 0.017360888;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[5] < 26.0) {
                    var138 = -0.0042532105;
                } else {
                    var138 = 0.037438944;
                }
            } else {
                if (input[7] < 4.0) {
                    var138 = 0.016961506;
                } else {
                    var138 = 0.0022668343;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[6] < 3.0) {
                if (input[7] < 8.0) {
                    var138 = -0.039904907;
                } else {
                    var138 = 0.0066492516;
                }
            } else {
                if (input[0] < 62.0) {
                    var138 = 0.026045991;
                } else {
                    var138 = -0.011050225;
                }
            }
        } else {
            if (input[1] < 12.0) {
                if (input[6] < 2.0) {
                    var138 = 0.062490452;
                } else {
                    var138 = -0.012004628;
                }
            } else {
                if (input[0] < 63.0) {
                    var138 = 0.00988192;
                } else {
                    var138 = -0.0122928545;
                }
            }
        }
    }
    var var139;
    if (input[4] < 28.0) {
        if (input[4] < 14.0) {
            if (input[1] < 12.0) {
                if (input[4] < 9.0) {
                    var139 = 0.03758664;
                } else {
                    var139 = -0.0138938;
                }
            } else {
                var139 = 0.04499533;
            }
        } else {
            if (input[3] < 19.0) {
                if (input[1] < 4.0) {
                    var139 = -0.010165625;
                } else {
                    var139 = 0.04449902;
                }
            } else {
                if (input[1] < 9.0) {
                    var139 = -0.025847396;
                } else {
                    var139 = 0.00034943357;
                }
            }
        }
    } else {
        if (input[6] < 4.0) {
            if (input[9] < 1.0) {
                if (input[1] < 14.0) {
                    var139 = -0.016508318;
                } else {
                    var139 = -0.036054257;
                }
            } else {
                if (input[7] < 3.0) {
                    var139 = 0.015161315;
                } else {
                    var139 = -0.015725482;
                }
            }
        } else {
            if (input[8] < 9.0) {
                if (input[7] < 4.0) {
                    var139 = -0.015452242;
                } else {
                    var139 = 0.0056150793;
                }
            } else {
                var139 = -0.039697554;
            }
        }
    }
    var var140;
    if (input[4] < 27.0) {
        if (input[3] < 18.0) {
            if (input[1] < 2.0) {
                var140 = -0.010245758;
            } else {
                if (input[7] < 1.0) {
                    var140 = 0.020090898;
                } else {
                    var140 = 0.04907177;
                }
            }
        } else {
            if (input[4] < 16.0) {
                if (input[1] < 12.0) {
                    var140 = -0.009307833;
                } else {
                    var140 = 0.036498226;
                }
            } else {
                if (input[7] < 1.0) {
                    var140 = -0.009159668;
                } else {
                    var140 = 0.00139593;
                }
            }
        }
    } else {
        if (input[5] < 3.0) {
            if (input[7] < 9.0) {
                if (input[5] < 1.0) {
                    var140 = -0.03796445;
                } else {
                    var140 = -0.021617424;
                }
            } else {
                if (input[1] < 18.0) {
                    var140 = -0.009281141;
                } else {
                    var140 = 0.02990721;
                }
            }
        } else {
            if (input[0] < 77.0) {
                if (input[7] < 6.0) {
                    var140 = 0.007733568;
                } else {
                    var140 = -0.027658423;
                }
            } else {
                if (input[7] < 5.0) {
                    var140 = -0.031771306;
                } else {
                    var140 = -0.0045984383;
                }
            }
        }
    }
    var var141;
    if (input[5] < 24.0) {
        if (input[2] < 2.0) {
            if (input[0] < 67.0) {
                if (input[0] < 42.0) {
                    var141 = -0.048812278;
                } else {
                    var141 = 0.018016413;
                }
            } else {
                if (input[8] < 1.0) {
                    var141 = -0.0052618324;
                } else {
                    var141 = 0.004845766;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 1.0) {
                    var141 = -0.02366636;
                } else {
                    var141 = -0.0034953523;
                }
            } else {
                if (input[0] < 89.0) {
                    var141 = 0.0017855201;
                } else {
                    var141 = -0.025580952;
                }
            }
        }
    } else {
        if (input[0] < 58.0) {
            if (input[6] < 6.0) {
                if (input[2] < 2.0) {
                    var141 = -0.06533405;
                } else {
                    var141 = -0.0010647003;
                }
            } else {
                var141 = 0.030075122;
            }
        } else {
            if (input[6] < 2.0) {
                if (input[7] < 2.0) {
                    var141 = 0.024527833;
                } else {
                    var141 = -0.016998552;
                }
            } else {
                if (input[6] < 10.0) {
                    var141 = 0.04359939;
                } else {
                    var141 = -0.0020546913;
                }
            }
        }
    }
    var var142;
    if (input[6] < 1.0) {
        if (input[5] < 1.0) {
            if (input[7] < 3.0) {
                if (input[3] < 27.0) {
                    var142 = -0.0053665;
                } else {
                    var142 = -0.027497426;
                }
            } else {
                if (input[7] < 8.0) {
                    var142 = -0.0025092044;
                } else {
                    var142 = 0.05345559;
                }
            }
        } else {
            if (input[0] < 94.0) {
                if (input[0] < 51.0) {
                    var142 = -0.06263282;
                } else {
                    var142 = 0.004070511;
                }
            } else {
                if (input[2] < 2.0) {
                    var142 = -0.019906009;
                } else {
                    var142 = -0.057250064;
                }
            }
        }
    } else {
        if (input[7] < 2.0) {
            if (input[7] < 1.0) {
                if (input[5] < 8.0) {
                    var142 = -0.010900544;
                } else {
                    var142 = 0.015963258;
                }
            } else {
                if (input[3] < 29.0) {
                    var142 = 0.015959505;
                } else {
                    var142 = -0.009692591;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[1] < 9.0) {
                    var142 = -0.034878466;
                } else {
                    var142 = 0.01293389;
                }
            } else {
                if (input[5] < 1.0) {
                    var142 = -0.017174097;
                } else {
                    var142 = -0.0023956876;
                }
            }
        }
    }
    var var143;
    if (input[3] < 22.0) {
        if (input[5] < 9.0) {
            if (input[1] < 7.0) {
                if (input[3] < 17.0) {
                    var143 = 0.01971846;
                } else {
                    var143 = -0.03450566;
                }
            } else {
                if (input[8] < 9.0) {
                    var143 = 0.029690623;
                } else {
                    var143 = -0.017380532;
                }
            }
        } else {
            var143 = 0.04624374;
        }
    } else {
        if (input[2] < 2.0) {
            if (input[4] < 17.0) {
                if (input[1] < 14.0) {
                    var143 = 0.015594899;
                } else {
                    var143 = 0.044010594;
                }
            } else {
                if (input[1] < 19.0) {
                    var143 = 0.00014424798;
                } else {
                    var143 = 0.012666739;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[9] < 1.0) {
                    var143 = -0.0057818056;
                } else {
                    var143 = 0.006783323;
                }
            } else {
                if (input[5] < 1.0) {
                    var143 = -0.03434002;
                } else {
                    var143 = -0.008046879;
                }
            }
        }
    }
    var var144;
    if (input[3] < 24.0) {
        if (input[1] < 13.0) {
            if (input[3] < 17.0) {
                var144 = 0.044620465;
            } else {
                if (input[8] < 9.0) {
                    var144 = 0.0043432666;
                } else {
                    var144 = -0.043874018;
                }
            }
        } else {
            if (input[0] < 72.0) {
                var144 = 0.054282438;
            } else {
                if (input[0] < 91.0) {
                    var144 = 0.030121801;
                } else {
                    var144 = -0.0021955492;
                }
            }
        }
    } else {
        if (input[4] < 24.0) {
            if (input[1] < 16.0) {
                if (input[1] < 12.0) {
                    var144 = -0.03570863;
                } else {
                    var144 = -0.0011824578;
                }
            } else {
                if (input[4] < 21.0) {
                    var144 = 0.033207934;
                } else {
                    var144 = 0.015058274;
                }
            }
        } else {
            if (input[4] < 26.0) {
                if (input[4] < 25.0) {
                    var144 = -0.016818812;
                } else {
                    var144 = -0.03650898;
                }
            } else {
                if (input[6] < 1.0) {
                    var144 = -0.009274864;
                } else {
                    var144 = 0.0019682632;
                }
            }
        }
    }
    var var145;
    if (input[0] < 67.0) {
        if (input[0] < 50.0) {
            if (input[5] < 9.0) {
                if (input[0] < 40.0) {
                    var145 = -0.029869933;
                } else {
                    var145 = 0.0020967065;
                }
            } else {
                if (input[8] < 1.0) {
                    var145 = -0.084608555;
                } else {
                    var145 = 0.002284178;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[1] < 12.0) {
                    var145 = -0.023922767;
                } else {
                    var145 = 0.026400456;
                }
            } else {
                if (input[4] < 24.0) {
                    var145 = 0.020151949;
                } else {
                    var145 = 0.00055188464;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[0] < 85.0) {
                if (input[1] < 8.0) {
                    var145 = -0.043405067;
                } else {
                    var145 = -0.0043954193;
                }
            } else {
                if (input[1] < 13.0) {
                    var145 = -0.008428678;
                } else {
                    var145 = -0.026452526;
                }
            }
        } else {
            if (input[5] < 9.0) {
                if (input[0] < 77.0) {
                    var145 = -0.0059534283;
                } else {
                    var145 = 0.005240116;
                }
            } else {
                if (input[5] < 26.0) {
                    var145 = 0.013836763;
                } else {
                    var145 = 0.038843047;
                }
            }
        }
    }
    var var146;
    if (input[7] < 1.0) {
        if (input[5] < 4.0) {
            if (input[3] < 28.0) {
                if (input[1] < 16.0) {
                    var146 = -0.013046219;
                } else {
                    var146 = 0.008708267;
                }
            } else {
                if (input[4] < 24.0) {
                    var146 = -0.0010748864;
                } else {
                    var146 = -0.026969561;
                }
            }
        } else {
            if (input[3] < 27.0) {
                if (input[5] < 7.0) {
                    var146 = 0.002661927;
                } else {
                    var146 = 0.034845438;
                }
            } else {
                if (input[4] < 18.0) {
                    var146 = 0.038750306;
                } else {
                    var146 = -0.004878934;
                }
            }
        }
    } else {
        if (input[1] < 9.0) {
            if (input[5] < 18.0) {
                if (input[8] < 1.0) {
                    var146 = -0.03796666;
                } else {
                    var146 = -0.008691035;
                }
            } else {
                if (input[8] < 9.0) {
                    var146 = 0.03923121;
                } else {
                    var146 = 0.0060334476;
                }
            }
        } else {
            if (input[3] < 24.0) {
                if (input[8] < 9.0) {
                    var146 = 0.028735345;
                } else {
                    var146 = -0.008913855;
                }
            } else {
                if (input[4] < 21.0) {
                    var146 = 0.018803122;
                } else {
                    var146 = -0.0003025173;
                }
            }
        }
    }
    var var147;
    if (input[4] < 28.0) {
        if (input[4] < 12.0) {
            if (input[0] < 87.0) {
                if (input[5] < 28.0) {
                    var147 = 0.046893094;
                } else {
                    var147 = 0.004071638;
                }
            } else {
                if (input[7] < 1.0) {
                    var147 = -0.021625455;
                } else {
                    var147 = 0.027055545;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[0] < 71.0) {
                    var147 = 0.013609949;
                } else {
                    var147 = -0.0105653545;
                }
            } else {
                if (input[5] < 9.0) {
                    var147 = 0.0021203742;
                } else {
                    var147 = 0.013982862;
                }
            }
        }
    } else {
        if (input[5] < 8.0) {
            if (input[6] < 6.0) {
                if (input[7] < 8.0) {
                    var147 = -0.033878002;
                } else {
                    var147 = -0.0068845204;
                }
            } else {
                if (input[8] < 1.0) {
                    var147 = 0.030909603;
                } else {
                    var147 = -0.016336864;
                }
            }
        } else {
            if (input[0] < 74.0) {
                if (input[5] < 14.0) {
                    var147 = 0.029807283;
                } else {
                    var147 = -0.024921453;
                }
            } else {
                if (input[0] < 82.0) {
                    var147 = -0.049268734;
                } else {
                    var147 = -0.009574077;
                }
            }
        }
    }
    var var148;
    if (input[4] < 28.0) {
        if (input[6] < 6.0) {
            if (input[3] < 30.0) {
                if (input[3] < 18.0) {
                    var148 = 0.04343663;
                } else {
                    var148 = -0.00039599027;
                }
            } else {
                if (input[5] < 1.0) {
                    var148 = -0.032771554;
                } else {
                    var148 = -0.009352403;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 8.0) {
                    var148 = 0.0272542;
                } else {
                    var148 = 0.1089587;
                }
            } else {
                if (input[5] < 21.0) {
                    var148 = 0.007768442;
                } else {
                    var148 = 0.041974988;
                }
            }
        }
    } else {
        if (input[0] < 70.0) {
            if (input[5] < 4.0) {
                if (input[6] < 6.0) {
                    var148 = -0.0315956;
                } else {
                    var148 = 0.012144796;
                }
            } else {
                if (input[0] < 65.0) {
                    var148 = -0.007163522;
                } else {
                    var148 = 0.035368875;
                }
            }
        } else {
            if (input[6] < 4.0) {
                if (input[0] < 90.0) {
                    var148 = -0.043258257;
                } else {
                    var148 = -0.009330626;
                }
            } else {
                if (input[6] < 5.0) {
                    var148 = 0.014625027;
                } else {
                    var148 = -0.034650326;
                }
            }
        }
    }
    var var149;
    if (input[3] < 18.0) {
        if (input[6] < 1.0) {
            if (input[7] < 1.0) {
                var149 = -0.017042926;
            } else {
                if (input[1] < 9.0) {
                    var149 = 0.0020920911;
                } else {
                    var149 = 0.03354656;
                }
            }
        } else {
            var149 = 0.048246816;
        }
    } else {
        if (input[3] < 30.0) {
            if (input[0] < 72.0) {
                if (input[0] < 52.0) {
                    var149 = -0.023655418;
                } else {
                    var149 = 0.008875246;
                }
            } else {
                if (input[8] < 1.0) {
                    var149 = -0.010288239;
                } else {
                    var149 = 0.0030662455;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 2.0) {
                    var149 = -0.039369192;
                } else {
                    var149 = -0.010824112;
                }
            } else {
                if (input[0] < 60.0) {
                    var149 = 0.016828597;
                } else {
                    var149 = -0.010045869;
                }
            }
        }
    }
    var var150;
    if (input[9] < 1.0) {
        if (input[0] < 67.0) {
            if (input[0] < 50.0) {
                if (input[4] < 25.0) {
                    var150 = 0.013362216;
                } else {
                    var150 = -0.034573223;
                }
            } else {
                if (input[1] < 12.0) {
                    var150 = -0.03685088;
                } else {
                    var150 = 0.012344624;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[1] < 8.0) {
                    var150 = -0.04403903;
                } else {
                    var150 = -0.008377895;
                }
            } else {
                if (input[0] < 79.0) {
                    var150 = -0.004713005;
                } else {
                    var150 = 0.005831463;
                }
            }
        }
    } else {
        if (input[7] < 6.0) {
            if (input[8] < 1.0) {
                if (input[0] < 85.0) {
                    var150 = 0.008321309;
                } else {
                    var150 = -0.022705652;
                }
            } else {
                if (input[0] < 74.0) {
                    var150 = 0.008956815;
                } else {
                    var150 = 0.027984992;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[8] < 9.0) {
                    var150 = 0.008818991;
                } else {
                    var150 = -0.031789195;
                }
            } else {
                if (input[7] < 11.0) {
                    var150 = -0.009167169;
                } else {
                    var150 = -0.034299064;
                }
            }
        }
    }
    var var151;
    if (input[4] < 28.0) {
        if (input[3] < 18.0) {
            if (input[1] < 2.0) {
                var151 = 0.0047170944;
            } else {
                if (input[7] < 1.0) {
                    var151 = 0.021480473;
                } else {
                    var151 = 0.048092138;
                }
            }
        } else {
            if (input[4] < 17.0) {
                if (input[1] < 13.0) {
                    var151 = 0.0039476175;
                } else {
                    var151 = 0.035045147;
                }
            } else {
                if (input[7] < 1.0) {
                    var151 = -0.008486245;
                } else {
                    var151 = 0.0015705014;
                }
            }
        }
    } else {
        if (input[0] < 74.0) {
            if (input[2] < 2.0) {
                if (input[6] < 1.0) {
                    var151 = -0.033803012;
                } else {
                    var151 = 0.0014950631;
                }
            } else {
                if (input[0] < 65.0) {
                    var151 = -0.042048927;
                } else {
                    var151 = -0.013206442;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[7] < 5.0) {
                    var151 = -0.041127693;
                } else {
                    var151 = -0.015544443;
                }
            } else {
                var151 = -0.0076962;
            }
        }
    }
    var var152;
    if (input[4] < 20.0) {
        if (input[1] < 12.0) {
            if (input[4] < 13.0) {
                if (input[5] < 1.0) {
                    var152 = -0.009115785;
                } else {
                    var152 = 0.03225814;
                }
            } else {
                if (input[6] < 7.0) {
                    var152 = -0.038189676;
                } else {
                    var152 = 0.018795298;
                }
            }
        } else {
            if (input[1] < 17.0) {
                if (input[4] < 15.0) {
                    var152 = 0.03589846;
                } else {
                    var152 = 0.005451644;
                }
            } else {
                if (input[5] < 3.0) {
                    var152 = 0.0476154;
                } else {
                    var152 = 0.02490267;
                }
            }
        }
    } else {
        if (input[3] < 28.0) {
            if (input[1] < 16.0) {
                if (input[1] < 4.0) {
                    var152 = -0.058341768;
                } else {
                    var152 = -0.0013757009;
                }
            } else {
                if (input[3] < 25.0) {
                    var152 = 0.031328153;
                } else {
                    var152 = 0.012109156;
                }
            }
        } else {
            if (input[5] < 26.0) {
                if (input[9] < 1.0) {
                    var152 = -0.007115401;
                } else {
                    var152 = 0.004817233;
                }
            } else {
                if (input[3] < 29.0) {
                    var152 = 0.03389674;
                } else {
                    var152 = -0.038521547;
                }
            }
        }
    }
    var var153;
    if (input[4] < 28.0) {
        if (input[5] < 24.0) {
            if (input[1] < 11.0) {
                if (input[8] < 1.0) {
                    var153 = -0.028026173;
                } else {
                    var153 = -0.002347749;
                }
            } else {
                if (input[4] < 22.0) {
                    var153 = 0.013984327;
                } else {
                    var153 = -0.00076361804;
                }
            }
        } else {
            if (input[8] < 9.0) {
                if (input[6] < 2.0) {
                    var153 = 0.019068731;
                } else {
                    var153 = 0.037818134;
                }
            } else {
                if (input[2] < 2.0) {
                    var153 = -0.055018444;
                } else {
                    var153 = 0.0126877;
                }
            }
        }
    } else {
        if (input[5] < 3.0) {
            if (input[9] < 1.0) {
                if (input[4] < 29.0) {
                    var153 = -0.025948176;
                } else {
                    var153 = -0.04149307;
                }
            } else {
                if (input[1] < 18.0) {
                    var153 = -0.014981912;
                } else {
                    var153 = 0.015561411;
                }
            }
        } else {
            if (input[7] < 4.0) {
                if (input[2] < 2.0) {
                    var153 = -0.0040546805;
                } else {
                    var153 = -0.027278531;
                }
            } else {
                if (input[5] < 5.0) {
                    var153 = 0.032582227;
                } else {
                    var153 = -0.006891001;
                }
            }
        }
    }
    var var154;
    if (input[0] < 67.0) {
        if (input[0] < 52.0) {
            if (input[5] < 9.0) {
                if (input[0] < 42.0) {
                    var154 = -0.030989368;
                } else {
                    var154 = 0.0040275063;
                }
            } else {
                if (input[8] < 1.0) {
                    var154 = -0.08199762;
                } else {
                    var154 = -0.005966883;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[4] < 29.0) {
                    var154 = 0.025260692;
                } else {
                    var154 = -0.02596289;
                }
            } else {
                if (input[3] < 28.0) {
                    var154 = 0.024825858;
                } else {
                    var154 = -0.0018121548;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[0] < 85.0) {
                if (input[1] < 11.0) {
                    var154 = -0.02880078;
                } else {
                    var154 = -0.003091839;
                }
            } else {
                if (input[1] < 10.0) {
                    var154 = 0.014231645;
                } else {
                    var154 = -0.02065855;
                }
            }
        } else {
            if (input[5] < 11.0) {
                if (input[4] < 27.0) {
                    var154 = 0.0015995138;
                } else {
                    var154 = -0.02038108;
                }
            } else {
                if (input[3] < 29.0) {
                    var154 = 0.021642718;
                } else {
                    var154 = -0.0067192055;
                }
            }
        }
    }
    var var155;
    if (input[2] < 2.0) {
        if (input[7] < 1.0) {
            if (input[5] < 9.0) {
                if (input[0] < 89.0) {
                    var155 = -0.0066576004;
                } else {
                    var155 = -0.040540323;
                }
            } else {
                if (input[5] < 18.0) {
                    var155 = 0.023688683;
                } else {
                    var155 = -0.022016896;
                }
            }
        } else {
            if (input[0] < 70.0) {
                if (input[0] < 45.0) {
                    var155 = -0.033519294;
                } else {
                    var155 = 0.015737722;
                }
            } else {
                if (input[0] < 77.0) {
                    var155 = -0.00489369;
                } else {
                    var155 = 0.008148781;
                }
            }
        }
    } else {
        if (input[3] < 21.0) {
            if (input[3] < 17.0) {
                var155 = 0.04601992;
            } else {
                if (input[6] < 2.0) {
                    var155 = 0.00954391;
                } else {
                    var155 = 0.040304765;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 23.0) {
                    var155 = -0.003719359;
                } else {
                    var155 = 0.031379655;
                }
            } else {
                if (input[6] < 2.0) {
                    var155 = -0.027609205;
                } else {
                    var155 = -0.0029937427;
                }
            }
        }
    }
    var var156;
    if (input[4] < 28.0) {
        if (input[3] < 26.0) {
            if (input[8] < 9.0) {
                if (input[1] < 4.0) {
                    var156 = -0.04241692;
                } else {
                    var156 = 0.016022388;
                }
            } else {
                if (input[1] < 14.0) {
                    var156 = -0.042458396;
                } else {
                    var156 = 0.0060545923;
                }
            }
        } else {
            if (input[4] < 23.0) {
                if (input[1] < 16.0) {
                    var156 = -0.007415545;
                } else {
                    var156 = 0.023660459;
                }
            } else {
                if (input[4] < 26.0) {
                    var156 = -0.017719982;
                } else {
                    var156 = -0.00061609835;
                }
            }
        }
    } else {
        if (input[5] < 3.0) {
            if (input[1] < 14.0) {
                if (input[1] < 13.0) {
                    var156 = -0.028572878;
                } else {
                    var156 = 0.036530916;
                }
            } else {
                if (input[8] < 9.0) {
                    var156 = -0.036407188;
                } else {
                    var156 = -0.0035064325;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[7] < 1.0) {
                    var156 = -0.032082375;
                } else {
                    var156 = 0.0010306363;
                }
            } else {
                if (input[7] < 5.0) {
                    var156 = -0.03291839;
                } else {
                    var156 = -0.00011872665;
                }
            }
        }
    }
    var var157;
    if (input[3] < 27.0) {
        if (input[0] < 91.0) {
            if (input[8] < 9.0) {
                if (input[8] < 1.0) {
                    var157 = 0.004340231;
                } else {
                    var157 = 0.02015392;
                }
            } else {
                if (input[3] < 26.0) {
                    var157 = -0.02003331;
                } else {
                    var157 = 0.014044995;
                }
            }
        } else {
            if (input[0] < 100.0) {
                if (input[5] < 13.0) {
                    var157 = -0.024925664;
                } else {
                    var157 = 0.021867072;
                }
            } else {
                var157 = -0.08830443;
            }
        }
    } else {
        if (input[4] < 14.0) {
            if (input[0] < 77.0) {
                var157 = 0.04121622;
            } else {
                if (input[4] < 9.0) {
                    var157 = 0.038535777;
                } else {
                    var157 = 0.0011320763;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[4] < 19.0) {
                    var157 = 0.023493579;
                } else {
                    var157 = 0.00139738;
                }
            } else {
                if (input[5] < 22.0) {
                    var157 = -0.006168959;
                } else {
                    var157 = 0.027357755;
                }
            }
        }
    }
    var var158;
    if (input[4] < 15.0) {
        if (input[1] < 13.0) {
            if (input[6] < 3.0) {
                if (input[4] < 9.0) {
                    var158 = 0.03446117;
                } else {
                    var158 = -0.015822222;
                }
            } else {
                if (input[6] < 6.0) {
                    var158 = 0.042767998;
                } else {
                    var158 = 0.0113926865;
                }
            }
        } else {
            if (input[6] < 6.0) {
                if (input[5] < 26.0) {
                    var158 = 0.04690553;
                } else {
                    var158 = 0.0010347376;
                }
            } else {
                if (input[4] < 12.0) {
                    var158 = 0.025351131;
                } else {
                    var158 = -0.029431332;
                }
            }
        }
    } else {
        if (input[6] < 6.0) {
            if (input[4] < 28.0) {
                if (input[8] < 1.0) {
                    var158 = -0.005586482;
                } else {
                    var158 = 0.0013739421;
                }
            } else {
                if (input[0] < 69.0) {
                    var158 = -0.012892867;
                } else {
                    var158 = -0.03201912;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 8.0) {
                    var158 = 0.025170684;
                } else {
                    var158 = 0.12188327;
                }
            } else {
                if (input[1] < 16.0) {
                    var158 = -0.0059757284;
                } else {
                    var158 = 0.016868914;
                }
            }
        }
    }
    var var159;
    if (input[9] < 1.0) {
        if (input[4] < 24.0) {
            if (input[1] < 16.0) {
                if (input[4] < 10.0) {
                    var159 = 0.04417224;
                } else {
                    var159 = -0.011298481;
                }
            } else {
                if (input[0] < 84.0) {
                    var159 = 0.025305951;
                } else {
                    var159 = -0.001506351;
                }
            }
        } else {
            if (input[4] < 26.0) {
                if (input[7] < 3.0) {
                    var159 = -0.031521518;
                } else {
                    var159 = -0.011885798;
                }
            } else {
                if (input[3] < 28.0) {
                    var159 = 0.0048491014;
                } else {
                    var159 = -0.004174595;
                }
            }
        }
    } else {
        if (input[7] < 4.0) {
            if (input[3] < 29.0) {
                if (input[7] < 1.0) {
                    var159 = -0.002567182;
                } else {
                    var159 = 0.02155338;
                }
            } else {
                if (input[3] < 30.0) {
                    var159 = 0.0039104554;
                } else {
                    var159 = -0.01327311;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[9] < 9.0) {
                    var159 = 0.0044043344;
                } else {
                    var159 = 0.040191066;
                }
            } else {
                if (input[0] < 91.0) {
                    var159 = -0.007325295;
                } else {
                    var159 = -0.046366077;
                }
            }
        }
    }
    var var160;
    if (input[3] < 17.0) {
        var160 = 0.04453187;
    } else {
        if (input[4] < 10.0) {
            var160 = 0.04535601;
        } else {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var160 = -0.01843586;
                } else {
                    var160 = 0.0012900353;
                }
            } else {
                if (input[7] < 2.0) {
                    var160 = 0.0062660375;
                } else {
                    var160 = -0.0021327692;
                }
            }
        }
    }
    var var161;
    if (input[2] < 2.0) {
        if (input[1] < 20.0) {
            if (input[0] < 67.0) {
                if (input[0] < 42.0) {
                    var161 = -0.0361876;
                } else {
                    var161 = 0.012892626;
                }
            } else {
                if (input[5] < 8.0) {
                    var161 = -0.0025761842;
                } else {
                    var161 = 0.010807843;
                }
            }
        } else {
            if (input[0] < 78.0) {
                if (input[3] < 30.0) {
                    var161 = 0.025421215;
                } else {
                    var161 = -0.013704851;
                }
            } else {
                if (input[3] < 26.0) {
                    var161 = 0.039130505;
                } else {
                    var161 = 0.00314756;
                }
            }
        }
    } else {
        if (input[3] < 21.0) {
            if (input[1] < 4.0) {
                if (input[5] < 1.0) {
                    var161 = -0.03877089;
                } else {
                    var161 = 0.02622566;
                }
            } else {
                if (input[1] < 12.0) {
                    var161 = 0.019576153;
                } else {
                    var161 = 0.0458569;
                }
            }
        } else {
            if (input[6] < 5.0) {
                if (input[5] < 2.0) {
                    var161 = -0.009513376;
                } else {
                    var161 = -0.00048529208;
                }
            } else {
                if (input[7] < 6.0) {
                    var161 = 0.016153289;
                } else {
                    var161 = -0.016018886;
                }
            }
        }
    }
    var var162;
    if (input[5] < 25.0) {
        if (input[3] < 27.0) {
            if (input[0] < 89.0) {
                if (input[5] < 9.0) {
                    var162 = 0.0067050653;
                } else {
                    var162 = 0.026405795;
                }
            } else {
                if (input[0] < 100.0) {
                    var162 = -0.011358606;
                } else {
                    var162 = -0.08526297;
                }
            }
        } else {
            if (input[7] < 1.0) {
                if (input[5] < 1.0) {
                    var162 = -0.020985655;
                } else {
                    var162 = -0.0013836034;
                }
            } else {
                if (input[7] < 2.0) {
                    var162 = 0.004204053;
                } else {
                    var162 = -0.0040613557;
                }
            }
        }
    } else {
        if (input[0] < 61.0) {
            if (input[6] < 6.0) {
                if (input[9] < 1.0) {
                    var162 = -0.039402865;
                } else {
                    var162 = 0.01914036;
                }
            } else {
                var162 = 0.029971657;
            }
        } else {
            if (input[3] < 29.0) {
                if (input[7] < 2.0) {
                    var162 = 0.043234374;
                } else {
                    var162 = 0.0077639557;
                }
            } else {
                var162 = -0.023268633;
            }
        }
    }
    var var163;
    if (input[3] < 30.0) {
        if (input[4] < 27.0) {
            if (input[1] < 11.0) {
                if (input[4] < 25.0) {
                    var163 = -0.036790706;
                } else {
                    var163 = -0.005489894;
                }
            } else {
                if (input[3] < 25.0) {
                    var163 = 0.017800657;
                } else {
                    var163 = 0.0012211571;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[7] < 3.0) {
                    var163 = -0.03583338;
                } else {
                    var163 = -0.015991526;
                }
            } else {
                if (input[4] < 28.0) {
                    var163 = 0.0019338041;
                } else {
                    var163 = -0.016874224;
                }
            }
        }
    } else {
        if (input[2] < 2.0) {
            if (input[1] < 14.0) {
                if (input[1] < 13.0) {
                    var163 = -0.0045646257;
                } else {
                    var163 = 0.043420855;
                }
            } else {
                if (input[1] < 16.0) {
                    var163 = -0.021396363;
                } else {
                    var163 = -0.0066660433;
                }
            }
        } else {
            if (input[7] < 3.0) {
                if (input[6] < 5.0) {
                    var163 = -0.035116944;
                } else {
                    var163 = 0.0071886145;
                }
            } else {
                if (input[7] < 6.0) {
                    var163 = 0.0037418741;
                } else {
                    var163 = -0.020980714;
                }
            }
        }
    }
    var var164;
    if (input[3] < 30.0) {
        if (input[0] < 67.0) {
            if (input[0] < 52.0) {
                if (input[5] < 9.0) {
                    var164 = -0.008029761;
                } else {
                    var164 = -0.048986714;
                }
            } else {
                if (input[8] < 9.0) {
                    var164 = 0.014199785;
                } else {
                    var164 = -0.020113684;
                }
            }
        } else {
            if (input[8] < 1.0) {
                if (input[0] < 85.0) {
                    var164 = -0.0030689845;
                } else {
                    var164 = -0.01868703;
                }
            } else {
                if (input[9] < 1.0) {
                    var164 = 0.0006584561;
                } else {
                    var164 = 0.014153669;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[6] < 2.0) {
                if (input[0] < 90.0) {
                    var164 = -0.03888775;
                } else {
                    var164 = 0.01009108;
                }
            } else {
                if (input[0] < 62.0) {
                    var164 = 0.027500331;
                } else {
                    var164 = -0.016369274;
                }
            }
        } else {
            if (input[8] < 9.0) {
                if (input[0] < 60.0) {
                    var164 = 0.01108809;
                } else {
                    var164 = -0.0069277287;
                }
            } else {
                if (input[0] < 72.0) {
                    var164 = -0.0032560024;
                } else {
                    var164 = -0.051882353;
                }
            }
        }
    }
    var var165;
    if (input[4] < 12.0) {
        if (input[1] < 12.0) {
            if (input[0] < 81.0) {
                if (input[4] < 11.0) {
                    var165 = 0.036980532;
                } else {
                    var165 = 0.0070133307;
                }
            } else {
                if (input[6] < 2.0) {
                    var165 = -0.024335677;
                } else {
                    var165 = 0.006068238;
                }
            }
        } else {
            var165 = 0.043486174;
        }
    } else {
        if (input[1] < 7.0) {
            if (input[4] < 22.0) {
                if (input[4] < 14.0) {
                    var165 = 0.0027068283;
                } else {
                    var165 = -0.06664716;
                }
            } else {
                if (input[3] < 28.0) {
                    var165 = -0.03795593;
                } else {
                    var165 = 0.029915435;
                }
            }
        } else {
            if (input[3] < 25.0) {
                if (input[1] < 14.0) {
                    var165 = -0.00054679316;
                } else {
                    var165 = 0.028930057;
                }
            } else {
                if (input[4] < 24.0) {
                    var165 = 0.0070191235;
                } else {
                    var165 = -0.0028264385;
                }
            }
        }
    }
    var var166;
    if (input[4] < 14.0) {
        if (input[1] < 13.0) {
            if (input[4] < 10.0) {
                var166 = 0.039623458;
            } else {
                if (input[8] < 1.0) {
                    var166 = -0.016741201;
                } else {
                    var166 = 0.018124342;
                }
            }
        } else {
            if (input[0] < 86.0) {
                if (input[5] < 26.0) {
                    var166 = 0.04674123;
                } else {
                    var166 = 0.001754708;
                }
            } else {
                if (input[1] < 16.0) {
                    var166 = -0.008319291;
                } else {
                    var166 = 0.021172406;
                }
            }
        }
    } else {
        if (input[1] < 19.0) {
            if (input[4] < 26.0) {
                if (input[4] < 25.0) {
                    var166 = -0.0025009457;
                } else {
                    var166 = -0.033779528;
                }
            } else {
                if (input[5] < 25.0) {
                    var166 = 0.00033262584;
                } else {
                    var166 = 0.028479833;
                }
            }
        } else {
            if (input[4] < 24.0) {
                if (input[0] < 86.0) {
                    var166 = 0.043310653;
                } else {
                    var166 = -0.017353097;
                }
            } else {
                if (input[2] < 2.0) {
                    var166 = 0.009190001;
                } else {
                    var166 = -0.0073781647;
                }
            }
        }
    }
    var var167;
    if (input[1] < 7.0) {
        if (input[2] < 2.0) {
            if (input[4] < 17.0) {
                var167 = 0.016113909;
            } else {
                if (input[0] < 87.0) {
                    var167 = -0.056714363;
                } else {
                    var167 = 0.006773719;
                }
            }
        } else {
            if (input[4] < 22.0) {
                if (input[4] < 14.0) {
                    var167 = 0.0056869593;
                } else {
                    var167 = -0.066750914;
                }
            } else {
                if (input[3] < 27.0) {
                    var167 = -0.024536025;
                } else {
                    var167 = 0.03347885;
                }
            }
        }
    } else {
        if (input[4] < 19.0) {
            if (input[1] < 16.0) {
                if (input[6] < 2.0) {
                    var167 = -0.0048091337;
                } else {
                    var167 = 0.021994065;
                }
            } else {
                if (input[0] < 87.0) {
                    var167 = 0.033532258;
                } else {
                    var167 = 0.000411563;
                }
            }
        } else {
            if (input[3] < 27.0) {
                if (input[1] < 16.0) {
                    var167 = 0.00008014182;
                } else {
                    var167 = 0.018345172;
                }
            } else {
                if (input[6] < 6.0) {
                    var167 = -0.0032285266;
                } else {
                    var167 = 0.0111909555;
                }
            }
        }
    }
    var var168;
    if (input[1] < 9.0) {
        if (input[3] < 28.0) {
            if (input[3] < 17.0) {
                if (input[3] < 15.0) {
                    var168 = 0.033390258;
                } else {
                    var168 = 0.00477156;
                }
            } else {
                if (input[8] < 1.0) {
                    var168 = -0.046885855;
                } else {
                    var168 = -0.01645829;
                }
            }
        } else {
            if (input[4] < 25.0) {
                if (input[4] < 12.0) {
                    var168 = 0.010152719;
                } else {
                    var168 = -0.048136856;
                }
            } else {
                if (input[1] < 5.0) {
                    var168 = 0.062222756;
                } else {
                    var168 = 0.0052525136;
                }
            }
        }
    } else {
        if (input[4] < 16.0) {
            if (input[4] < 11.0) {
                var168 = 0.04648865;
            } else {
                if (input[0] < 82.0) {
                    var168 = 0.025676174;
                } else {
                    var168 = -0.0001608178;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[3] < 28.0) {
                    var168 = 0.012019043;
                } else {
                    var168 = 0.0019421112;
                }
            } else {
                if (input[3] < 21.0) {
                    var168 = 0.03316241;
                } else {
                    var168 = -0.003452581;
                }
            }
        }
    }
    var var169;
    if (input[3] < 18.0) {
        if (input[1] < 2.0) {
            var169 = -0.012130729;
        } else {
            if (input[7] < 1.0) {
                if (input[3] < 16.0) {
                    var169 = 0.030332705;
                } else {
                    var169 = -0.012633025;
                }
            } else {
                var169 = 0.047147144;
            }
        }
    } else {
        if (input[4] < 17.0) {
            if (input[1] < 13.0) {
                if (input[4] < 10.0) {
                    var169 = 0.0377049;
                } else {
                    var169 = -0.006915918;
                }
            } else {
                if (input[8] < 9.0) {
                    var169 = 0.034917157;
                } else {
                    var169 = 0.0010700604;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[0] < 68.0) {
                    var169 = 0.004503549;
                } else {
                    var169 = -0.004891635;
                }
            } else {
                if (input[7] < 6.0) {
                    var169 = 0.008759706;
                } else {
                    var169 = -0.007318556;
                }
            }
        }
    }
    var var170;
    if (input[8] < 9.0) {
        if (input[5] < 22.0) {
            if (input[0] < 65.0) {
                if (input[0] < 52.0) {
                    var170 = -0.010922992;
                } else {
                    var170 = 0.0133064715;
                }
            } else {
                if (input[8] < 1.0) {
                    var170 = -0.006036009;
                } else {
                    var170 = 0.0025693683;
                }
            }
        } else {
            if (input[0] < 53.0) {
                if (input[8] < 1.0) {
                    var170 = -0.046039984;
                } else {
                    var170 = 0.0073717334;
                }
            } else {
                if (input[7] < 1.0) {
                    var170 = -0.003784743;
                } else {
                    var170 = 0.03516793;
                }
            }
        }
    } else {
        if (input[5] < 13.0) {
            if (input[3] < 26.0) {
                if (input[1] < 14.0) {
                    var170 = -0.04350805;
                } else {
                    var170 = -0.0004546734;
                }
            } else {
                if (input[0] < 86.0) {
                    var170 = 0.00015070858;
                } else {
                    var170 = -0.027407272;
                }
            }
        } else {
            if (input[0] < 63.0) {
                var170 = -0.13707554;
            } else {
                if (input[7] < 4.0) {
                    var170 = -0.002893191;
                } else {
                    var170 = -0.06573247;
                }
            }
        }
    }
    var var171;
    if (input[7] < 1.0) {
        if (input[5] < 1.0) {
            if (input[6] < 3.0) {
                if (input[3] < 28.0) {
                    var171 = -0.011619005;
                } else {
                    var171 = -0.025029588;
                }
            } else {
                if (input[3] < 28.0) {
                    var171 = 0.049344342;
                } else {
                    var171 = -0.004975796;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[1] < 15.0) {
                    var171 = -0.0020788908;
                } else {
                    var171 = 0.022057267;
                }
            } else {
                if (input[1] < 7.0) {
                    var171 = -0.047092125;
                } else {
                    var171 = -0.003523257;
                }
            }
        }
    } else {
        if (input[7] < 2.0) {
            if (input[6] < 1.0) {
                if (input[5] < 1.0) {
                    var171 = -0.016792158;
                } else {
                    var171 = 0.0016898133;
                }
            } else {
                if (input[6] < 2.0) {
                    var171 = 0.020180047;
                } else {
                    var171 = 0.0043904404;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[1] < 7.0) {
                    var171 = -0.03796;
                } else {
                    var171 = 0.007948563;
                }
            } else {
                if (input[5] < 1.0) {
                    var171 = -0.014000075;
                } else {
                    var171 = -0.0016470589;
                }
            }
        }
    }
    var var172;
    if (input[9] < 1.0) {
        if (input[8] < 9.0) {
            if (input[0] < 65.0) {
                if (input[0] < 54.0) {
                    var172 = -0.014522769;
                } else {
                    var172 = 0.014393039;
                }
            } else {
                if (input[8] < 1.0) {
                    var172 = -0.00801026;
                } else {
                    var172 = 0.0012997998;
                }
            }
        } else {
            if (input[0] < 64.0) {
                if (input[5] < 5.0) {
                    var172 = -0.010983205;
                } else {
                    var172 = -0.08684815;
                }
            } else {
                if (input[3] < 26.0) {
                    var172 = -0.03304935;
                } else {
                    var172 = -0.0047188667;
                }
            }
        }
    } else {
        if (input[7] < 10.0) {
            if (input[3] < 29.0) {
                if (input[7] < 2.0) {
                    var172 = 0.021040997;
                } else {
                    var172 = 0.004790583;
                }
            } else {
                if (input[0] < 61.0) {
                    var172 = 0.026459938;
                } else {
                    var172 = -0.007024487;
                }
            }
        } else {
            if (input[5] < 10.0) {
                if (input[6] < 1.0) {
                    var172 = 0.033182185;
                } else {
                    var172 = -0.01622072;
                }
            } else {
                if (input[5] < 21.0) {
                    var172 = -0.06209887;
                } else {
                    var172 = 0.020743217;
                }
            }
        }
    }
    var var173;
    if (input[3] < 18.0) {
        if (input[3] < 16.0) {
            var173 = 0.044706557;
        } else {
            if (input[5] < 4.0) {
                if (input[7] < 2.0) {
                    var173 = -0.017906224;
                } else {
                    var173 = 0.016363405;
                }
            } else {
                var173 = 0.03383304;
            }
        }
    } else {
        if (input[4] < 21.0) {
            if (input[4] < 10.0) {
                var173 = 0.044737414;
            } else {
                if (input[5] < 7.0) {
                    var173 = 0.004729144;
                } else {
                    var173 = 0.02453356;
                }
            }
        } else {
            if (input[4] < 26.0) {
                if (input[4] < 24.0) {
                    var173 = 0.0020712933;
                } else {
                    var173 = -0.024403844;
                }
            } else {
                if (input[3] < 30.0) {
                    var173 = 0.0011369245;
                } else {
                    var173 = -0.013254826;
                }
            }
        }
    }
    var var174;
    if (input[9] < 1.0) {
        if (input[4] < 23.0) {
            if (input[1] < 16.0) {
                if (input[1] < 12.0) {
                    var174 = -0.02753977;
                } else {
                    var174 = 0.0010078743;
                }
            } else {
                if (input[1] < 20.0) {
                    var174 = 0.014170634;
                } else {
                    var174 = 0.035207555;
                }
            }
        } else {
            if (input[4] < 26.0) {
                if (input[4] < 24.0) {
                    var174 = 0.00021448033;
                } else {
                    var174 = -0.022656007;
                }
            } else {
                if (input[7] < 2.0) {
                    var174 = 0.0023116847;
                } else {
                    var174 = -0.0063242987;
                }
            }
        }
    } else {
        if (input[7] < 4.0) {
            if (input[7] < 1.0) {
                if (input[5] < 4.0) {
                    var174 = -0.01467036;
                } else {
                    var174 = 0.005897828;
                }
            } else {
                if (input[6] < 1.0) {
                    var174 = -0.0008159283;
                } else {
                    var174 = 0.016385958;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[1] < 18.0) {
                    var174 = 0.0011987997;
                } else {
                    var174 = 0.021180212;
                }
            } else {
                if (input[6] < 4.0) {
                    var174 = -0.011651273;
                } else {
                    var174 = 0.004005531;
                }
            }
        }
    }
    var var175;
    if (input[4] < 28.0) {
        if (input[4] < 16.0) {
            if (input[6] < 2.0) {
                if (input[1] < 12.0) {
                    var175 = -0.014749909;
                } else {
                    var175 = 0.020808844;
                }
            } else {
                if (input[5] < 22.0) {
                    var175 = 0.038549952;
                } else {
                    var175 = 0.009797174;
                }
            }
        } else {
            if (input[1] < 19.0) {
                if (input[4] < 26.0) {
                    var175 = -0.008171466;
                } else {
                    var175 = 0.0007110565;
                }
            } else {
                if (input[4] < 24.0) {
                    var175 = 0.03201556;
                } else {
                    var175 = 0.0037242074;
                }
            }
        }
    } else {
        if (input[5] < 3.0) {
            if (input[1] < 14.0) {
                if (input[1] < 13.0) {
                    var175 = -0.02670157;
                } else {
                    var175 = 0.038791757;
                }
            } else {
                if (input[6] < 6.0) {
                    var175 = -0.033764448;
                } else {
                    var175 = 0.00016929625;
                }
            }
        } else {
            if (input[5] < 14.0) {
                if (input[5] < 8.0) {
                    var175 = -0.012464775;
                } else {
                    var175 = 0.00903933;
                }
            } else {
                if (input[1] < 19.0) {
                    var175 = -0.04694001;
                } else {
                    var175 = 0.009530134;
                }
            }
        }
    }
    var var176;
    if (input[3] < 26.0) {
        if (input[1] < 14.0) {
            if (input[8] < 9.0) {
                if (input[1] < 4.0) {
                    var176 = -0.0426407;
                } else {
                    var176 = 0.0066041457;
                }
            } else {
                if (input[9] < 1.0) {
                    var176 = -0.042550657;
                } else {
                    var176 = 0.013817042;
                }
            }
        } else {
            if (input[0] < 90.0) {
                if (input[6] < 5.0) {
                    var176 = 0.020588376;
                } else {
                    var176 = 0.0476752;
                }
            } else {
                if (input[1] < 19.0) {
                    var176 = -0.02701324;
                } else {
                    var176 = 0.033886593;
                }
            }
        }
    } else {
        if (input[4] < 20.0) {
            if (input[1] < 16.0) {
                if (input[4] < 10.0) {
                    var176 = 0.03928745;
                } else {
                    var176 = -0.0041508493;
                }
            } else {
                if (input[0] < 82.0) {
                    var176 = 0.03215171;
                } else {
                    var176 = 0.00519646;
                }
            }
        } else {
            if (input[4] < 26.0) {
                if (input[4] < 25.0) {
                    var176 = -0.0017195478;
                } else {
                    var176 = -0.032061696;
                }
            } else {
                if (input[6] < 1.0) {
                    var176 = -0.008181047;
                } else {
                    var176 = 0.0019615947;
                }
            }
        }
    }
    var var177;
    if (input[3] < 17.0) {
        var177 = 0.04333256;
    } else {
        if (input[0] < 45.0) {
            if (input[6] < 5.0) {
                if (input[5] < 9.0) {
                    var177 = -0.01988347;
                } else {
                    var177 = -0.08180927;
                }
            } else {
                if (input[5] < 3.0) {
                    var177 = -0.020168884;
                } else {
                    var177 = 0.020053728;
                }
            }
        } else {
            if (input[0] < 67.0) {
                if (input[8] < 1.0) {
                    var177 = 0.01775398;
                } else {
                    var177 = -0.0009335414;
                }
            } else {
                if (input[8] < 1.0) {
                    var177 = -0.0071415002;
                } else {
                    var177 = 0.0020098016;
                }
            }
        }
    }
    var var178;
    if (input[7] < 1.0) {
        if (input[5] < 1.0) {
            if (input[3] < 28.0) {
                if (input[0] < 81.0) {
                    var178 = 0.0016520981;
                } else {
                    var178 = -0.017652977;
                }
            } else {
                if (input[4] < 23.0) {
                    var178 = -0.005624114;
                } else {
                    var178 = -0.028630732;
                }
            }
        } else {
            if (input[0] < 90.0) {
                if (input[3] < 28.0) {
                    var178 = 0.011787765;
                } else {
                    var178 = -0.0027110174;
                }
            } else {
                if (input[4] < 21.0) {
                    var178 = 0.013224331;
                } else {
                    var178 = -0.036079414;
                }
            }
        }
    } else {
        if (input[7] < 2.0) {
            if (input[3] < 29.0) {
                if (input[4] < 26.0) {
                    var178 = -0.0053374884;
                } else {
                    var178 = 0.010344792;
                }
            } else {
                if (input[5] < 1.0) {
                    var178 = -0.033050727;
                } else {
                    var178 = -0.0037463338;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[3] < 28.0) {
                    var178 = 0.0060392716;
                } else {
                    var178 = -0.013297306;
                }
            } else {
                if (input[0] < 92.0) {
                    var178 = 0.002406858;
                } else {
                    var178 = -0.029657975;
                }
            }
        }
    }
    var var179;
    if (input[3] < 22.0) {
        if (input[3] < 16.0) {
            var179 = 0.04407551;
        } else {
            if (input[0] < 81.0) {
                if (input[6] < 2.0) {
                    var179 = 0.014152835;
                } else {
                    var179 = 0.033314113;
                }
            } else {
                if (input[9] < 1.0) {
                    var179 = -0.009101492;
                } else {
                    var179 = 0.032594424;
                }
            }
        }
    } else {
        if (input[2] < 2.0) {
            if (input[0] < 45.0) {
                if (input[3] < 29.0) {
                    var179 = -0.050244715;
                } else {
                    var179 = 0.021886317;
                }
            } else {
                if (input[0] < 67.0) {
                    var179 = 0.011460197;
                } else {
                    var179 = 0.0006094632;
                }
            }
        } else {
            if (input[6] < 5.0) {
                if (input[3] < 29.0) {
                    var179 = -0.0035449776;
                } else {
                    var179 = -0.016544534;
                }
            } else {
                if (input[7] < 2.0) {
                    var179 = 0.02174193;
                } else {
                    var179 = -0.0015949954;
                }
            }
        }
    }
    var var180;
    if (input[4] < 28.0) {
        if (input[3] < 30.0) {
            if (input[0] < 72.0) {
                if (input[5] < 1.0) {
                    var180 = -0.0013498659;
                } else {
                    var180 = 0.011857464;
                }
            } else {
                if (input[8] < 1.0) {
                    var180 = -0.0073691877;
                } else {
                    var180 = 0.0030985666;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[6] < 3.0) {
                    var180 = -0.034343205;
                } else {
                    var180 = 0.00631181;
                }
            } else {
                if (input[0] < 79.0) {
                    var180 = -0.009909569;
                } else {
                    var180 = 0.006820295;
                }
            }
        }
    } else {
        if (input[7] < 4.0) {
            if (input[5] < 8.0) {
                if (input[0] < 61.0) {
                    var180 = -0.04624092;
                } else {
                    var180 = -0.026128566;
                }
            } else {
                if (input[0] < 68.0) {
                    var180 = 0.026116863;
                } else {
                    var180 = -0.030770764;
                }
            }
        } else {
            if (input[4] < 29.0) {
                if (input[6] < 3.0) {
                    var180 = -0.01434211;
                } else {
                    var180 = 0.026835358;
                }
            } else {
                if (input[4] < 30.0) {
                    var180 = -0.026329145;
                } else {
                    var180 = 0.008015382;
                }
            }
        }
    }
    var var181;
    if (input[4] < 29.0) {
        if (input[3] < 17.0) {
            if (input[1] < 4.0) {
                if (input[7] < 2.0) {
                    var181 = -0.010052964;
                } else {
                    var181 = 0.019843614;
                }
            } else {
                var181 = 0.042983614;
            }
        } else {
            if (input[0] < 68.0) {
                if (input[1] < 12.0) {
                    var181 = -0.02564439;
                } else {
                    var181 = 0.0068053426;
                }
            } else {
                if (input[8] < 1.0) {
                    var181 = -0.0067736446;
                } else {
                    var181 = 0.0016648971;
                }
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[6] < 6.0) {
                if (input[1] < 18.0) {
                    var181 = -0.051088333;
                } else {
                    var181 = -0.022100298;
                }
            } else {
                if (input[0] < 63.0) {
                    var181 = 0.003281676;
                } else {
                    var181 = -0.015390997;
                }
            }
        } else {
            if (input[7] < 2.0) {
                var181 = -0.032549612;
            } else {
                if (input[7] < 3.0) {
                    var181 = 0.013568181;
                } else {
                    var181 = -0.011277614;
                }
            }
        }
    }
    var var182;
    if (input[4] < 19.0) {
        if (input[1] < 12.0) {
            if (input[4] < 13.0) {
                if (input[4] < 9.0) {
                    var182 = 0.032861855;
                } else {
                    var182 = 0.0013768648;
                }
            } else {
                if (input[6] < 2.0) {
                    var182 = -0.035089236;
                } else {
                    var182 = -0.005992647;
                }
            }
        } else {
            if (input[6] < 1.0) {
                if (input[1] < 17.0) {
                    var182 = -0.0055870353;
                } else {
                    var182 = 0.027860308;
                }
            } else {
                if (input[4] < 12.0) {
                    var182 = 0.04053643;
                } else {
                    var182 = 0.02289226;
                }
            }
        }
    } else {
        if (input[3] < 17.0) {
            if (input[1] < 4.0) {
                if (input[3] < 14.0) {
                    var182 = 0.020653564;
                } else {
                    var182 = -0.010808208;
                }
            } else {
                var182 = 0.04540778;
            }
        } else {
            if (input[2] < 2.0) {
                if (input[1] < 19.0) {
                    var182 = 0.0000145154545;
                } else {
                    var182 = 0.010511919;
                }
            } else {
                if (input[6] < 1.0) {
                    var182 = -0.009066688;
                } else {
                    var182 = -0.0018196431;
                }
            }
        }
    }
    var var183;
    if (input[3] < 19.0) {
        if (input[1] < 4.0) {
            if (input[5] < 4.0) {
                if (input[7] < 2.0) {
                    var183 = -0.03748187;
                } else {
                    var183 = -0.005799254;
                }
            } else {
                var183 = 0.022210253;
            }
        } else {
            if (input[6] < 1.0) {
                if (input[0] < 84.0) {
                    var183 = 0.025560517;
                } else {
                    var183 = -0.022574915;
                }
            } else {
                var183 = 0.04653851;
            }
        }
    } else {
        if (input[1] < 12.0) {
            if (input[4] < 25.0) {
                if (input[4] < 18.0) {
                    var183 = -0.011363349;
                } else {
                    var183 = -0.055543613;
                }
            } else {
                if (input[3] < 28.0) {
                    var183 = -0.017598497;
                } else {
                    var183 = 0.018173201;
                }
            }
        } else {
            if (input[4] < 24.0) {
                if (input[1] < 17.0) {
                    var183 = 0.0012902073;
                } else {
                    var183 = 0.025234003;
                }
            } else {
                if (input[4] < 26.0) {
                    var183 = -0.020503044;
                } else {
                    var183 = 0.0013416106;
                }
            }
        }
    }
    var var184;
    if (input[6] < 1.0) {
        if (input[5] < 1.0) {
            if (input[7] < 8.0) {
                if (input[7] < 3.0) {
                    var184 = -0.01920389;
                } else {
                    var184 = 0.0012441084;
                }
            } else {
                if (input[4] < 21.0) {
                    var184 = -0.006215261;
                } else {
                    var184 = 0.069732815;
                }
            }
        } else {
            if (input[0] < 94.0) {
                if (input[0] < 51.0) {
                    var184 = -0.05293296;
                } else {
                    var184 = 0.0041662687;
                }
            } else {
                var184 = -0.05311572;
            }
        }
    } else {
        if (input[7] < 2.0) {
            if (input[4] < 26.0) {
                if (input[4] < 24.0) {
                    var184 = 0.0028299268;
                } else {
                    var184 = -0.02902851;
                }
            } else {
                if (input[3] < 29.0) {
                    var184 = 0.01115072;
                } else {
                    var184 = -0.0054042386;
                }
            }
        } else {
            if (input[4] < 24.0) {
                if (input[1] < 17.0) {
                    var184 = -0.00010571266;
                } else {
                    var184 = 0.029571936;
                }
            } else {
                if (input[3] < 27.0) {
                    var184 = 0.0053087575;
                } else {
                    var184 = -0.00895455;
                }
            }
        }
    }
    var var185;
    if (input[4] < 28.0) {
        if (input[3] < 30.0) {
            if (input[0] < 72.0) {
                if (input[1] < 19.0) {
                    var185 = 0.0040465123;
                } else {
                    var185 = 0.02446646;
                }
            } else {
                if (input[5] < 26.0) {
                    var185 = -0.0012497668;
                } else {
                    var185 = 0.03198773;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[9] < 1.0) {
                    var185 = -0.034344073;
                } else {
                    var185 = -0.007519441;
                }
            } else {
                if (input[0] < 79.0) {
                    var185 = -0.011332451;
                } else {
                    var185 = 0.011406604;
                }
            }
        }
    } else {
        if (input[5] < 3.0) {
            if (input[9] < 1.0) {
                if (input[4] < 29.0) {
                    var185 = -0.018349485;
                } else {
                    var185 = -0.0391482;
                }
            } else {
                if (input[0] < 70.0) {
                    var185 = -0.010114806;
                } else {
                    var185 = 0.024610603;
                }
            }
        } else {
            if (input[0] < 74.0) {
                if (input[2] < 2.0) {
                    var185 = 0.014223727;
                } else {
                    var185 = -0.017929126;
                }
            } else {
                if (input[5] < 4.0) {
                    var185 = 0.011217825;
                } else {
                    var185 = -0.03133453;
                }
            }
        }
    }
    var var186;
    if (input[3] < 22.0) {
        if (input[6] < 2.0) {
            if (input[1] < 12.0) {
                if (input[3] < 19.0) {
                    var186 = 0.019352248;
                } else {
                    var186 = -0.02444865;
                }
            } else {
                if (input[0] < 86.0) {
                    var186 = 0.030025918;
                } else {
                    var186 = -0.010246935;
                }
            }
        } else {
            if (input[1] < 20.0) {
                if (input[7] < 5.0) {
                    var186 = 0.042487588;
                } else {
                    var186 = 0.017011242;
                }
            } else {
                var186 = -0.022636525;
            }
        }
    } else {
        if (input[8] < 1.0) {
            if (input[0] < 71.0) {
                if (input[0] < 52.0) {
                    var186 = -0.032303154;
                } else {
                    var186 = 0.012838179;
                }
            } else {
                if (input[0] < 85.0) {
                    var186 = -0.0055117966;
                } else {
                    var186 = -0.019623064;
                }
            }
        } else {
            if (input[0] < 77.0) {
                if (input[6] < 1.0) {
                    var186 = -0.008852958;
                } else {
                    var186 = 0.00042541805;
                }
            } else {
                if (input[9] < 1.0) {
                    var186 = 0.004947314;
                } else {
                    var186 = 0.018673232;
                }
            }
        }
    }
    var var187;
    if (input[3] < 18.0) {
        if (input[1] < 4.0) {
            if (input[3] < 15.0) {
                var187 = 0.02082148;
            } else {
                var187 = -0.01826605;
            }
        } else {
            var187 = 0.04364523;
        }
    } else {
        if (input[2] < 2.0) {
            if (input[1] < 20.0) {
                if (input[1] < 7.0) {
                    var187 = -0.028057957;
                } else {
                    var187 = 0.0009966836;
                }
            } else {
                if (input[6] < 2.0) {
                    var187 = 0.019111443;
                } else {
                    var187 = 0.0013676019;
                }
            }
        } else {
            if (input[5] < 2.0) {
                if (input[6] < 6.0) {
                    var187 = -0.007932336;
                } else {
                    var187 = 0.03707279;
                }
            } else {
                if (input[7] < 8.0) {
                    var187 = 0.0015114959;
                } else {
                    var187 = -0.021004504;
                }
            }
        }
    }
    var var188;
    if (input[4] < 16.0) {
        if (input[0] < 81.0) {
            if (input[7] < 8.0) {
                if (input[4] < 11.0) {
                    var188 = 0.04376809;
                } else {
                    var188 = 0.025830789;
                }
            } else {
                if (input[4] < 12.0) {
                    var188 = 0.022480749;
                } else {
                    var188 = -0.016670516;
                }
            }
        } else {
            if (input[5] < 8.0) {
                if (input[2] < 2.0) {
                    var188 = 0.014518278;
                } else {
                    var188 = -0.016771484;
                }
            } else {
                if (input[0] < 83.0) {
                    var188 = 0.0020029044;
                } else {
                    var188 = 0.033866152;
                }
            }
        }
    } else {
        if (input[3] < 17.0) {
            if (input[7] < 1.0) {
                if (input[3] < 15.0) {
                    var188 = 0.022144442;
                } else {
                    var188 = -0.0054577845;
                }
            } else {
                var188 = 0.044488877;
            }
        } else {
            if (input[8] < 9.0) {
                if (input[3] < 26.0) {
                    var188 = 0.007899384;
                } else {
                    var188 = -0.0011980962;
                }
            } else {
                if (input[0] < 63.0) {
                    var188 = -0.03936716;
                } else {
                    var188 = -0.007208006;
                }
            }
        }
    }
    var var189;
    if (input[4] < 27.0) {
        if (input[3] < 17.0) {
            if (input[7] < 1.0) {
                if (input[3] < 15.0) {
                    var189 = 0.021353714;
                } else {
                    var189 = -0.005300913;
                }
            } else {
                var189 = 0.044265833;
            }
        } else {
            if (input[8] < 9.0) {
                if (input[0] < 65.0) {
                    var189 = 0.0084974365;
                } else {
                    var189 = -0.00045631113;
                }
            } else {
                if (input[0] < 62.0) {
                    var189 = -0.041024834;
                } else {
                    var189 = -0.0062785223;
                }
            }
        }
    } else {
        if (input[0] < 79.0) {
            if (input[6] < 1.0) {
                if (input[0] < 69.0) {
                    var189 = -0.010694592;
                } else {
                    var189 = -0.036514793;
                }
            } else {
                if (input[0] < 64.0) {
                    var189 = -0.018968342;
                } else {
                    var189 = 0.0016059725;
                }
            }
        } else {
            if (input[9] < 1.0) {
                if (input[7] < 2.0) {
                    var189 = -0.022688989;
                } else {
                    var189 = -0.0448847;
                }
            } else {
                var189 = 0.018479567;
            }
        }
    }
    var var190;
    if (input[4] < 28.0) {
        if (input[3] < 30.0) {
            if (input[1] < 20.0) {
                if (input[0] < 52.0) {
                    var190 = -0.01957349;
                } else {
                    var190 = 0.00030795365;
                }
            } else {
                if (input[4] < 24.0) {
                    var190 = 0.031149557;
                } else {
                    var190 = 0.0052319053;
                }
            }
        } else {
            if (input[5] < 1.0) {
                if (input[9] < 1.0) {
                    var190 = -0.032660533;
                } else {
                    var190 = -0.0044565364;
                }
            } else {
                if (input[1] < 12.0) {
                    var190 = 0.03702465;
                } else {
                    var190 = -0.005554465;
                }
            }
        }
    } else {
        if (input[0] < 67.0) {
            if (input[0] < 64.0) {
                if (input[2] < 2.0) {
                    var190 = -0.00038762455;
                } else {
                    var190 = -0.04008483;
                }
            } else {
                if (input[4] < 30.0) {
                    var190 = 0.036099333;
                } else {
                    var190 = -0.00788309;
                }
            }
        } else {
            if (input[7] < 4.0) {
                if (input[0] < 68.0) {
                    var190 = -0.008875695;
                } else {
                    var190 = -0.033909954;
                }
            } else {
                if (input[5] < 10.0) {
                    var190 = -0.017921181;
                } else {
                    var190 = 0.037902422;
                }
            }
        }
    }
    var var191;
    if (input[1] < 9.0) {
        if (input[5] < 18.0) {
            if (input[5] < 1.0) {
                if (input[7] < 2.0) {
                    var191 = 0.012410151;
                } else {
                    var191 = -0.013838938;
                }
            } else {
                if (input[6] < 9.0) {
                    var191 = -0.024794104;
                } else {
                    var191 = 0.031617146;
                }
            }
        } else {
            if (input[8] < 9.0) {
                var191 = 0.03069973;
            } else {
                var191 = 0.0044601983;
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[5] < 4.0) {
                if (input[6] < 4.0) {
                    var191 = -0.013088296;
                } else {
                    var191 = 0.006148427;
                }
            } else {
                if (input[1] < 15.0) {
                    var191 = -0.004769541;
                } else {
                    var191 = 0.012050884;
                }
            }
        } else {
            if (input[0] < 72.0) {
                if (input[8] < 1.0) {
                    var191 = 0.0141592;
                } else {
                    var191 = 0.00093538547;
                }
            } else {
                if (input[8] < 1.0) {
                    var191 = -0.006618426;
                } else {
                    var191 = 0.003947947;
                }
            }
        }
    }
    var var192;
    if (input[6] < 6.0) {
        if (input[5] < 3.0) {
            if (input[6] < 2.0) {
                if (input[3] < 29.0) {
                    var192 = 0.0022080995;
                } else {
                    var192 = -0.02188851;
                }
            } else {
                if (input[3] < 29.0) {
                    var192 = -0.013111213;
                } else {
                    var192 = 0.004541171;
                }
            }
        } else {
            if (input[0] < 52.0) {
                if (input[6] < 2.0) {
                    var192 = -0.06559719;
                } else {
                    var192 = -0.012404066;
                }
            } else {
                if (input[0] < 74.0) {
                    var192 = 0.011979418;
                } else {
                    var192 = -0.0017773759;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[6] < 8.0) {
                if (input[1] < 15.0) {
                    var192 = 0.046853475;
                } else {
                    var192 = 0.0077304216;
                }
            } else {
                if (input[3] < 28.0) {
                    var192 = 0.015965756;
                } else {
                    var192 = 0.10392499;
                }
            }
        } else {
            if (input[1] < 16.0) {
                if (input[3] < 27.0) {
                    var192 = -0.03667583;
                } else {
                    var192 = -0.0019834694;
                }
            } else {
                if (input[9] < 1.0) {
                    var192 = 0.011294906;
                } else {
                    var192 = 0.030045828;
                }
            }
        }
    }
    var var193;
    if (input[7] < 1.0) {
        if (input[5] < 2.0) {
            if (input[3] < 28.0) {
                if (input[1] < 16.0) {
                    var193 = -0.012462755;
                } else {
                    var193 = 0.0061144806;
                }
            } else {
                if (input[6] < 5.0) {
                    var193 = -0.019173376;
                } else {
                    var193 = 0.031180775;
                }
            }
        } else {
            if (input[3] < 28.0) {
                if (input[0] < 90.0) {
                    var193 = 0.017726094;
                } else {
                    var193 = -0.03707031;
                }
            } else {
                if (input[4] < 18.0) {
                    var193 = 0.027083306;
                } else {
                    var193 = -0.0051354216;
                }
            }
        }
    } else {
        if (input[4] < 13.0) {
            if (input[5] < 22.0) {
                if (input[6] < 7.0) {
                    var193 = 0.04080905;
                } else {
                    var193 = -0.0029870819;
                }
            } else {
                var193 = -0.014609175;
            }
        } else {
            if (input[1] < 11.0) {
                if (input[4] < 25.0) {
                    var193 = -0.041065257;
                } else {
                    var193 = -0.004265992;
                }
            } else {
                if (input[3] < 24.0) {
                    var193 = 0.01640199;
                } else {
                    var193 = 0.0008503928;
                }
            }
        }
    }
    var var194;
    if (input[8] < 9.0) {
        if (input[3] < 24.0) {
            if (input[1] < 4.0) {
                if (input[3] < 16.0) {
                    var194 = 0.006570741;
                } else {
                    var194 = -0.040212017;
                }
            } else {
                if (input[1] < 13.0) {
                    var194 = 0.0088557005;
                } else {
                    var194 = 0.026627675;
                }
            }
        } else {
            if (input[0] < 67.0) {
                if (input[0] < 42.0) {
                    var194 = -0.030068895;
                } else {
                    var194 = 0.006814698;
                }
            } else {
                if (input[8] < 1.0) {
                    var194 = -0.005333969;
                } else {
                    var194 = 0.0010463743;
                }
            }
        }
    } else {
        if (input[0] < 64.0) {
            if (input[4] < 15.0) {
                var194 = 0.019523835;
            } else {
                if (input[7] < 12.0) {
                    var194 = -0.036658846;
                } else {
                    var194 = 0.0101596145;
                }
            }
        } else {
            if (input[3] < 26.0) {
                if (input[1] < 14.0) {
                    var194 = -0.03487957;
                } else {
                    var194 = -0.0029937667;
                }
            } else {
                if (input[0] < 85.0) {
                    var194 = 0.00086246757;
                } else {
                    var194 = -0.019125752;
                }
            }
        }
    }
    var var195;
    if (input[5] < 25.0) {
        if (input[4] < 23.0) {
            if (input[1] < 16.0) {
                if (input[4] < 10.0) {
                    var195 = 0.03714281;
                } else {
                    var195 = -0.007243526;
                }
            } else {
                if (input[0] < 86.0) {
                    var195 = 0.02407393;
                } else {
                    var195 = -0.008960913;
                }
            }
        } else {
            if (input[4] < 26.0) {
                if (input[4] < 25.0) {
                    var195 = -0.0024104998;
                } else {
                    var195 = -0.028154377;
                }
            } else {
                if (input[0] < 42.0) {
                    var195 = -0.04523487;
                } else {
                    var195 = 0.0005883864;
                }
            }
        }
    } else {
        if (input[0] < 60.0) {
            if (input[5] < 29.0) {
                if (input[0] < 51.0) {
                    var195 = 0.0013785101;
                } else {
                    var195 = 0.018542282;
                }
            } else {
                if (input[0] < 51.0) {
                    var195 = 0.0042383764;
                } else {
                    var195 = -0.0563845;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 26.0) {
                    var195 = 0.006323875;
                } else {
                    var195 = 0.038519766;
                }
            } else {
                var195 = -0.034841668;
            }
        }
    }
    var var196;
    if (input[4] < 27.0) {
        if (input[8] < 9.0) {
            if (input[0] < 63.0) {
                if (input[0] < 50.0) {
                    var196 = -0.012719275;
                } else {
                    var196 = 0.014394392;
                }
            } else {
                if (input[5] < 21.0) {
                    var196 = -0.00016086643;
                } else {
                    var196 = 0.024313817;
                }
            }
        } else {
            if (input[7] < 5.0) {
                if (input[0] < 84.0) {
                    var196 = -0.00037296722;
                } else {
                    var196 = -0.022401744;
                }
            } else {
                if (input[5] < 14.0) {
                    var196 = -0.016634976;
                } else {
                    var196 = -0.09516485;
                }
            }
        }
    } else {
        if (input[5] < 1.0) {
            if (input[7] < 4.0) {
                if (input[1] < 14.0) {
                    var196 = -0.013593733;
                } else {
                    var196 = -0.034855343;
                }
            } else {
                if (input[1] < 18.0) {
                    var196 = -0.02613914;
                } else {
                    var196 = 0.022487413;
                }
            }
        } else {
            if (input[5] < 14.0) {
                if (input[0] < 78.0) {
                    var196 = 0.0030252072;
                } else {
                    var196 = -0.025623322;
                }
            } else {
                if (input[6] < 5.0) {
                    var196 = 0.0031123143;
                } else {
                    var196 = -0.063875526;
                }
            }
        }
    }
    var var197;
    if (input[4] < 27.0) {
        if (input[4] < 11.0) {
            if (input[0] < 81.0) {
                var197 = 0.04762283;
            } else {
                if (input[4] < 9.0) {
                    var197 = 0.032830436;
                } else {
                    var197 = -0.005787982;
                }
            }
        } else {
            if (input[5] < 26.0) {
                if (input[2] < 2.0) {
                    var197 = 0.00270072;
                } else {
                    var197 = -0.0026885725;
                }
            } else {
                if (input[0] < 60.0) {
                    var197 = -0.022145936;
                } else {
                    var197 = 0.035116192;
                }
            }
        }
    } else {
        if (input[0] < 79.0) {
            if (input[4] < 29.0) {
                if (input[0] < 64.0) {
                    var197 = -0.01996114;
                } else {
                    var197 = 0.0009806028;
                }
            } else {
                if (input[5] < 6.0) {
                    var197 = -0.03171112;
                } else {
                    var197 = -0.004636972;
                }
            }
        } else {
            if (input[7] < 9.0) {
                if (input[5] < 13.0) {
                    var197 = -0.039993074;
                } else {
                    var197 = -0.000069913185;
                }
            } else {
                var197 = 0.019462017;
            }
        }
    }
    var var198;
    if (input[3] < 17.0) {
        if (input[1] < 4.0) {
            if (input[3] < 14.0) {
                var198 = 0.01887015;
            } else {
                var198 = -0.01136784;
            }
        } else {
            var198 = 0.04362401;
        }
    } else {
        if (input[2] < 2.0) {
            if (input[6] < 2.0) {
                if (input[9] < 9.0) {
                    var198 = 0.0058602295;
                } else {
                    var198 = 0.0706772;
                }
            } else {
                if (input[1] < 7.0) {
                    var198 = -0.04580147;
                } else {
                    var198 = -0.0013980654;
                }
            }
        } else {
            if (input[3] < 29.0) {
                if (input[5] < 26.0) {
                    var198 = -0.001602061;
                } else {
                    var198 = 0.027824406;
                }
            } else {
                if (input[5] < 1.0) {
                    var198 = -0.028719544;
                } else {
                    var198 = -0.0031209316;
                }
            }
        }
    }
    var var199;
    if (input[4] < 19.0) {
        if (input[1] < 12.0) {
            if (input[4] < 14.0) {
                if (input[5] < 1.0) {
                    var199 = -0.022274608;
                } else {
                    var199 = 0.031792685;
                }
            } else {
                if (input[1] < 7.0) {
                    var199 = -0.041853078;
                } else {
                    var199 = -0.010040847;
                }
            }
        } else {
            if (input[1] < 17.0) {
                if (input[6] < 1.0) {
                    var199 = -0.0032461917;
                } else {
                    var199 = 0.018980986;
                }
            } else {
                if (input[5] < 2.0) {
                    var199 = 0.040785607;
                } else {
                    var199 = 0.014542349;
                }
            }
        }
    } else {
        if (input[7] < 1.0) {
            if (input[5] < 1.0) {
                if (input[3] < 28.0) {
                    var199 = -0.0034330965;
                } else {
                    var199 = -0.02190636;
                }
            } else {
                if (input[3] < 25.0) {
                    var199 = 0.015193707;
                } else {
                    var199 = -0.0024053527;
                }
            }
        } else {
            if (input[2] < 2.0) {
                if (input[6] < 2.0) {
                    var199 = 0.0076101795;
                } else {
                    var199 = -0.00039265477;
                }
            } else {
                if (input[5] < 22.0) {
                    var199 = -0.0024526021;
                } else {
                    var199 = 0.024230963;
                }
            }
        }
    }
    var var200;
    var200 = sigmoid(var0 + var1 + var2 + var3 + var4 + var5 + var6 + var7 + var8 + var9 + var10 + var11 + var12 + var13 + var14 + var15 + var16 + var17 + var18 + var19 + var20 + var21 + var22 + var23 + var24 + var25 + var26 + var27 + var28 + var29 + var30 + var31 + var32 + var33 + var34 + var35 + var36 + var37 + var38 + var39 + var40 + var41 + var42 + var43 + var44 + var45 + var46 + var47 + var48 + var49 + var50 + var51 + var52 + var53 + var54 + var55 + var56 + var57 + var58 + var59 + var60 + var61 + var62 + var63 + var64 + var65 + var66 + var67 + var68 + var69 + var70 + var71 + var72 + var73 + var74 + var75 + var76 + var77 + var78 + var79 + var80 + var81 + var82 + var83 + var84 + var85 + var86 + var87 + var88 + var89 + var90 + var91 + var92 + var93 + var94 + var95 + var96 + var97 + var98 + var99 + var100 + var101 + var102 + var103 + var104 + var105 + var106 + var107 + var108 + var109 + var110 + var111 + var112 + var113 + var114 + var115 + var116 + var117 + var118 + var119 + var120 + var121 + var122 + var123 + var124 + var125 + var126 + var127 + var128 + var129 + var130 + var131 + var132 + var133 + var134 + var135 + var136 + var137 + var138 + var139 + var140 + var141 + var142 + var143 + var144 + var145 + var146 + var147 + var148 + var149 + var150 + var151 + var152 + var153 + var154 + var155 + var156 + var157 + var158 + var159 + var160 + var161 + var162 + var163 + var164 + var165 + var166 + var167 + var168 + var169 + var170 + var171 + var172 + var173 + var174 + var175 + var176 + var177 + var178 + var179 + var180 + var181 + var182 + var183 + var184 + var185 + var186 + var187 + var188 + var189 + var190 + var191 + var192 + var193 + var194 + var195 + var196 + var197 + var198 + var199);
    return [1.0 - var200, var200];
}
function sigmoid(x) {
    if (x < 0.0) {
        var z = Math.exp(x);
        return z / (1.0 + z);
    }
    return 1.0 / (1.0 + Math.exp(-x));
}
export const MODEL_FEATURES = [
  "NACCAGE",
  "EDUC",
  "NACCSEX",
  "NACCMMSE",
  "NACCMOCA",
  "FAQ_CLEAN",
  "NPI_COUNT",
  "NACCGDS",
  "NACCFAM",
  "DEP2YRS"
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
