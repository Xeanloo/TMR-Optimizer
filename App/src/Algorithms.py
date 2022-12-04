## Environment Setting
import numpy as np
import matplotlib.pyplot as plt
from deap import base, tools, creator, algorithms
import random
import argparse

parser = argparse.ArgumentParser()
parser.add_argument('--data', type=str, default="")

config = parser.parse_args()
print(config.data)
# params = {
#     'font.family': 'serif',
#     'figure.dpi': 300,
#     'savefig.dpi': 300,
#     'font.size': 12,
#     'legend.fontsize': 'small'
# }
# plt.rcParams.update(params)

# -------------------
## problem definition
creator.create('FitnessMin', base.Fitness, weights=(-1.0,)) # the core problem
creator.create('Individual', list, fitness=creator.FitnessMin)
danbai_hl = [0.357, 0.334, 0.301,
             0.323,0.22,0.86,
             0.86,0.90,0.87,
             0.89,0.88,0.89,
             0.88, 0.85
             ]
MJ_NEL = [6.92,6.82,5.81,
          6.3,7.1,3.7,
          5.8,7.48,8.56,
          7.31, 8.39,7,
          8.32,25
          ]
XP = [78,183,158,
      150,260, 39,
      220,90,483,
      392, 106,200,
        145,0,
      ]
Staerke = [331, 21 ,0,
          0,0,0,
          0,0, 66,
          0,694,320,
640,0,
          ]
best = [0.21, 0 ,0,
        0,0,0,
        0,0, 0,
        0,0.40,0.25,
        0.15,0,
        ]
Zucker = [56, 83 ,10,
          15,10,0,
          20, 245,108,
          80,19,85,
40,0,
          ]
NDF = [368,386,558,
       454,166,811,
       353,0, 152,
       303,76,260,
       198,0,
       ]
price = [3.8, 4.8, 4.2,
         10,5.7,1.2,
         31.95,10, 16,
        16,15,21,
        12,0,
         ]
index_temp = [1,1,1,
              1,1,1,
              1,1,1,
              1,1,1,
              1,1]

## Individual Encoding - Binary Encoding
geneLength = int(len(price))
toolbox = base.Toolbox()
# toolbox.register('genBinary', random.randint, 0, 1)


toolbox.register('genBinary', random.randint, 0, 1000)





toolbox.register('individual', tools.initRepeat, creator.Individual,toolbox.genBinary, geneLength)

## evaluation function
# price = [3.8, 4.8, 4.2]
# danbai_hl = [0.35, 0.33, 0.3]
# MJ_NEL = [7,8,5]
# NDF = [370,380,560]
# XP = [80,180,150]
# Zucker = [60, 80 ,10]
# Staerke = [330, 20 ,5]
# best = [0.2, 0.4 ,0.1]
# index_temp = [1,1,0]




# valueList = [5, 10, 12]







def evaluate(ind):
    # price
    return (np.sum(np.asarray(price)*np.asarray(ind)))/float(sum(np.asarray(ind))),
toolbox.register('evaluate', evaluate)

