module.exports = {
    apps: [
        {
            name: "beacon",
            script: "node",
            args: "--run start-server",
            interpreter: "none",
            cwd: __dirname,
        },
    ],
};
