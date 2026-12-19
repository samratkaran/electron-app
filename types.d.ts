type statictics = {
    cpuUsage: number;
    ramUsage: number;
    storageData: number;
};

type staticData = {
    totalStorage: number;
    cpuModel: string;
    totalMemoryGB: number;
};

type EventPayloadMapping = {
    statistics:statictics;
    getStaticData:staticData;
}

interface Window {
    electron: {
        subscribeStatic: (callback: (statictics: statictics) => void) => void;
        getStaticData: () => Promise<staticData>;
    };
}
