const promiseButton = document.getElementById('promiseButton');
const promiseMessage = document.getElementById('promiseMessage');
const addIron = document.getElementById('addIron');
const addWood = document.getElementById('addWood');
const addStone = document.getElementById('addStone');

const addIronCounter = document.getElementById('addIronCounterValue');
const addWoodCounter = document.getElementById('addWoodCounterValue');
const addStoneCounter = document.getElementById('addStoneCounterValue');

const inventoryModal = document.getElementById('inventoryModal');

const craftPickaxe = document.getElementById('craftPickaxe');
const craftMessage = document.getElementById('craftMessage');

const progressBar = document.querySelector('.loaderOuter');
let progress = 0;

let ironCount = 0;
let woodCount = 0;
let stoneCount = 0;

const ironPickaxe = {
  craftingTime: 2000,
  requiredItems: {
    iron: 3,
    wood: 2,
  },
};

function job() {
  return new Promise((resolve) => {
    const timeOut = setTimeout(() => {
      // eslint-disable-next-line no-console
      console.log('Работа сделана');
      promiseMessage.textContent = 'работа сделана';
      resolve();
      clearTimeout(timeOut);
    }, 2000);
  });
}

function craft() {
  // Добавить try catch
  const promise = new Promise((resolve, reject) => {
    try {
      craftPickaxe.disabled = true;
      const chance = Math.random();
      const timeOut = setTimeout(() => {
        if (chance > 0.5) {
          craftMessage.textContent = 'Предмет успешно скрафчен!';
          resolve('Предмет успешно скрафчен!');
        } else {
          craftMessage.textContent = 'Предмет не удалось скрафтить :(';
          reject(new Error('Предмет не удалось скрафтить!'));
        }
        clearTimeout(timeOut);
      }, 2000);
      setTimeout(() => {
        craftPickaxe.disabled = false;
      }, 2000);
      return promise;
    } catch (error) {
      return new Error('Ошибка', error);
    }
  });
}

function craftPickaxeProcess() {
  if (
    ironCount < ironPickaxe.requiredItems.iron ||
    woodCount < ironPickaxe.requiredItems.wood
  ) {
    craftMessage.textContent = 'Не достаточно ресурсов!';
    return new Error('Предмет не удалось скрафтить!');
  } else {
    ironCount -= 3;
    addIronCounter.textContent = ironCount;
    woodCount -= 2;
    addWoodCounter.textContent = woodCount;
    return craft();
  }
}

function loader() {
  progress = 0;
  updateLoader();

  function updateLoader() {
    if (progress < 100) {
      progress += 1;
      progressBar.style.width = `${progress}%`;
      setTimeout(updateLoader, 20);
    } else {
      setTimeout(() => {
        progressBar.style.width = '0%';
        progress = 0;
      }, 1000);
    }
  }
}

promiseButton.addEventListener('click', job);

addIron.addEventListener('click', () => {
  ironCount += 1;
  addIronCounter.textContent = ironCount;
});

addWood.addEventListener('click', () => {
  woodCount += 1;
  addWoodCounter.textContent = woodCount;
});
addStone.addEventListener('click', () => {
  stoneCount += 1;
  addStoneCounter.textContent = stoneCount;
});

inventoryModal.addEventListener('click', (event) => {
  if (event.target === inventoryModal) {
    window['inventoryModal'].close();
  }
});

craftPickaxe.addEventListener('click', (event) => {
  if (
    ironCount >= ironPickaxe.requiredItems.iron &&
    woodCount >= ironPickaxe.requiredItems.wood
  ) {
    loader(event);
  }
  craftPickaxeProcess(event);
});