## Apply punishment
def feasible(ind, W=40):
    '''Feasibility function to determine if satisfies the total pack weight constraint'''
    weightSum = np.sum(np.asarray(price)*np.asarray(ind))
    # total weight
    z_kg = np.sum(np.asarray(ind))
    # For the first constraint: TS Gehalt der TMR in %
    # First calculate the weight of the dry matter for each feed (using TS in % for each feed), add them all together, divide by the total weight of the three feeds and multiply by 100.
    # Because it is a percentage
    # [(5*35%+3*33%+7*30%)/(5+3+7)]*100 = [(1.75+0.99+2.1)/15]*100=32.3
    # Our range is 32-40, 32.3 is in the range, OK
    constraint1 = ((np.sum(np.asarray(danbai_hl) * np.asarray(ind)))/z_kg)*100

    # 2nd constraint: Energiedichte in MJ
    # NEL / kg
    # TM: 6 - 7 (energy density)
    # Weight of dry matter per feedstuff multiplied by MJ
    # NEL, all added together, divided by the total weight of dry matter
    # (1.75 * 7 + 0.99 * 8 + 2.1 * 5) / (1.75 + 0.99 + 2.1) = (12.25 + 7.92 + 10.5) / 4.84 = 6.34
    # Our range is 6 - 7, 6.34
    # Within the range, OK
    constraint2 = (np.sum(np.asarray(MJ_NEL, dtype='int64') * np.asarray(ind, dtype='int64')))/z_kg


    # The third constraint: pe NDF in % pro kg TM
    # 0.8 times (weight of dry matter of each feed multiplied by NDF, all summed, divided by 1000, divided by total weight of dry matter, multiplied by 100) times [(weight of dry matter of each feed multiplied by NDF, all summed, divided by 1000, divided by total weight of dry matter, multiplied by 100)
    # weight of dry matter of grundfutter feed multiplied by NDF, all summed, divided by 1000, divided by total weight of dry matter, multiplied by 100) divided by (weight of dry matter of each
    # weight of dry matter of grundfutter feed multiplied by NDF, all summed, divided by 1000, divided by total weight of dry matter, multiplied by 100) multiplied by 100] divided by 100
    # 0.8*[(1.75*370+0.99*380+2.1*560)/1000/4.84*100]*{[(1.75*370+0.99*380)/1000/4.84*100]/
    # [(1.75*370+0.99*380+2.1*560)/1000/4.84*100]*100}/100=0.8*[(647.5+376.2+1176)/
    # 1000/4.84*100]*{[(647.5+376.2)/1000/4.84*100]/45.45*100}/100=0.8*45.45*46.54/100=16.92
    # Our range is 28-36NDF, 16.92 is not in the range, not OK

    # Constraint 3 = 0.8*(np.sum(np.asarray(NDF) * np.asarray(ind))/1000/z_kg*100)*
    index_temp1  = [i for i, e in enumerate(index_temp) if e != 0]

    #select the grundfutter
    list_temp11 = np.asarray(NDF) * np.asarray(ind)
    grundfutter_list = [list_temp11[i]for i in index_temp1]

    #die gegebene Formel fehlt eine Klammer
    constraint3 = 0.8 * (np.sum(list_temp11) / 1000 / z_kg * 100) *(np.sum(grundfutter_list)/ 1000 / z_kg * 100) /(np.sum(list_temp11) / 1000 / z_kg * 100)
    constraint3 = 0.8*(np.sum(grundfutter_list)/ 1000 / z_kg * 100)





    # Fourth constraint: XP, Eiweiss in % pro kg TM


    # The weight of the dry matter of each feed multiplied by XP, all added together, divided by 1000 times the product of the total weight of dry matter, multiplied by 100
    # [(1.75*80+0.99*180+2.1*150)/(1000*4.84)]*100=[(140+178.2+315)/4840]*100=13.0
    # Our range is 13-15, 13.0 is in the range, OK
    constraint4 = (np.sum(np.asarray(XP, dtype='int64') * np.asarray(ind, dtype='int64')))/z_kg/10


    # Fifth constraint: Zucker in % pro kg TM (sugar)
    # The weight of dry matter of each feed multiplied by Zucker, all added together, divided by the product of 1000 times the total weight of dry matter, multiplied by 100
    # [(1.75*60+0.99*80+2.1*10)/(1000*4.84)]*100=[(105+79.2+21)/4840]*100=4.2
    # Our range is 2.5-5, 4.2 is in the range, OK
    constraint5 = (np.sum(np.asarray(Zucker, dtype='int64') * np.asarray(ind, dtype='int64')))/z_kg/10

    # Sixth constraint: Staerke in % pro kg TM (starch)
    # The weight of the dry matter of each feed multiplied by Staerke, all added together, divided by 1000 times the product of the total weight of the dry matter, multiplied by 100
    # [(1.75*330+0.99*20+2.1*5)/(1000*4.84)]*100=[(577.5+19.8+10.5)/4840]*100=12.6
    # Our range is 15-17, 12.6 is not in the range, not OK The constraint is not reasonable
    constraint6 = (np.sum(np.asarray(Staerke, dtype='int64') * np.asarray(ind, dtype='int64')))/z_kg/10
    # constraint6 = np.sum(np.multiply(Staerke,ind))/z_kg/10


    # Seventh constraint: best. staerke in %/kg TM
    # Best. Staerke in %best per feed (used to %best per feed) = Staerke * %best
    # A: 330*20%=66
    # B: 20*40%=8
    # C: 5*10%=0.5
    # The weight of the dry matter of each feed multiplied by best. Staerke, all added together, divided by 1000 times the product of the total weight of dry matter, multiplied by 100
    # [(1.75*66+0.99*8+2.1*0.5)/(1000*4.84)]*100=[(115.5+7.92+1.05)/4840]*100=2.6
    # Our range is 0-6, 2.6 is in the range, OK
    constraint7 = (np.sum(np.asarray(Staerke, dtype='int64') * np.asarray(ind, dtype='int64') * np.asarray(best)))/z_kg/10



    # First constraint: Zucker und Staerke in % pro kg TM
    # value of the fifth constraint Zucker in % pro kg TM (sugar) + value of the sixth constraint Staerke in % pro kg TM (starch)
    # 4.2 + 12.6 = 16.8
    # Our range is 0-20, 16.8 is in the range, OK
    constraint8 = constraint5 + constraint6


    # Ninth constraint: pansenverfuegbarer Anteil der Staerke in % : 0-78
    # The value of the sixth constraint Staerke in % pro kg TM (starch) minus the value of the seventh constraint best. staerke in %/kg TM, divided by the value of the sixth constraint
    # the value of the sixth constraint Staerke in % pro kg TM (starch), multiplied by 100
    # [(12.6-2.6)/12.6]*100=[10/12.6]*100=79.4
    # Our range is 0-78, 79.4 is out of range and not OK
    constraint9 = (constraint6 - constraint7)/constraint6 *100
    # Constraint range
    # if weightSum >= 40:
    if 35 <= constraint1 <= 40 \
            and 6 <= constraint2 <= 100 \
            and 0 <= constraint3 <= 36\
            and 13 <= constraint4 <= 15 \
            and 0 <= constraint5 <= 6 \
            and 0 <= constraint6 <= 22\
            and 0 <= constraint7 <= 6\
            and 0 <= constraint8 <= 26\
            and 0 <= constraint9 <= 78:
        return True
    return False
