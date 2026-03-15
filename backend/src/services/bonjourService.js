const { Bonjour } = require('bonjour-service');

const bonjour = new Bonjour();
let currentService = null;
let browser = null;

const publishService = (name, port) => {
    if (browser) browser.stop();
    if (currentService) currentService.stop();

    currentService = bonjour.publish({
        name,
        type: 'fileshare',
        port,
    });
    return currentService;
};

const findPeers = (onPeerFound) => {
    if (currentService) currentService.stop();
    if (browser) browser.stop();

    browser = bonjour.find({ type: 'fileshare' });

    browser.on('up', (service) => {
        const ipv4 = service.addresses?.find(ip => ip.includes('.')) || service.addresses?.[0];
        if (ipv4) {
            onPeerFound({
                name: service.name,
                ip: ipv4,
                port: service.port,
            });
        }
    });
};

const stopAll = () => {
    if (browser) browser.stop();
    if (currentService) currentService.stop();
};

module.exports = {
    publishService,
    findPeers,
    stopAll
};
