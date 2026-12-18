import type { CoffeeCompendiumBundle } from "../types";
import { coffeeBeans } from "./beansWorldAndChina";
import { coffeeBeverages, coffeeBrewMethods } from "./beveragesAndBrewing";
import { coffeeOrigins, coffeeProcesses, coffeeSpecies, coffeeVarietals } from "./botanyAndOrigins";
import { coffeeBrands } from "./brandsAndRoasters";
import {
  coffeeCityEcologies,
  coffeeEquipment,
  coffeeEspressoArchitectures,
  coffeeEspressoDiagnoses,
  coffeeEspressoWorkflowSteps,
  coffeeWaves,
} from "./equipmentAndEcology";

export const coffeeCompendium: CoffeeCompendiumBundle = {
  species: coffeeSpecies,
  varietals: coffeeVarietals,
  processes: coffeeProcesses,
  origins: coffeeOrigins,
  beans: coffeeBeans,
  beverages: coffeeBeverages,
  brewMethods: coffeeBrewMethods,
  equipment: coffeeEquipment,
  espressoArchitectures: coffeeEspressoArchitectures,
  espressoWorkflowSteps: coffeeEspressoWorkflowSteps,
  espressoDiagnoses: coffeeEspressoDiagnoses,
  brands: coffeeBrands,
  waves: coffeeWaves,
  cityEcologies: coffeeCityEcologies,
};

export {
  coffeeBeans,
  coffeeBeverages,
  coffeeBrands,
  coffeeBrewMethods,
  coffeeCityEcologies,
  coffeeEquipment,
  coffeeEspressoArchitectures,
  coffeeEspressoDiagnoses,
  coffeeEspressoWorkflowSteps,
  coffeeOrigins,
  coffeeProcesses,
  coffeeSpecies,
  coffeeVarietals,
  coffeeWaves,
};