# Death punishment, when an individual does not satisfy the total weight constraint, set its individual fitness to -10
toolbox.decorate('evaluate', tools.DeltaPenalty(feasible, 100000))


## Registration Tools
toolbox.register('select', tools.selTournament, tournsize=2)
toolbox.register('mate', tools.cxTwoPoint)
toolbox.register('mutate', tools.mutFlipBit, indpb=0.5)

# Generate ethnic groups
popSize = 1000
toolbox.register('population', tools.initRepeat, list, toolbox.individual)
pop = toolbox.population(popSize)

# iterate data
stats = tools.Statistics(key=lambda ind:ind.fitness.values)
stats.register('max', np.max)
stats.register('avg', np.mean)
stats.register('std', np.std)
logbook = tools.Logbook()
logbook.header = ['gen', 'nevals'] + (stats.fields)

# -------------------
# Evaluate the initial ethnic group
invalid_ind = [ind for ind in pop if not ind.fitness.valid]
fitnesses = toolbox.map(toolbox.evaluate, invalid_ind)
for fitness, ind in zip(fitnesses, invalid_ind):
    ind.fitness.values = fitness

# Record data for generation 0
record = stats.compile(pop)
logbook.record(gen=0, nevals=len(invalid_ind),**record)

# Parameter setting
ngen = 200
cxpb = 0.8
mutpb = 0.2

