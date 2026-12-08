/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// Tuned for AMD Ryzen 9 5900XT (16C/32T) + 128 GB RAM + NVIDIA RTX 3090 24 GB
// CLI flags (e.g. --gl=swangle, --hardware-acceleration=disable) override these when GPU is busy.
Config.setConcurrency(16);
Config.setChromiumOpenGlRenderer("angle");
Config.setHardwareAcceleration("if-possible");
