
## environment settings
import numpy as np
import matplotlib.pyplot as plt
from deap import base, tools, creator, algorithms
import random


import ast


class KandG_SiliaoSuanfa(object):
    def __init__(self,a,mode=1,yonghu_K_zhongliang=0, yonghu_G_zhongliang=1):

        self.mode = mode
        dict1_temp = check_data(a)

        self.danbai_hl = dict1_temp['tsInProzent']
        self.MJ_NEL =  dict1_temp['mjNEL']
        self.XP = dict1_temp['xp']
        self.Staerke = dict1_temp['staerke']
        self.best =dict1_temp['bestStaerke']
        self.Zucker = dict1_temp['zucker']
        self.NDF = dict1_temp['ndf']
        self.jiage = dict1_temp['euroProKG']
        self.index_temp =dict1_temp['istKraftFutter']


        self.yonghu_G_zhongliang = yonghu_G_zhongliang
        self.yonghu_K_zhongliang = yonghu_K_zhongliang









    def evaluate(self, ind):
        # price
        return (np.sum(np.asarray(self.jiage) * np.asarray(ind))) / float(sum(np.asarray(ind))),

    ## impose punishment
    def feasible(self, ind):
        # total weight
        z_kg = np.sum(np.asarray(ind))


        g_index_temp1 = [i for i, e in enumerate(self.index_temp) if e != True]
        K_index_temp1 = [i for i, e in enumerate(self.index_temp) if e == True]

        wuzhi_zong  = np.asarray(self.danbai_hl) * np.asarray(ind)
        g_wuzhi =  [wuzhi_zong[i] for i in g_index_temp1]
        K_wuzhi = [ind[i] for i in K_index_temp1]



        gk_wuzhi = (np.sum(g_wuzhi) + np.sum(K_wuzhi))

        yueshu1 = gk_wuzhi / z_kg * 100

        yueshu2 = (np.sum(np.asarray(self.MJ_NEL, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / gk_wuzhi

        yueshu3 = 0.8*(np.sum(np.asarray(self.NDF) * np.asarray(ind)* np.asarray(self.danbai_hl))/1000/gk_wuzhi*100)

        yueshu4 = ((np.sum(
            np.asarray(self.XP, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                               gk_wuzhi * 1000)) * 100

        yueshu5 = ((np.sum(
            np.asarray(self.Zucker, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                               gk_wuzhi * 1000)) * 100

        yueshu6 = ((np.sum(
            np.asarray(self.Staerke, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                               gk_wuzhi * 1000)) * 100


        yueshu7 = ((np.sum(
             np.asarray(ind, dtype='float64') * np.asarray(self.best) * np.asarray(self.danbai_hl) )) /  (gk_wuzhi*1000) ) * 100

        yueshu8 = yueshu5 + yueshu6

        yueshu9 = (yueshu6 - yueshu7) / yueshu6 * 100
        # Constraint scope

        aaa = np.sum(g_wuzhi)
        bbb = np.sum(K_wuzhi)


        # aaa = np.sum(g_wuzhi)


        # if weightSum >= 40:
        if 35 <= yueshu1 <= 40 \
                and 6 <= yueshu2 <= 100 \
                and 0 <= yueshu3 <= 36 \
                and 13 <= yueshu4 <= 15 \
                and 0 <= yueshu5 <= 6 \
                and 0 <= yueshu6 <= 22 \
                and 0 <= yueshu7 <= 6 \
                and 0 <= yueshu8 <= 26 \
                and 0 <= yueshu9 <= 78\
                and aaa == self.yonghu_G_zhongliang\
                and bbb == self.yonghu_K_zhongliang :
            return True
        return False
    # Death penalty, when the individual does not meet the total weight constraint, set its individual fitness to -10

    ## impose punishment
    def feasible1(self, ind):
        # total weight
        z_kg = np.sum(np.asarray(ind))


        g_index_temp1 = [i for i, e in enumerate(self.index_temp) if e != True]
        K_index_temp1 = [i for i, e in enumerate(self.index_temp) if e == True]

        wuzhi_zong  = np.asarray(self.danbai_hl) * np.asarray(ind)
        g_wuzhi =  [wuzhi_zong[i] for i in g_index_temp1]
        K_wuzhi = [ind[i] for i in K_index_temp1]



        gk_wuzhi = (np.sum(g_wuzhi) + np.sum(K_wuzhi))

        yueshu1 = gk_wuzhi / z_kg * 100

        yueshu2 = (np.sum(np.asarray(self.MJ_NEL, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / gk_wuzhi

        yueshu3 = 0.8*(np.sum(np.asarray(self.NDF) * np.asarray(ind)* np.asarray(self.danbai_hl))/1000/gk_wuzhi*100)

        yueshu4 = ((np.sum(
            np.asarray(self.XP, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                               gk_wuzhi * 1000)) * 100

        yueshu5 = ((np.sum(
            np.asarray(self.Zucker, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                               gk_wuzhi * 1000)) * 100

        yueshu6 = ((np.sum(
            np.asarray(self.Staerke, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                               gk_wuzhi * 1000)) * 100


        yueshu7 = ((np.sum(
             np.asarray(ind, dtype='float64') * np.asarray(self.best) * np.asarray(self.danbai_hl) )) /  (gk_wuzhi*1000) ) * 100

        yueshu8 = yueshu5 + yueshu6

        yueshu9 = (yueshu6 - yueshu7) / yueshu6 * 100
        # Constraint scope

        aaa = np.sum(g_wuzhi)
        bbb = np.sum(K_wuzhi)


        # aaa = np.sum(g_wuzhi)

        if 35 <= yueshu1 <= 40 \
                and 6.9 <= yueshu2 <= 100 \
                and 20 <= yueshu3 <= 100 \
                and 15.8 <= yueshu4 <= 17.25 \
                and 0 <= yueshu5 <= 6 \
                and 0 <= yueshu6 <= 22 \
                and 0 <= yueshu7 <= 6 \
                and 0 <= yueshu8 <= 26 \
                and 0 <= yueshu9 <= 78\
                and aaa == self.yonghu_G_zhongliang\
                and bbb == self.yonghu_K_zhongliang :
            return True
        return False
    # Death penalty, when the individual does not meet the total weight constraint, set its individual fitness to -10



    def run(self):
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
        creator.create('FitnessMin', base.Fitness, weights=(-1.0,)) 
        creator.create('Individual', list, fitness=creator.FitnessMin)

        ## Individual Encoding - Binary Encoding
        geneLength = int(len(self.jiage))
        toolbox = base.Toolbox()
        # toolbox.register('genBinary', random.randint, 0, 1)

        toolbox.register('genBinary', random.randint, 0, 1000)

        toolbox.register('individual', tools.initRepeat, creator.Individual, toolbox.genBinary, geneLength)

        toolbox.register('evaluate', self.evaluate)
        if self.mode ==1:
            toolbox.decorate('evaluate', tools.DeltaPenalty(self.feasible, 100000))
        elif self.mode ==0:
            toolbox.decorate('evaluate', tools.DeltaPenalty(self.feasible1, 100000))
        ## registration tool
        toolbox.register('select', tools.selTournament, tournsize=2)
        toolbox.register('mate', tools.cxTwoPoint)
        toolbox.register('mutate', tools.mutFlipBit, indpb=0.5)

        # Generation group
        popSize = 100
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
        # Evaluate the initial population
        invalid_ind = [ind for ind in pop if not ind.fitness.valid]
        fitnesses = toolbox.map(toolbox.evaluate, invalid_ind)
        for fitness, ind in zip(fitnesses, invalid_ind):
            ind.fitness.values = fitness

        # Record the data of generation 0
        record = stats.compile(pop)
        logbook.record(gen=0, nevals=len(invalid_ind),**record)

        # parameter settings
        ngen = 200
        cxpb = 0.8
        mutpb = 0.2
        # Genetic Algorithm Iteration
        for gen in range(1, ngen + 1):
            # breeding selection
            offspring = toolbox.select(pop, popSize)
            offspring = [toolbox.clone(_) for _ in offspring]
            # cross
            for ind1, ind2 in zip(offspring[::2], offspring[1::2]):
                if random.random() < cxpb:
                    toolbox.mate(ind1, ind2)
                    del ind1.fitness.values
                    del ind2.fitness.values
            # mutation
            for ind in offspring:
                if random.random() < mutpb:
                    toolbox.mutate(ind)
                    del ind.fitness.values
            # evaluate offspring
            invalid_ind = [ind for ind in offspring if not ind.fitness.valid]
            fitnesses = toolbox.map(toolbox.evaluate, invalid_ind)
            for fitness, ind in zip(fitnesses, invalid_ind):
                ind.fitness.values = fitness
            # environment selection
            combindPop = pop + offspring
            pop = tools.selBest(combindPop, popSize)
            # Record data
            record = stats.compile(pop)
            logbook.record(gen=gen, nevals=len(invalid_ind), **record)
        print(logbook)
        ## output result
        bestInd = tools.selBest(pop, 1)[0]
        bestFit = bestInd.fitness.values[0]
        # weightSum = np.sum(np.asarray(jiage)*np.asarray(bestInd))

        z_kg = np.sum(np.asarray(bestInd))

        # weightSum = (np.sum(np.asarray(danbai_hl) * np.asarray(bestInd))) / z_kg

        print('the best solution: ' + str(bestInd))

        zuiyoubili = np.asarray(bestInd) / np.sum(np.asarray(bestInd))
        print('the best radio: ' + str(zuiyoubili))
        print('the best radio price: ' + str(np.sum(np.asarray(zuiyoubili) * np.asarray(self.jiage))))
        print('price: ' + str(bestFit))

        # total weight
        z_kg = np.sum(np.asarray(ind))

        g_index_temp1 = [i for i, e in enumerate(self.index_temp) if e != True]
        K_index_temp1 = [i for i, e in enumerate(self.index_temp) if e == True]

        wuzhi_zong = np.asarray(self.danbai_hl) * np.asarray(ind)
        g_wuzhi = [wuzhi_zong[i] for i in g_index_temp1]
        K_wuzhi = [ind[i] for i in K_index_temp1]

        gk_wuzhi = (np.sum(g_wuzhi) + np.sum(K_wuzhi))

        yueshu1 = gk_wuzhi / z_kg * 100

        yueshu2 = (np.sum(np.asarray(self.MJ_NEL, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(
            self.danbai_hl))) / gk_wuzhi

        yueshu3 = 0.8 * (
                    np.sum(np.asarray(self.NDF) * np.asarray(ind) * np.asarray(self.danbai_hl)) / 1000 / gk_wuzhi * 100)

        yueshu4 = ((np.sum(
            np.asarray(self.XP, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                           gk_wuzhi * 1000)) * 100

        yueshu5 = ((np.sum(
            np.asarray(self.Zucker, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                           gk_wuzhi * 1000)) * 100

        yueshu6 = ((np.sum(
            np.asarray(self.Staerke, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                           gk_wuzhi * 1000)) * 100


        yueshu7 = ((np.sum(
            np.asarray(ind, dtype='float64') * np.asarray(self.best) * np.asarray(self.danbai_hl))) / (
                               gk_wuzhi * 1000)) * 100

        yueshu8 = yueshu5 + yueshu6

        yueshu9 = (yueshu6 - yueshu7) / yueshu6 * 100
        # Constraint scope

        aaa = np.sum(g_wuzhi)
        bbb = np.sum(K_wuzhi)


        F_TT  = np.sum(np.asarray(ind, dtype='float64') * np.asarray(self.jiage, dtype='float64'))
        F_TM = F_TT/ gk_wuzhi


        print('yueshu1'+str(yueshu1))
        print('yueshu2'+str(yueshu2))
        print('yueshu3'+str(yueshu3))
        print('yueshu4'+str(yueshu4))
        print('yueshu5'+str(yueshu5))
        print('yueshu6'+str(yueshu6))
        print('yueshu7'+str(yueshu7))
        print('yueshu8'+str(yueshu8))
        print('yueshu9'+str(yueshu9))
        print('F_TT: ' + str(F_TT))
        print('F_TM:' + str(F_TM))
        print(ind)



        return  [bestFit,zuiyoubili]



## only Grundfutter operation
class G_SiliaoSuanfa(object):
    def __init__(self, a,a3, mode=1, yonghu_K_zhongliang=0, yonghu_G_zhongliang=1):

        self.mode = mode
        dict1_temp = check_data(a)

        self.name1 = dict1_temp['name']
        self.danbai_hl = dict1_temp['tsInProzent']
        self.MJ_NEL = dict1_temp['mjNEL']
        self.XP = dict1_temp['xp']
        self.Staerke = dict1_temp['staerke']
        self.best = dict1_temp['bestStaerke']
        self.Zucker = dict1_temp['zucker']
        self.NDF = dict1_temp['ndf']
        self.jiage = dict1_temp['euroProKG']
        self.index_temp = dict1_temp['istKraftFutter']

        self.yonghu_G_zhongliang = yonghu_G_zhongliang
        self.yonghu_K_zhongliang = yonghu_K_zhongliang


        self.dict_1 = a3[0]

        self.tsMin =  self.dict_1['tsMin']
        self.tsMax =  self.dict_1['tsMax']
        self.mjMin =  self.dict_1['mjMin']
        self.mjMax =  self.dict_1['mjMax']
        self.xpMin =  self.dict_1['xpMin']
        self.xpMax =  self.dict_1['xpMax']
        self.stärkeMin =  self.dict_1['stärkeMin']
        self.stärkeMax =  self.dict_1['stärkeMax']
        self.bestStärkeMin =  self.dict_1['bestStärkeMin']
        self.bestStärkeMax =  self.dict_1['bestStärkeMax']
        self.zuckerMin =  self.dict_1['zuckerMin']
        self.zuckerMax =  self.dict_1['zuckerMax']
        self.ndfMin =  self.dict_1['ndfMin']
        self.ndfMax =  self.dict_1['ndfMax']
        self.pansenMin =  self.dict_1['pansenMin']
        self.pansenMax =  self.dict_1['pansenMax']
        self.zuckerStärkeMin =  self.dict_1['zuckerStärkeMin']
        self.zuckerStärkeMax =  self.dict_1['zuckerStärkeMax']






    def evaluate(self, ind):
        g_wuzhi = (np.sum(np.asarray(self.danbai_hl) * np.asarray(ind)))
        # price
        return (np.sum(np.asarray(self.jiage) * np.asarray(ind)))/g_wuzhi * 100,

    ## impose punishment
    def feasible(self, ind):

        # total weight
        z_kg = np.sum(np.asarray(ind))

        # trockenmasse
        g_wuzhi = (np.sum(np.asarray(self.danbai_hl) * np.asarray(ind)))

        yueshu1 = ((np.sum(np.asarray(self.danbai_hl) * np.asarray(ind))) / z_kg)

        yueshu2 = (np.sum(np.asarray(self.MJ_NEL, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(
            self.danbai_hl))) / g_wuzhi

        yueshu3 = 0.8 * (
                    np.sum(np.asarray(self.NDF) * np.asarray(ind) * np.asarray(self.danbai_hl)) / 1000 / g_wuzhi * 100)

        yueshu4 = ((np.sum(
            np.asarray(self.XP, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                               g_wuzhi * 1000)) * 100

        yueshu5 = ((np.sum(
            np.asarray(self.Zucker, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                               g_wuzhi * 1000)) * 100

        yueshu6 = ((np.sum(
            np.asarray(self.Staerke, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                               g_wuzhi * 1000)) * 100

        yueshu7 = ((np.sum(
            np.asarray(ind, dtype='float64') * np.asarray(self.best) * np.asarray(self.danbai_hl))) / (
                               g_wuzhi * 1000)) * 100

        yueshu8 = yueshu5 + yueshu6

        yueshu9 = (yueshu6 - yueshu7) / yueshu6 * 100


        if self.tsMin <= yueshu1 <= self.tsMax \
                and self.mjMin <= yueshu2 <= self.mjMax \
                and self.xpMin <= yueshu4 <= self.xpMax \
                and self.stärkeMin <= yueshu6 <= self.stärkeMax \
                and self.bestStärkeMin <= yueshu7 <= self.bestStärkeMax \
                and self.zuckerMin <= yueshu5 <= self.zuckerMax \
                and self.ndfMin <= yueshu3 <= self.ndfMax \
                and self.pansenMin <= yueshu9 <= self.pansenMax \
                and self.zuckerStärkeMin <= yueshu8 <= self.zuckerStärkeMax:
            return True
        return False
    # Death penalty, when the individual does not meet the total weight constraint, set its individual fitness to -10

    ## impose punishment
    def feasible1(self, ind):

        # total weight
        z_kg = np.sum(np.asarray(ind))

        # trockenmasse
        g_wuzhi = (np.sum(np.asarray(self.danbai_hl) * np.asarray(ind)))

        yueshu1 = (np.sum(np.asarray(self.danbai_hl) * np.asarray(ind))) / z_kg

        yueshu2 = (np.sum(np.asarray(self.MJ_NEL, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(
            self.danbai_hl))) / g_wuzhi

        yueshu3 = 0.8 * (
                np.sum(np.asarray(self.NDF) * np.asarray(ind) * np.asarray(self.danbai_hl)) / 1000 / g_wuzhi * 100)

        yueshu4 = ((np.sum(
            np.asarray(self.XP, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                           g_wuzhi * 1000)) * 100

        yueshu5 = ((np.sum(
            np.asarray(self.Zucker, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                           g_wuzhi * 1000)) * 100

        yueshu6 = ((np.sum(
            np.asarray(self.Staerke, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                           g_wuzhi * 1000)) * 100

        yueshu7 = ((np.sum(
            np.asarray(ind, dtype='float64') * np.asarray(self.best) * np.asarray(self.danbai_hl))) / (
                           g_wuzhi * 1000)) * 100

        yueshu8 = yueshu5 + yueshu6

        yueshu9 = (yueshu6 - yueshu7) / yueshu6 * 100


        if self.tsMin <= yueshu1 <= self.tsMax \
                and self.mjMin <= yueshu2 <= self.mjMax \
                and self.xpMin <= yueshu4 <= self.xpMax \
                and self.stärkeMin <= yueshu6 <= self.stärkeMax \
                and self.bestStärkeMin <= yueshu7 <= self.bestStärkeMax \
                and self.zuckerMin <= yueshu5 <= self.zuckerMax \
                and self.ndfMin <= yueshu3 <= self.ndfMax \
                and self.pansenMin <= yueshu9 <= self.pansenMax \
                and self.zuckerStärkeMin <= yueshu8 <= self.zuckerStärkeMax:
            return True
        return False

    # Death penalty, when the individual does not meet the total weight constraint, set its individual fitness to -10

    def run(self):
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
        creator.create('FitnessMin', base.Fitness, weights=(-1.0,))  # biggest problem
        creator.create('Individual', list, fitness=creator.FitnessMin)

        ## Individual Encoding - Binary Encoding
        geneLength = int(len(self.jiage))
        toolbox = base.Toolbox()
        # toolbox.register('genBinary', random.randint, 0, 1)

        toolbox.register('genBinary', random.randint, 0, 1000)

        toolbox.register('individual', tools.initRepeat, creator.Individual, toolbox.genBinary, geneLength)

        ## evaluation function
        # jiage = [3.8, 4.8, 4.2]
        # danbai_hl = [0.35, 0.33, 0.3]
        # MJ_NEL = [7,8,5]
        # NDF = [370,380,560]
        # XP = [80,180,150]
        # Zucker = [60, 80 ,10]
        # Starke = [330, 20 ,5]
        # best = [0.2, 0.4 ,0.1]
        # index_temp = [1,1,0]

        # valueList = [5, 10, 12]
        toolbox.register('evaluate', self.evaluate)
        if self.mode == 1:
            toolbox.decorate('evaluate', tools.DeltaPenalty(self.feasible, 100000))
        elif self.mode == 0:
            toolbox.decorate('evaluate', tools.DeltaPenalty(self.feasible1, 100000))
        ## registration tool
        toolbox.register('select', tools.selTournament, tournsize=2)
        toolbox.register('mate', tools.cxTwoPoint)
        toolbox.register('mutate', tools.mutFlipBit, indpb=0.5)

        # Generation group
        popSize = 7500
        toolbox.register('population', tools.initRepeat, list, toolbox.individual)
        pop = toolbox.population(popSize)

        # iterate data
        stats = tools.Statistics(key=lambda ind: ind.fitness.values)
        stats.register('max', np.max)
        stats.register('avg', np.mean)
        stats.register('std', np.std)
        logbook = tools.Logbook()
        logbook.header = ['gen', 'nevals'] + (stats.fields)

        # -------------------
        # Evaluate the initial population
        invalid_ind = [ind for ind in pop if not ind.fitness.valid]
        fitnesses = toolbox.map(toolbox.evaluate, invalid_ind)
        for fitness, ind in zip(fitnesses, invalid_ind):
            ind.fitness.values = fitness

        # Record the data of generation 0
        record = stats.compile(pop)
        logbook.record(gen=0, nevals=len(invalid_ind), **record)

        # parameter settings
        ngen = 100
        cxpb = 0.8
        mutpb = 0.2
        # Genetic Algorithm Iteration
        for gen in range(1, ngen + 1):
            # breeding selection
            offspring = toolbox.select(pop, popSize)
            offspring = [toolbox.clone(_) for _ in offspring]
            # cross
            for ind1, ind2 in zip(offspring[::2], offspring[1::2]):
                if random.random() < cxpb:
                    toolbox.mate(ind1, ind2)
                    del ind1.fitness.values
                    del ind2.fitness.values
            # mutation
            for ind in offspring:
                if random.random() < mutpb:
                    toolbox.mutate(ind)
                    del ind.fitness.values
            # evaluate offspring
            invalid_ind = [ind for ind in offspring if not ind.fitness.valid]
            fitnesses = toolbox.map(toolbox.evaluate, invalid_ind)
            for fitness, ind in zip(fitnesses, invalid_ind):
                ind.fitness.values = fitness
            # environment selection
            combindPop = pop + offspring
            pop = tools.selBest(combindPop, popSize)
            # Record data
            record = stats.compile(pop)
            logbook.record(gen=gen, nevals=len(invalid_ind), **record)
        # print(logbook)
        ## output result
        bestInd = tools.selBest(pop, 1)[0]
        bestFit = bestInd.fitness.values[0]
        # weightSum = np.sum(np.asarray(jiage)*np.asarray(bestInd))

        z_kg = np.sum(np.asarray(bestInd))

        # weightSum = (np.sum(np.asarray(danbai_hl) * np.asarray(bestInd))) / z_kg

        # the optimal ratio
        zuiyoubili = np.asarray(bestInd) / np.sum(np.asarray(bestInd))
    
    

        g_wuzhi_bilie = np.sum(np.asarray(zuiyoubili) * np.asarray(self.danbai_hl))
    

        G_KG = self.yonghu_G_zhongliang / (g_wuzhi_bilie/100)
    

        ind = bestInd
        # total weight
        z_kg = np.sum(np.asarray(ind))

        # trockenmasse
        g_wuzhi = (np.sum(np.asarray(self.danbai_hl) * np.asarray(ind)))

        yueshu1 = ((np.sum(np.asarray(self.danbai_hl) * np.asarray(ind))) / z_kg)

        yueshu2 = (np.sum(np.asarray(self.MJ_NEL, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(
            self.danbai_hl))) / g_wuzhi

        yueshu3 = 0.8 * (
                np.sum(np.asarray(self.NDF) * np.asarray(ind) * np.asarray(self.danbai_hl)) / 1000 / g_wuzhi * 100)

        yueshu4 = ((np.sum(
            np.asarray(self.XP, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                           g_wuzhi * 1000)) * 100

        yueshu5 = ((np.sum(
            np.asarray(self.Zucker, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                           g_wuzhi * 1000)) * 100

        yueshu6 = ((np.sum(
            np.asarray(self.Staerke, dtype='float64') * np.asarray(ind, dtype='float64') * np.asarray(self.danbai_hl))) / (
                           g_wuzhi * 1000)) * 100

        yueshu7 = ((np.sum(
            np.asarray(ind, dtype='float64') * np.asarray(self.best) * np.asarray(self.danbai_hl))) / (
                           g_wuzhi * 1000)) * 100

        yueshu8 = yueshu5 + yueshu6

        yueshu9 = (yueshu6 - yueshu7) / yueshu6 * 100

        # F_TT = np.sum(np.asarray(ind, dtype='float64') * np.asarray(self.jiage, dtype='float64'))



        F_TT = np.sum(np.asarray(zuiyoubili * G_KG, dtype='float64') * np.asarray(self.jiage, dtype='float64'))
        F_TM = F_TT / self.yonghu_G_zhongliang






        # print('GGGGGGG')
        # print('yueshu1:'+str(yueshu1))
        # print('yueshu2:'+str(yueshu2))
        # print('yueshu3:'+str(yueshu3))
        # print('yueshu4:'+str(yueshu4))
        # print('yueshu5:'+str(yueshu5))
        # print('yueshu6:'+str(yueshu6))
        # print('yueshu7:'+str(yueshu7))
        # print('yueshu8:'+str(yueshu8))
        # print('yueshu9:'+str(yueshu9))
        # print('F_TT: ' + str(F_TT))
        # print('F_TM:' + str(F_TM))

        zuizhongjieguo = list(map(list, zip(self.name1,list(zuiyoubili * G_KG)))) + [
            ['constraint1',yueshu1],
            ['constraint2',yueshu2],
            ['constraint3',yueshu3],
            ['constraint4',yueshu4],
            ['constraint5',yueshu5],
            ['constraint6',yueshu6],
            ['constraint7',yueshu7],
            ['constraint8',yueshu8],
            ['constraint9',yueshu9],
            ['F_TT',F_TT],
            ['F_TM',F_TM],
            ['prompt',str(bestFit)],

        ]

        print('=== Results ===')
        print(zuizhongjieguo)
        # print(ind)
        with open('Result.txt', mode='w',encoding='utf-8') as f:
            f.write(str(zuizhongjieguo))

        return [bestFit, zuiyoubili]


def check_data(a):
    name = []
    xp = []
    ndf = []
    tsInProzent = []
    mjNEL = []
    staerke = []
    zucker = []
    euroProKG = []
    bestStaerke = []
    istKraftFutter = []


    for i in a:
        name.append(i['name'])
        tsInProzent.append(i['tsInProzent'])
        mjNEL.append(i['mjNEL'])
        xp.append(i['xp'])
        staerke.append(i['staerke'])
        zucker.append(i['zucker'])
        ndf.append(i['ndf'])
        euroProKG.append(i['euroProKG'])
        bestStaerke.append(i['bestStaerke'])
        istKraftFutter.append(i['istKraftFutter'])




    return {'name':name,'tsInProzent':tsInProzent,'mjNEL':mjNEL,
            'xp': xp, 'staerke': staerke, 'zucker': zucker,
            'ndf': ndf, 'euroProKG': euroProKG, 'bestStaerke': bestStaerke,
            'istKraftFutter': istKraftFutter,
            }


def zuijialist_to_dict(list_1):
    temp_list = []
    for i in list_1:
        if isinstance(i,list):

            temp_dict = {}
            for j in i:
                temp_dict[j[0]] = j[1]
                # print(j)
            # print(temp_dict)

            temp_list.append(temp_dict)

    return  temp_list
def run_99(a):
    # check_data(a)

    Grundfutter_if  = a[:4]
    list_1 = a[4:-1]
    list_2 = a[-1:]
    # print(Grundfutter_if)
    # if Grundfutter_if:
    temp_list1 = zuijialist_to_dict(list_1)
    temp_list2 = zuijialist_to_dict(list_2)

    return [Grundfutter_if,temp_list1,temp_list2]


def open_def(file_name):
    '''
    打开文件路径
    :param a:
    :return:
    '''
    with open(file_name, mode='r', encoding='utf-8') as f:
        a = f.read()
        # print(a)

        a1 = a.replace('true', 'True')
        a1 = a1.replace('false', 'False')
        # print(a1)
        fa = ast.literal_eval(a1)
        # print(fa)
        # print(type(fa))

    a99 = fa
    # run(a99)

    return run_99(a99)

def run(file_name):
    # print()
    a = open_def(file_name)

    a1 = a[0]
    a2 = a[1]
    a3 = a[2]
    yonghuGwuzhi = int(a1[2])




    isK_list = []
    notisK_list = []
    for item in a2:
        if item['istKraftFutter']  :
            isK_list.append(item)
        else:
            if item['checked']:
                notisK_list.append(item)
            else:
                # print('1')
                pass
    if len(notisK_list) <=0:
        print('no Grundfutter')
        return
        # print(len(notisK_list))
    zong_list = a2
    # print(isK_list)
    # print(notisK_list)

    # print(zong_list)

    # if a1[0]:
    #     mode = 1
    # else:
    #     mode = 0
    #

#     Whether to only deal with G

    # if a1[1]:

    a1 = G_SiliaoSuanfa(notisK_list,a3,1,1,yonghuGwuzhi)
    b = a1.run()

    # else:
    #
    #     a1 = KandG_SiliaoSuanfa(zong_list,mode,1,2)
    #     b = a1.run()



if __name__ == '__main__':
    #a = r'F:\python_project_all\test\test.txt'


    import argparse
    
    parser = argparse.ArgumentParser()
    parser.add_argument('--data', type=str, default="")
    
    config = parser.parse_args()
    
    a = config.data

    run(a)