# Genetic algorithm iterations
for gen in range(1, ngen+1):
    # Breeding selection
    offspring = toolbox.select(pop, popSize)
    offspring = [toolbox.clone(_) for _ in offspring]
    # crossing
    for ind1, ind2 in zip(offspring[::2], offspring[1::2]):
        if random.random()<cxpb:
            toolbox.mate(ind1, ind2)
            del ind1.fitness.values
            del ind2.fitness.values
    # Mutations
    for ind in offspring:
        if random.random()<mutpb:
            toolbox.mutate(ind)
            del ind.fitness.values
    # Evaluation of children
    invalid_ind = [ind for ind in offspring if not ind.fitness.valid]
    fitnesses = toolbox.map(toolbox.evaluate, invalid_ind)
    for fitness, ind in zip(fitnesses, invalid_ind):
        ind.fitness.values = fitness
    # Environment selection
    combindPop = pop + offspring
    pop = tools.selBest(combindPop, popSize)
    # recording
    record = stats.compile(pop)
    logbook.record(gen = gen, nevals = len(invalid_ind), **record)
print(logbook)
## result
bestInd = tools.selBest(pop,1)[0]
bestFit = bestInd.fitness.values[0]
# weightSum = np.sum(np.asarray(price)*np.asarray(bestInd))

z_kg = np.sum(np.asarray(bestInd))

# weightSum = (np.sum(np.asarray(danbai_hl) * np.asarray(bestInd))) / z_kg

print('Optimal solution: '+str(bestInd))


optimal_ratio = np.asarray(bestInd)/np.sum(np.asarray(bestInd))
print('The ratio of optimal solutions : '+str(optimal_ratio))
print('Optimal solution ratio prices : '+str(np.sum(np.asarray(optimal_ratio)*np.asarray(price))))
print('Comprehensive prices: '+str(bestFit))

price100 = np.sum(np.asarray(optimal_ratio)*np.asarray(price))
price = price100/100
print('Futterkosten pro Tier&Tag: '+str(bestFit))

z_wz = (np.sum(np.asarray(danbai_hl) * np.asarray(bestInd)))
price2 = price / z_wz
print('Futterkosten/kg TM=Futterkosten pro Tier&Tag/tm='+str(price2))





constraint1 = ((np.sum(np.asarray(danbai_hl) * np.asarray(bestInd))) / z_kg)*100
print('Constraint1: '+str(constraint1))

constraint2 = (np.sum(np.asarray(MJ_NEL) * np.asarray(bestInd))) / z_kg
print('Constraint2: '+str(constraint2))

index_temp1 = [i for i, e in enumerate(index_temp) if e != 0]
list_temp11 = np.asarray(NDF) * np.asarray(bestInd)
grundfutter_list = [list_temp11[i] for i in index_temp1]
constraint3 = 0.8 * (np.sum(grundfutter_list) / 1000 / z_kg * 100)
# constraint2 = (np.sum(np.asarray(MJ_NEL) * np.asarray(bestInd))) / z_kg
print('Constraint3: '+str(constraint3))


constraint4 = (np.sum(np.asarray(XP, dtype='int64') * np.asarray(bestInd, dtype='int64'))) / z_kg / 10
print('Constraint4: '+str(constraint4))


constraint5 = (np.sum(np.asarray(Zucker, dtype='int64') * np.asarray(bestInd, dtype='int64'))) / z_kg / 10
print('Constraint5: '+str(constraint5))

constraint6 = (np.sum(np.asarray(Staerke, dtype='int64') * np.asarray(bestInd, dtype='int64'))) / z_kg / 10
print('Constraint6: '+str(constraint6))


constraint7 = (np.sum(np.asarray(Staerke, dtype='int64') * np.asarray(bestInd, dtype='int64') * np.asarray(best))) / z_kg / 10
print('Constraint7: '+str(constraint7))

constraint8 = constraint5 + constraint6
print('Constraint8: '+str(constraint8))


constraint9 = (constraint6 - constraint7) / constraint6 * 100
print('Constraint9: '+str(constraint9))


##Visualize the iterative process
maxFit = logbook.select('max')
avgFit = logbook.select('avg')
plt.plot(maxFit, 'b-', label='Maximum Fitness')
plt.plot(avgFit, 'r-', label='Average Fitness')
plt.xlabel('# Gen')
plt.ylabel('Fitness')
plt.legend(loc='best')
plt.show()

## result
