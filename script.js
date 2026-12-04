<!DOCTYPE html>
<html class="staticrypt-html">

<head>
    <meta charset="utf-8" />
    <title>Protected Page</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />

    <!-- do not cache this page -->
    <meta http-equiv="cache-control" content="max-age=0" />
    <meta http-equiv="cache-control" content="no-cache" />
    <meta http-equiv="expires" content="0" />
    <meta http-equiv="expires" content="Tue, 01 Jan 1980 1:00:00 GMT" />
    <meta http-equiv="pragma" content="no-cache" />

    <style>
        .staticrypt-hr {
            margin-top: 20px;
            margin-bottom: 20px;
            border: 0;
            border-top: 1px solid #eee;
        }

        .staticrypt-page {
            width: 360px;
            padding: 8% 0 0;
            margin: auto;
            box-sizing: border-box;
        }

        .staticrypt-form {
            position: relative;
            z-index: 1;
            background: #ffffff;
            max-width: 360px;
            margin: 0 auto 100px;
            padding: 45px;
            text-align: center;
            box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.2), 0 5px 5px 0 rgba(0, 0, 0, 0.24);
        }

        .staticrypt-form input[type="password"],
        input[type="text"] {
            background: inherit;
            border: 0;
            box-sizing: border-box;
            /* This ensures padding is included in the total width */
            font-size: 14px;
            outline: 0;
            padding: 15px 30px 15px 15px;
            /* Adjust the padding to ensure there is space for the icon */
            width: 100%;
        }

        .staticrypt-password-container {
            position: relative;
            outline: 0;
            background: #f2f2f2;
            width: 100%;
            border: 0;
            margin: 0 0 15px;
            box-sizing: border-box;
        }

        .staticrypt-toggle-password-visibility {
            cursor: pointer;
            height: 20px;
            opacity: 60%;
            padding: 13px;
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            width: 20px;
        }

        .staticrypt-form .staticrypt-decrypt-button {
            text-transform: uppercase;
            outline: 0;
            background: #4CAF50;
            width: 100%;
            border: 0;
            padding: 15px;
            color: #ffffff;
            font-size: 14px;
            cursor: pointer;
        }

        .staticrypt-form .staticrypt-decrypt-button:hover,
        .staticrypt-form .staticrypt-decrypt-button:active,
        .staticrypt-form .staticrypt-decrypt-button:focus {
            background: #4CAF50;
            filter: brightness(92%);
        }

        .staticrypt-html {
            height: 100%;
        }

        .staticrypt-body {
            height: 100%;
            margin: 0;
        }

        .staticrypt-content {
            height: 100%;
            margin-bottom: 1em;
            background: #76B852;
            font-family: "Arial", sans-serif;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        .staticrypt-instructions {
            margin-top: -1em;
            margin-bottom: 1em;
        }

        .staticrypt-title {
            font-size: 1.5em;
        }

        label.staticrypt-remember {
            display: flex;
            align-items: center;
            margin-bottom: 1em;
        }

        .staticrypt-remember input[type="checkbox"] {
            transform: scale(1.5);
            margin-right: 1em;
        }

        .hidden {
            display: none !important;
        }

        .staticrypt-spinner-container {
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .staticrypt-spinner {
            display: inline-block;
            width: 2rem;
            height: 2rem;
            vertical-align: text-bottom;
            border: 0.25em solid gray;
            border-right-color: transparent;
            border-radius: 50%;
            -webkit-animation: spinner-border 0.75s linear infinite;
            animation: spinner-border 0.75s linear infinite;
            animation-duration: 0.75s;
            animation-timing-function: linear;
            animation-delay: 0s;
            animation-iteration-count: infinite;
            animation-direction: normal;
            animation-fill-mode: none;
            animation-play-state: running;
            animation-name: spinner-border;
        }

        @keyframes spinner-border {
            100% {
                transform: rotate(360deg);
            }
        }

        @media screen and (-webkit-min-device-pixel-ratio: 0) {

            .staticrypt-form input[type="password"],
            input[type="text"] {
                font-size: 16px;
            }
        }
    </style>
</head>

<body class="staticrypt-body">
    <div id="staticrypt_loading" class="staticrypt-spinner-container">
        <div class="staticrypt-spinner"></div>
    </div>

    <div id="staticrypt_content" class="staticrypt-content hidden">
        <div class="staticrypt-page">
            <div class="staticrypt-form">
                <div class="staticrypt-instructions">
                    <p class="staticrypt-title">Protected Page</p>
                    <p></p>
                </div>

                <hr class="staticrypt-hr" />

                <form id="staticrypt-form" action="#" method="post">
                    <div class="staticrypt-password-container">
                        <input id="staticrypt-password" type="password" name="password" placeholder="Password"
                            autofocus />

                        <img class="staticrypt-toggle-password-visibility" alt="template_toggle_show"
                            title="template_toggle_show"
                            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNTEyIj48IS0tIUZvbnQgQXdlc29tZSBGcmVlIDYuNS4yIGJ5IEBmb250YXdlc29tZSAtIGh0dHBzOi8vZm9udGF3ZXNvbWUuY29tIExpY2Vuc2UgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbS9saWNlbnNlL2ZyZWUgQ29weXJpZ2h0IDIwMjQgRm9udGljb25zLCBJbmMuLS0+PHBhdGggZD0iTTM4LjggNS4xQzI4LjQtMy4xIDEzLjMtMS4yIDUuMSA5LjJTLTEuMiAzNC43IDkuMiA0Mi45bDU5MiA0NjRjMTAuNCA4LjIgMjUuNSA2LjMgMzMuNy00LjFzNi4zLTI1LjUtNC4xLTMzLjdMNTI1LjYgMzg2LjdjMzkuNi00MC42IDY2LjQtODYuMSA3OS45LTExOC40YzMuMy03LjkgMy4zLTE2LjcgMC0yNC42Yy0xNC45LTM1LjctNDYuMi04Ny43LTkzLTEzMS4xQzQ2NS41IDY4LjggNDAwLjggMzIgMzIwIDMyYy02OC4yIDAtMTI1IDI2LjMtMTY5LjMgNjAuOEwzOC44IDUuMXpNMjIzLjEgMTQ5LjVDMjQ4LjYgMTI2LjIgMjgyLjcgMTEyIDMyMCAxMTJjNzkuNSAwIDE0NCA2NC41IDE0NCAxNDRjMCAyNC45LTYuMyA0OC4zLTE3LjQgNjguN0w0MDggMjk0LjVjOC40LTE5LjMgMTAuNi00MS40IDQuOC02My4zYy0xMS4xLTQxLjUtNDcuOC02OS40LTg4LjYtNzEuMWMtNS44LS4yLTkuMiA2LjEtNy40IDExLjdjMi4xIDYuNCAzLjMgMTMuMiAzLjMgMjAuM2MwIDEwLjItMi40IDE5LjgtNi42IDI4LjNsLTkwLjMtNzAuOHpNMzczIDM4OS45Yy0xNi40IDYuNS0zNC4zIDEwLjEtNTMgMTAuMWMtNzkuNSAwLTE0NC02NC41LTE0NC0xNDRjMC02LjkgLjUtMTMuNiAxLjQtMjAuMkw4My4xIDE2MS41QzYwLjMgMTkxLjIgNDQgMjIwLjggMzQuNSAyNDMuN2MtMy4zIDcuOS0zLjMgMTYuNyAwIDI0LjZjMTQuOSAzNS43IDQ2LjIgODcuNyA5MyAxMzEuMUMxNzQuNSA0NDMuMiAyMzkuMiA0ODAgMzIwIDQ4MGM0Ny44IDAgODkuOS0xMi45IDEyNi4yLTMyLjVMMzczIDM4OS45eiIvPjwvc3ZnPg==" />
                    </div>

                    <label id="staticrypt-remember-label" class="staticrypt-remember hidden">
                        <input id="staticrypt-remember" type="checkbox" name="remember" />
                        Remember me
                    </label>

                    <input type="submit" class="staticrypt-decrypt-button" value="DECRYPT" />
                </form>
            </div>
        </div>
    </div>

    <script>
        // these variables will be filled when generating the file - the template format is 'variable_name'
        const staticryptInitiator =
            ((function () {
                const exports = {};
                const cryptoEngine = ((function () {
                    const exports = {};
                    const { subtle } = crypto;

                    const IV_BITS = 16 * 8;
                    const HEX_BITS = 4;
                    const ENCRYPTION_ALGO = "AES-CBC";

                    /**
                     * Translates between utf8 encoded hexadecimal strings
                     * and Uint8Array bytes.
                     */
                    const HexEncoder = {
                        /**
                         * hex string -> bytes
                         * @param {string} hexString
                         * @returns {Uint8Array}
                         */
                        parse: function (hexString) {
                            if (hexString.length % 2 !== 0) throw "Invalid hexString";
                            const arrayBuffer = new Uint8Array(hexString.length / 2);

                            for (let i = 0; i < hexString.length; i += 2) {
                                const byteValue = parseInt(hexString.substring(i, i + 2), 16);
                                if (isNaN(byteValue)) {
                                    throw "Invalid hexString";
                                }
                                arrayBuffer[i / 2] = byteValue;
                            }
                            return arrayBuffer;
                        },

                        /**
                         * bytes -> hex string
                         * @param {Uint8Array} bytes
                         * @returns {string}
                         */
                        stringify: function (bytes) {
                            const hexBytes = [];

                            for (let i = 0; i < bytes.length; ++i) {
                                let byteString = bytes[i].toString(16);
                                if (byteString.length < 2) {
                                    byteString = "0" + byteString;
                                }
                                hexBytes.push(byteString);
                            }
                            return hexBytes.join("");
                        },
                    };

                    /**
                     * Translates between utf8 strings and Uint8Array bytes.
                     */
                    const UTF8Encoder = {
                        parse: function (str) {
                            return new TextEncoder().encode(str);
                        },

                        stringify: function (bytes) {
                            return new TextDecoder().decode(bytes);
                        },
                    };

                    /**
                     * Salt and encrypt a msg with a password.
                     */
                    async function encrypt(msg, hashedPassword) {
                        // Must be 16 bytes, unpredictable, and preferably cryptographically random. However, it need not be secret.
                        // https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/encrypt#parameters
                        const iv = crypto.getRandomValues(new Uint8Array(IV_BITS / 8));

                        const key = await subtle.importKey("raw", HexEncoder.parse(hashedPassword), ENCRYPTION_ALGO, false, ["encrypt"]);

                        const encrypted = await subtle.encrypt(
                            {
                                name: ENCRYPTION_ALGO,
                                iv: iv,
                            },
                            key,
                            UTF8Encoder.parse(msg)
                        );

                        // iv will be 32 hex characters, we prepend it to the ciphertext for use in decryption
                        return HexEncoder.stringify(iv) + HexEncoder.stringify(new Uint8Array(encrypted));
                    }
                    exports.encrypt = encrypt;

                    /**
                     * Decrypt a salted msg using a password.
                     *
                     * @param {string} encryptedMsg
                     * @param {string} hashedPassword
                     * @returns {Promise<string>}
                     */
                    async function decrypt(encryptedMsg, hashedPassword) {
                        const ivLength = IV_BITS / HEX_BITS;
                        const iv = HexEncoder.parse(encryptedMsg.substring(0, ivLength));
                        const encrypted = encryptedMsg.substring(ivLength);

                        const key = await subtle.importKey("raw", HexEncoder.parse(hashedPassword), ENCRYPTION_ALGO, false, ["decrypt"]);

                        const outBuffer = await subtle.decrypt(
                            {
                                name: ENCRYPTION_ALGO,
                                iv: iv,
                            },
                            key,
                            HexEncoder.parse(encrypted)
                        );

                        return UTF8Encoder.stringify(new Uint8Array(outBuffer));
                    }
                    exports.decrypt = decrypt;

                    /**
                     * Salt and hash the password so it can be stored in localStorage without opening a password reuse vulnerability.
                     *
                     * @param {string} password
                     * @param {string} salt
                     * @returns {Promise<string>}
                     */
                    async function hashPassword(password, salt) {
                        // we hash the password in multiple steps, each adding more iterations. This is because we used to allow less
                        // iterations, so for backward compatibility reasons, we need to support going from that to more iterations.
                        let hashedPassword = await hashLegacyRound(password, salt);

                        hashedPassword = await hashSecondRound(hashedPassword, salt);

                        return hashThirdRound(hashedPassword, salt);
                    }
                    exports.hashPassword = hashPassword;

                    /**
                     * This hashes the password with 1k iterations. This is a low number, we need this function to support backwards
                     * compatibility.
                     *
                     * @param {string} password
                     * @param {string} salt
                     * @returns {Promise<string>}
                     */
                    function hashLegacyRound(password, salt) {
                        return pbkdf2(password, salt, 1000, "SHA-1");
                    }
                    exports.hashLegacyRound = hashLegacyRound;

                    /**
                     * Add a second round of iterations. This is because we used to use 1k, so for backwards compatibility with
                     * remember-me/autodecrypt links, we need to support going from that to more iterations.
                     *
                     * @param hashedPassword
                     * @param salt
                     * @returns {Promise<string>}
                     */
                    function hashSecondRound(hashedPassword, salt) {
                        return pbkdf2(hashedPassword, salt, 14000, "SHA-256");
                    }
                    exports.hashSecondRound = hashSecondRound;

                    /**
                     * Add a third round of iterations to bring total number to 600k. This is because we used to use 1k, then 15k, so for
                     * backwards compatibility with remember-me/autodecrypt links, we need to support going from that to more iterations.
                     *
                     * @param hashedPassword
                     * @param salt
                     * @returns {Promise<string>}
                     */
                    function hashThirdRound(hashedPassword, salt) {
                        return pbkdf2(hashedPassword, salt, 585000, "SHA-256");
                    }
                    exports.hashThirdRound = hashThirdRound;

                    /**
                     * Salt and hash the password so it can be stored in localStorage without opening a password reuse vulnerability.
                     *
                     * @param {string} password
                     * @param {string} salt
                     * @param {int} iterations
                     * @param {string} hashAlgorithm
                     * @returns {Promise<string>}
                     */
                    async function pbkdf2(password, salt, iterations, hashAlgorithm) {
                        const key = await subtle.importKey("raw", UTF8Encoder.parse(password), "PBKDF2", false, ["deriveBits"]);

                        const keyBytes = await subtle.deriveBits(
                            {
                                name: "PBKDF2",
                                hash: hashAlgorithm,
                                iterations,
                                salt: UTF8Encoder.parse(salt),
                            },
                            key,
                            256
                        );

                        return HexEncoder.stringify(new Uint8Array(keyBytes));
                    }

                    function generateRandomSalt() {
                        const bytes = crypto.getRandomValues(new Uint8Array(128 / 8));

                        return HexEncoder.stringify(new Uint8Array(bytes));
                    }
                    exports.generateRandomSalt = generateRandomSalt;

                    async function signMessage(hashedPassword, message) {
                        const key = await subtle.importKey(
                            "raw",
                            HexEncoder.parse(hashedPassword),
                            {
                                name: "HMAC",
                                hash: "SHA-256",
                            },
                            false,
                            ["sign"]
                        );
                        const signature = await subtle.sign("HMAC", key, UTF8Encoder.parse(message));

                        return HexEncoder.stringify(new Uint8Array(signature));
                    }
                    exports.signMessage = signMessage;

                    function getRandomAlphanum() {
                        const possibleCharacters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

                        let byteArray;
                        let parsedInt;

                        // Keep generating new random bytes until we get a value that falls
                        // within a range that can be evenly divided by possibleCharacters.length
                        do {
                            byteArray = crypto.getRandomValues(new Uint8Array(1));
                            // extract the lowest byte to get an int from 0 to 255 (probably unnecessary, since we're only generating 1 byte)
                            parsedInt = byteArray[0] & 0xff;
                        } while (parsedInt >= 256 - (256 % possibleCharacters.length));

                        // Take the modulo of the parsed integer to get a random number between 0 and totalLength - 1
                        const randomIndex = parsedInt % possibleCharacters.length;

                        return possibleCharacters[randomIndex];
                    }

                    /**
                     * Generate a random string of a given length.
                     *
                     * @param {int} length
                     * @returns {string}
                     */
                    function generateRandomString(length) {
                        let randomString = "";

                        for (let i = 0; i < length; i++) {
                            randomString += getRandomAlphanum();
                        }

                        return randomString;
                    }
                    exports.generateRandomString = generateRandomString;

                    return exports;
                })());
                const codec = ((function () {
                    const exports = {};
                    /**
                   * Initialize the codec with the provided cryptoEngine - this return functions to encode and decode messages.
                   *
                   * @param cryptoEngine - the engine to use for encryption / decryption
                   */
                    function init(cryptoEngine) {
                        const exports = {};

                        /**
                         * Top-level function for encoding a message.
                         * Includes password hashing, encryption, and signing.
                         *
                         * @param {string} msg
                         * @param {string} password
                         * @param {string} salt
                         *
                         * @returns {string} The encoded text
                         */
                        async function encode(msg, password, salt) {
                            const hashedPassword = await cryptoEngine.hashPassword(password, salt);

                            const encrypted = await cryptoEngine.encrypt(msg, hashedPassword);

                            // we use the hashed password in the HMAC because this is effectively what will be used a password (so we can store
                            // it in localStorage safely, we don't use the clear text password)
                            const hmac = await cryptoEngine.signMessage(hashedPassword, encrypted);

                            return hmac + encrypted;
                        }
                        exports.encode = encode;

                        /**
                         * Encode using a password that has already been hashed. This is useful to encode multiple messages in a row, that way
                         * we don't need to hash the password multiple times.
                         *
                         * @param {string} msg
                         * @param {string} hashedPassword
                         *
                         * @returns {string} The encoded text
                         */
                        async function encodeWithHashedPassword(msg, hashedPassword) {
                            const encrypted = await cryptoEngine.encrypt(msg, hashedPassword);

                            // we use the hashed password in the HMAC because this is effectively what will be used a password (so we can store
                            // it in localStorage safely, we don't use the clear text password)
                            const hmac = await cryptoEngine.signMessage(hashedPassword, encrypted);

                            return hmac + encrypted;
                        }
                        exports.encodeWithHashedPassword = encodeWithHashedPassword;

                        /**
                         * Top-level function for decoding a message.
                         * Includes signature check and decryption.
                         *
                         * @param {string} signedMsg
                         * @param {string} hashedPassword
                         * @param {string} salt
                         * @param {int} backwardCompatibleAttempt
                         * @param {string} originalPassword
                         *
                         * @returns {Object} {success: true, decoded: string} | {success: false, message: string}
                         */
                        async function decode(signedMsg, hashedPassword, salt, backwardCompatibleAttempt = 0, originalPassword = "") {
                            const encryptedHMAC = signedMsg.substring(0, 64);
                            const encryptedMsg = signedMsg.substring(64);
                            const decryptedHMAC = await cryptoEngine.signMessage(hashedPassword, encryptedMsg);

                            if (decryptedHMAC !== encryptedHMAC) {
                                // we have been raising the number of iterations in the hashing algorithm multiple times, so to support the old
                                // remember-me/autodecrypt links we need to try bringing the old hashes up to speed.
                                originalPassword = originalPassword || hashedPassword;
                                if (backwardCompatibleAttempt === 0) {
                                    const updatedHashedPassword = await cryptoEngine.hashThirdRound(originalPassword, salt);

                                    return decode(signedMsg, updatedHashedPassword, salt, backwardCompatibleAttempt + 1, originalPassword);
                                }
                                if (backwardCompatibleAttempt === 1) {
                                    let updatedHashedPassword = await cryptoEngine.hashSecondRound(originalPassword, salt);
                                    updatedHashedPassword = await cryptoEngine.hashThirdRound(updatedHashedPassword, salt);

                                    return decode(signedMsg, updatedHashedPassword, salt, backwardCompatibleAttempt + 1, originalPassword);
                                }

                                return { success: false, message: "Signature mismatch" };
                            }

                            return {
                                success: true,
                                decoded: await cryptoEngine.decrypt(encryptedMsg, hashedPassword),
                            };
                        }
                        exports.decode = decode;

                        return exports;
                    }
                    exports.init = init;

                    return exports;
                })());
                const decode = codec.init(cryptoEngine).decode;

                /**
                 * Initialize the staticrypt module, that exposes functions callbable by the password_template.
                 *
                 * @param {{
                 *  staticryptEncryptedMsgUniqueVariableName: string,
                 *  isRememberEnabled: boolean,
                 *  rememberDurationInDays: number,
                 *  staticryptSaltUniqueVariableName: string,
                 * }} staticryptConfig - object of data that is stored on the password_template at encryption time.
                 *
                 * @param {{
                 *  rememberExpirationKey: string,
                 *  rememberPassphraseKey: string,
                 *  replaceHtmlCallback: function,
                 *  clearLocalStorageCallback: function,
                 * }} templateConfig - object of data that can be configured by a custom password_template.
                 */
                function init(staticryptConfig, templateConfig) {
                    const exports = {};

                    /**
                     * Decrypt our encrypted page, replace the whole HTML.
                     *
                     * @param {string} hashedPassword
                     * @returns {Promise<boolean>}
                     */
                    async function decryptAndReplaceHtml(hashedPassword) {
                        const { staticryptEncryptedMsgUniqueVariableName, staticryptSaltUniqueVariableName } = staticryptConfig;
                        const { replaceHtmlCallback } = templateConfig;

                        const result = await decode(
                            staticryptEncryptedMsgUniqueVariableName,
                            hashedPassword,
                            staticryptSaltUniqueVariableName
                        );
                        if (!result.success) {
                            return false;
                        }
                        const plainHTML = result.decoded;

                        // if the user configured a callback call it, otherwise just replace the whole HTML
                        if (typeof replaceHtmlCallback === "function") {
                            replaceHtmlCallback(plainHTML);
                        } else {
                            document.write(plainHTML);
                            document.close();
                        }

                        return true;
                    }

                    /**
                     * Attempt to decrypt the page and replace the whole HTML.
                     *
                     * @param {string} password
                     * @param {boolean} isRememberChecked
                     *
                     * @returns {Promise<{isSuccessful: boolean, hashedPassword?: string}>} - we return an object, so that if we want to
                     *   expose more information in the future we can do it without breaking the password_template
                     */
                    async function handleDecryptionOfPage(password, isRememberChecked) {
                        const { staticryptSaltUniqueVariableName } = staticryptConfig;

                        // decrypt and replace the whole page
                        const hashedPassword = await cryptoEngine.hashPassword(password, staticryptSaltUniqueVariableName);
                        return handleDecryptionOfPageFromHash(hashedPassword, isRememberChecked);
                    }
                    exports.handleDecryptionOfPage = handleDecryptionOfPage;

                    async function handleDecryptionOfPageFromHash(hashedPassword, isRememberChecked) {
                        const { isRememberEnabled, rememberDurationInDays } = staticryptConfig;
                        const { rememberExpirationKey, rememberPassphraseKey } = templateConfig;

                        const isDecryptionSuccessful = await decryptAndReplaceHtml(hashedPassword);

                        if (!isDecryptionSuccessful) {
                            return {
                                isSuccessful: false,
                                hashedPassword,
                            };
                        }

                        // remember the hashedPassword and set its expiration if necessary
                        if (isRememberEnabled && isRememberChecked) {
                            window.localStorage.setItem(rememberPassphraseKey, hashedPassword);

                            // set the expiration if the duration isn't 0 (meaning no expiration)
                            if (rememberDurationInDays > 0) {
                                window.localStorage.setItem(
                                    rememberExpirationKey,
                                    (new Date().getTime() + rememberDurationInDays * 24 * 60 * 60 * 1000).toString()
                                );
                            }
                        }

                        return {
                            isSuccessful: true,
                            hashedPassword,
                        };
                    }
                    exports.handleDecryptionOfPageFromHash = handleDecryptionOfPageFromHash;

                    /**
                     * Clear localstorage from staticrypt related values
                     */
                    function clearLocalStorage() {
                        const { clearLocalStorageCallback, rememberExpirationKey, rememberPassphraseKey } = templateConfig;

                        if (typeof clearLocalStorageCallback === "function") {
                            clearLocalStorageCallback();
                        } else {
                            localStorage.removeItem(rememberPassphraseKey);
                            localStorage.removeItem(rememberExpirationKey);
                        }
                    }

                    async function handleDecryptOnLoad() {
                        let isSuccessful = await decryptOnLoadFromUrl();

                        if (!isSuccessful) {
                            isSuccessful = await decryptOnLoadFromRememberMe();
                        }

                        return { isSuccessful };
                    }
                    exports.handleDecryptOnLoad = handleDecryptOnLoad;

                    /**
                     * Clear storage if we are logging out
                     *
                     * @returns {boolean} - whether we logged out
                     */
                    function logoutIfNeeded() {
                        const logoutKey = "staticrypt_logout";

                        // handle logout through query param
                        const queryParams = new URLSearchParams(window.location.search);
                        if (queryParams.has(logoutKey)) {
                            clearLocalStorage();
                            return true;
                        }

                        // handle logout through URL fragment
                        const hash = window.location.hash.substring(1);
                        if (hash.includes(logoutKey)) {
                            clearLocalStorage();
                            return true;
                        }

                        return false;
                    }

                    /**
                     * To be called on load: check if we want to try to decrypt and replace the HTML with the decrypted content, and
                     * try to do it if needed.
                     *
                     * @returns {Promise<boolean>} true if we derypted and replaced the whole page, false otherwise
                     */
                    async function decryptOnLoadFromRememberMe() {
                        const { rememberDurationInDays } = staticryptConfig;
                        const { rememberExpirationKey, rememberPassphraseKey } = templateConfig;

                        // if we are login out, terminate
                        if (logoutIfNeeded()) {
                            return false;
                        }

                        // if there is expiration configured, check if we're not beyond the expiration
                        if (rememberDurationInDays && rememberDurationInDays > 0) {
                            const expiration = localStorage.getItem(rememberExpirationKey),
                                isExpired = expiration && new Date().getTime() > parseInt(expiration);

                            if (isExpired) {
                                clearLocalStorage();
                                return false;
                            }
                        }

                        const hashedPassword = localStorage.getItem(rememberPassphraseKey);

                        if (hashedPassword) {
                            // try to decrypt
                            const isDecryptionSuccessful = await decryptAndReplaceHtml(hashedPassword);

                            // if the decryption is unsuccessful the password might be wrong - silently clear the saved data and let
                            // the user fill the password form again
                            if (!isDecryptionSuccessful) {
                                clearLocalStorage();
                                return false;
                            }

                            return true;
                        }

                        return false;
                    }

                    async function decryptOnLoadFromUrl() {
                        const passwordKey = "staticrypt_pwd";
                        const rememberMeKey = "remember_me";

                        // try to get the password from the query param (for backward compatibility - we now want to avoid this method,
                        // since it sends the hashed password to the server which isn't needed)
                        const queryParams = new URLSearchParams(window.location.search);
                        const hashedPasswordQuery = queryParams.get(passwordKey);
                        const rememberMeQuery = queryParams.get(rememberMeKey);

                        const urlFragment = window.location.hash.substring(1);
                        // get the password from the url fragment
                        const hashedPasswordRegexMatch = urlFragment.match(new RegExp(passwordKey + "=([^&]*)"));
                        const hashedPasswordFragment = hashedPasswordRegexMatch ? hashedPasswordRegexMatch[1] : null;
                        const rememberMeFragment = urlFragment.includes(rememberMeKey);

                        const hashedPassword = hashedPasswordFragment || hashedPasswordQuery;
                        const rememberMe = rememberMeFragment || rememberMeQuery;

                        if (hashedPassword) {
                            return handleDecryptionOfPageFromHash(hashedPassword, rememberMe);
                        }

                        return false;
                    }

                    return exports;
                }
                exports.init = init;

                return exports;
            })());
        ;
        const templateError = "template_error",
            templateToggleAltShow = "template_toggle_show",
            templateToggleAltHide = "template_toggle_hide",
            isRememberEnabled = true,
            staticryptConfig = { "staticryptEncryptedMsgUniqueVariableName": "6183f83b0ffebc0b6fe6b94d5c117516bbf375ab4a1b724b44eedd71076bc28869de96e40e0e2570093f32086979a20699f5658cb41161c36ada9212308e680d4e91ce42822a51f88e84ad339034363993eed14eb3fa7e8c1b1f13c68fa7fc0162a972e0646f2ed86343d2b57ab872fd2a58d5e15b1467a1207aa4220436dfd9ba522f75191e4337b513bbcd5b081d497beb6f7b2f883809d680d4ec863d8f211c014f189396df062e65e121ead5063042a22b49e9fece57041fa01cd0faf1624c8b81bd2444fd111a57b75fea2853d4700d90fa16e55aa41270e40e03738b5eccd04313c66b706da39372ce8c6d18c7f4b91996637a35c5921f94b87e3831575c53a5f900034167e2769f0ecc3738544ebf5cc3251613afabd368c59f9bada1637fc5346719565603bbefec03d447f2abd01b2deda76594e037e1a0d46845d068095115afe4f582662fa0dc09b966c62c17feaa4a11c269a0d79a78f7182b33725371dfb1ead8932eebb5fa3576b98b451905c9ac0645ab88b25292f23308e972a1d5e883eeb1ff20d47e008bf8538a40e2d65a969cce590c71b5f5826bfea2687a78af3ba398d74266b225f7dca121c1ed22ab205405a0a7b5bacfa74cbda0a858a79a5bcb26af5e5b428845e91d4117cd67e51284d3267ba0a8936e92a7ebb4df1b30808594234b48c61bcbce0c4f89518207998f4ac0730682d814d9e7ebbd2c28cbbfed69729393fe46fd9312601cb77fdf5ee33694c59b0979b85521708516a1ee98b4702e3750a347cbffca60ef8099b87d217968eea72a9fba9cb199386e991f0dd105fbdf2aea2044d8e1240bb6998015f66f97e4ad6b7a9dbef23cbfe9a98df4c0c746ada814f66f08ab2054b674bc490a641ef3477a08ec1bf62c6469ec3df2244ac44d7340524b727a19a77cfbe2da284d49f2e71d1f2a2fb56bfa6cc5f36a8297642b475dac89644a0a1114b0c1f18e8cfc0d8e42727145815d0b4e2ec5830c799d6f2b881ce9e4823a6c1dea7db1aafc9134b4f2fe2efe9705dd0f351e1662a5591b89357f4112dbcfb777ccf1bb984c548cefef50c3e9903d38f93fcc779fe2830b281276dbe0f207164c3512924c8b9d747acbb17584c323e69869062c1cd5b500f52434c1c2e530daccba2b4d514b1cbbd4708d6693f95a8342ff144fed39ef703d19f14a56626c567433b3f983f4cbf0500907d1a6abe2ce01189e40f541043207cd37e747cc49c04470106e96ee17ebb43654cd99d98fa484dc94b435976e0bcdf508d74c268a88c59f5690528354d138a119427083e99b7fae51240f3705de2c9c2620ad6936732d078eea71823808d97528420a706feec46d049181eccd9ae296274c66aba93295950d5c67c4cd8b662801144b20a9098b936eb44ef1de5db21a42cc06490eeefe07ce964b77cac36ac446b0340c353996cba045b66130efe228e493785f3c13a1b5b470ac97eff3c2643eab1f7eafdab09bdd86a13c07e8bb6a27b2353c606678a916df908eaf3897824b200b434a3dca62bf486a117d759933cb6d62acfb821afd09c426af7f4323bbdffff7397b0314ca33f67611be939fcf79ab797a2568e6f92d613a749157858575a480c4404da86a7f095a93d07a3cf5c86c094b95c4dd07a4b1b4bf7ccb9f8251ed1fe95b8f49d8752ea8ba23ded3383119203a9fdb53d3c40601ee145a9ad7660139a649e02310b5becc6a97452ef1a024ea5e6f98bc44dae96887a9e3fd0cd743bd46ff42b55dfd96b4cf5aac379190000c2ae447148e8fab659f0025295d50cb5a90b7ff1bbc6623f6aea7cb25fe4a7d8fd29bf4f213c326e77dc4ed194fdba2d1789431e0ed50b7efb1a3988c05459d546fe82d041f0ed7b1d7ca23c50b22df60cd2b394649fc7126ac0a24ed63e9982f25b2fc3866dbb5410ebbae7c533f71cb947b09ac2678dc1b802bebf2a6f6f77b80d25376d79f7934d1b23130316616a1d05c82cbe314d90b70de2a99799eaa4d66e41a7717ea7ce5b713c0063ab01c7d02259733333b06470c58f562781761248d97faf4f2ad719bb692ec7bc69086d3d30f87fd263887f7557a7211830ae2bd6d6b4d9d56caa4504c4bf72be90a765b305c6914673b576b7ec44aa20522c708802a1a194d3391bcb41cdbd38c63d1566b6c0526cf5298ee2b13482343fac1488b6af46aa6cc29f7a8985bed6291a51ad688fdfdaefe64f76e17d4f956023a9f3d704ddaa90d7ddac1de5ba34f0978c2977c7d01ccf278932e996bb0962228bbe12eb60ffb8b874da6ddd12eb9a0eaa4c166542e7941628c3801e547f3807d243176fc37928f1c40b88fd2885331a232f81cadafad81a03cdc80d76147ab04a1befe9329f77a360d3701dd1fbf9109b2c6214f905821f4e470033967e256a940f52ee74112ffc1582174f1f8cea38c204cff871e79680a3efe030a6f01bff4a2c05e865b44d86f8fea081a359c76bbbfe1831b20f5283c7db11369129350216aad510ef36dd90c33b6c2bf2a199b9705395517ab2c26a688ad1c399ce7c6bb36d4ffe99b69b89e3bd988ad6314626f14943374c197106e40dccbfcd80b991095df59468754cd0ce550e700fb30335f088549e05e9d2b9abd8d06d479956b6c1340c002144cb1dc727f5690e1492a3b1b71ee3a526e754e7327fb722c5d575d024af3ccc74f59a4f99ebb3ef9e15dd85ad95058f308392c6e77fccdbc05fe5a633f10a1631fce2b75d574887b6742c213aad36261016878451bea1f9363d6a71c1a39be79530fb9cd225d839b5a1b3cd63feb96b0121d70645b180b85e315b14ed42a0a9950c9506df094c94aa1d655bebeebd330c114e5005176ad789866fdf79cb6996cacca8663a251c2da56110d43b9bc07aeef6fa36d3c1f2e58a9721b7465a66ede712ecddeb78d0a0e1c71aad6e70660169d5c6803bd74f46b02e5a2e72956587a98b76dbade448ba4d81296b286547db4f9cfa0456581e43220d6c9543f22a08df8a85c959b9e055f26f8260daf966b65eadc8d84c77e259cf67912949d7e28f079224167fb4158be54347400ff0795f4f88bdfe2523877fd674818ab011117b91cb591ba812c1a70bfb377bb5ba9651003869679971d9ae3378ad0bc150b37d5e369d7398af040caa2a1b4acb9fd95390821faf0166bb308baab47169f295967391ff4be20eb0fc4efbc51d1db3670026d12d0dedc722d44855b34400e376cf0984395ed4cab5230137adc4e0766d8e3ecc79639df444650d6f77ab2c732a836d5bc80ab075d8b87ea4dd6b13ee7a101be2f6d719d873e5a1aaa170390756ffc184ff3f99fbe078b45a5d66e515b38dc06d0b7f0e45ad5207c0ef658de759c9f7c78556d68a5c393ac963dc52742ac9c95c90545f874713ca43042bbbed0b48503b92647ce5f41bc4cea201456ebb72d9bb6079996a494f86a8a80412c941919a44bea4494b217fd50339e28c2b73bbb2e9dc0ccd751db831467752d254f56744455cc08eb145c6c0a71e07f2bc97aa862f8c1f7edfa2dc1c32f7df846f2aca8eff2a105e43462bcbc0c664726a32bd455a1494dc9841aa74c43d21a2775bab01de76bd8ded1e5a19fcf3e3da202a47b7130013df72cdaa2a4640e98b9d04ca5aec79883d34d569c4ec77b8c9cde35ae694ae2d91944d54e9c610c95c2aa897dd78d046a0b401186ac4d01870d7760a75c23c30ed22a03dec35bcfa70b2b5789a807bba5c85dad9085e5efbb36720a405232afa79d69e83f4702770738149af27c4ce5ec534d3afd1c479f4f2fa64b2039a3eb3b596740c12d487a56f0bdef8c3e20ae1052b2739197f5b1db22012eda624019a29ca97827353e8383e41e100d2f0ab3230a54e81b37d7b6cf0114fdb34bef5d1cdc0292c5417dc27fd3fab5df3c66ae9bc943a173f208ddb77297369f6d1473f7c882fb263e4ef9e0129c353cbbe3b61356a5874681e63f27f59cc78a6e362ace0ab0ad9374f6f53e7573352e6a0ac01514b527961c1991f2f961d5e19a60de72f7cf648755b59408b11e30726a353bb750ec831291c58519260a94febda9881554e2a0360e640481a9982c9edbeacab83a55fd17b5fa19a40c82b415cc75bca979fd5ab5292f2334eaa5cf40f3b5760fac12326543a33bff1a991c8f409ac11f919bd7c3055f3f400a0cff8ad447b52f758f2c3f6d600653e7037e842b28bb72c5a9ddfa5ebbdb0c8ba4a96b87515588dacd9d462e79ccedcb8c19cde36455ededd32117a39309e45fc5d23cc55f5589feb4c2f1f29e29ce75197d2cbecf5932b3692941c276f7f620ab2fb5fd24e68ec1010023eed1cc78d5d4d32ae857664041e7f489bddcef599ef4bb35930960df4be463c5f0f70618fa455b1e6a81778911144489a63b50b13a7d7db3aa4b1fa0c3a447d9a1fc1e6f3ddfd07d44302f3063f8e1f4b4281f712b26eae18ea8b6f548df3a1cd923acd1afc59985e807fbac6eb12b4fe5d469e7a5101ca4680171b089d08e61983bcdca0a8374302cabc7ffb9d1f903cadae249ed602a8bd63f10afb825545c72653a9f28cc38a1eaed696e3e40ce1dde0c8b3e061b7284a776f8a9cce2792da2e601870ec68ec4847dbbf57e890a8e05222ce1c934e79d90981cb33096a5e7e7da712ee46495b61b00e854a7fb69d6328c3958e942658eb421f907b5361cd058a4971da55cc0e840a76bb72971c77412ce612be4efe9d63c2dc6667025944b03142f2f8140e90c2e731f75bcf229f882d752638ad760ddbdd974b5da846fe81f53495afd769746c34938366485b11cf91d3818ac659b97e70756a85c299ecba1b034b5d20ca7f2207a905cbc8b78bf3e3efac51eb29dd233c16e02c5f74d8c423fff58342c3243d2eac68ea373aee0cac0fbfa4e1b8591cdd69856b0c99b3979b843a7b408c5e139224f41e8120dbde02102139ad0783d6ff217320e565f828fcb832e3a8a568c4a740071db1f3bb7f42b6d87743cbaf0451a4497b80840c3bb8fb9be967fa639b3dbca0c23e7ce75a88fa8d35f4dbb50473fa3f3d0e5f988efc8b1bdbec504efdb71f5e5796f10bb321433dd91cea7e8f27b4df8de23d790762779f73b63ec416d1abbb2ab19ccb85e240063aac39e17e148f73abec3a245f72b54a0969b58d3796c8ee6d8dc79d2c4e551ff15cd82d9dcf7dc584e7b0fb11ee02ddf12da99eefcf742c76b4b89c5b39a6c26c47d7d1ec4a98427694afd82393fe6d9b1894e5e094b95069f8e92f9e593c1f98e041695b735bd5a966076c877576e3672b1a40b052c713dce8f409c00da2aa3bf330634841ddc88ca88fdf259feca88e45190bef68f304c98bb3eab2b181ac1585fe9423144ee70a04efc1a1e56bd1b73879e220456887195ec7cd9d63443b25d983d3fd1759f25b5e3a118e7044b965c6ddef2b1d008b2820a72c65ebda03fa29149dc53361fb8d044c190c5302ac9721cb318a72c7a5b9ba6fee84e6a69323c322b4792948c31eb7b557da98d3c8383f55cf1275d3cbcf44b5ad8f11834ec69a7d9cd66afbb1e27295c2d51749fa4bf1111cb34c6b1638b599099b71e02dd6e0ef45585a7238f25749294d943e7c5fe909839a5d8434f20abc9e6d7b360599174bbd0b9259a96c936b8d045f5fe60eb7171ec79578604e2421b87cf9fafad15b4ec6fc813ce9b6815d6dad70aad7c2788389ffebfcdb44983d2fc954106b6fb266bacecb3685df69147d183258e44d5141e6016e0b155537cd908635465becb89114a21c28457151567b9539ad4d4c08f9837b130f22736be678d18d2f7db8352cf8ee53f8a21a071cf6655946fc29b1ba02b19bdae8484c7fe40a573982bc7b6ecf69c221a3c35afa0708ec3308775fd22d4d3fb9f4d9bf22f439f271739259a388b8d2fdaffb34b9b632f6d4b041f86350a917241ff19793bafa1770d1e5f4477662ff4abd326906ce6326a5c202e2f655ce3d943766b7a66d77ff7c18093ac528dd9a42a1e76289751d10b72df440ecaa37f1dbbdd859aefc94f857cf134e99162ffca700a37bd70415802c692fe1175cfd9e52b15cbcbb121ef968f820c870aab090df7e6fe586cede53fccf17e6e27ba43ff85bfee21a2f972045770cebc4ac793c76e7707091d551825d7a9c106d6fe6f059ffe5ad67e4698d4e97590f25a5e012c32baea087a605617010b36fd36a24537b3bc20a1896b08c50af14913dba3887278fb53b55851612cbad0db3ee4d1711b469d5b1724653efb12d809e7e1c5266018af2691d1d3c612094c2b0d12e0dd89c27963ef5a32e1d28aa68c65cb9f424554caa762a9246ec22ee5d9eabc05198c2917f347b2cc40ae9a3fe0d861c11f70aad01b654f1fada82a562f25ea8b6acbb2b682b27c7f14f99c133ca8e9f975736bd6f44bcb361e0354513eab3fa96c838f1bc7b13e097dcefe21ba03932ce3409ff338e44b1067b87cb7701b66ed606ee907d1be5df7c2e698c9c461e0d275a50426715cb531679c9cfcc4dbd57cd48c8b08093556278d03539d6341c5af981dc70cdc6d9309095d2c7f0ed96835cb348865c1ec36edad186c71f1767557bd46f54bf6e7e97d1af0b29ae2b76947c14c4f707b38cc401dd8875fcc01e43104e9f9c0a0784bf2ef1db24439b27fd3b16c6fd8d0893b8ee88b9dda8ddb46f47290c17141584cc37df1146f22fc1104957a1b384fd8ded22956d5f676251c820a7f88267b11b19f2bd4e017fd5857cec6ae85840e8b31c5cb6832b2292d96baba01589ff1ae3ea7653b56c7f9309fe07884ec27de06c175a6c50aaa2f843be5cd99b0a8a6a6074d836a3485c5fdf6c9003d6a500c9465bc0d5ab99af2d9382c85d34fd5a8327292867af8ee868b43586811c3e8a0992e816d5a3ae2449bbfdb745ebcf843fd3614d3443a457e01fa82584eaa001ed4deb377c9b88258d681f153f245eb558a97892574444ce04ddba5a7bb1b7aa00565d5c4a7ca7abee7b3892fcdb36bb8d373c2586f9cbd1a6a7d2f92f05ddf367dee874b879451d4df8ba4000a3c9653d9bda9d56678d78c551558dcb15caed4cb296ad1a4d39d9a1d7444971c4c0ed7d278d1b51093fad3187b5c885d6f7e59080cad348cfcf1572062512c545469012f7e772e0578469d92df19232d60f590c9d09c50312f7e28f244a90b23df87a5fed89e37f0a2603a8e9d308bf336ee4729cc03f7b720865f58b1029abc3cb0c4696e17d12788d0d65c6cea0d3ca3c20269895f43a67853e9bd67cd078fa88b25f4a9006b56f61e8b844d6ed353d49c79eab1c2e1cb50e1a67a92758398b9e997576401d86d4cdca42969e107e56e72a31691a74199869ed24111b620cc9abda8e226989e1435df8229e959ddf003537942f45bfd52ac953096ae6d924056ac78f32cbc2110a70828a7dfc102046182b51de655fd827ef122fc5149a44df2bb672b247a4543c99666787642494b86035020fa5cd0321d34eddc9989d2a952467a547455b24dfb5c866fa256b3b609b386b521a92a369efdffd27f3e49c800cc264ee1110c08af067dcbbd333608d0f4e6a4d1887010b8d154a3524d286e8a0c4d32cb7963515ee7eccf1d9480700a2674431fe06711f64d9693de8ded6db20d1dbaa2a1cbc2e1b5a04590b96e2a4ee37693644eaf26c4f0297db7aba82701125c21beeeae8cea068a59db4fa77e7a092771f1b4ad90b265e12892bec4887387a960a4408c895a38859e8b822dfe9c652b75b98ef316f39b32b8cd2448c84bcccfc70ee8ac1418a80b84cb4519783a9ba9a5210d6787560696ce7be52c1b16ecb708e5f51fae9b8b0f14a9f40f3004c3528dda874e1ab386cfaa470644d5cddb16d9ac27fa913cd6f067c64c8e1ce638d97e6e7ae430805166502692d6caf2f2d3bf56157f32f145856fed2a48e90167acfb721434b233bb415b256c0a4fc26a02a1e69eb4df8dbd32c42655ea2f544465065b911cfe3943d083db722721a4ed44bb27052c4e196639e79f67c51b038210a235598846b6714bc72fa117c9972a76ea9ffcb3f0bddca673a79f600ec6a4a462de27dc9719918798df1e7d10aec2c9e09515f9f426b51216bdcc17b3814ed8ddc3b7ab647bfc4b1fcac615faf6e211f73bc87a680964fe5b0593b7304eea01aa5a018a1573c705167ff90dcd3e41319dee250bbb3c354cd7ac00fd251efc2d5c49c8113f66dc339405b58ea73e384dbf857bb8b72c1faffffee502ac9355ef5ad5bca15a77c9c23ed8cd8ad58fa9908657efbc3f5174cda04a8fd23bed9d0b2c625452c71e2febdc2c54af5405aeb5e7041d54d3956f3095ebb48de5aa95b807b830b6ce5798a350ee04e87090cdcac6580750ffee8257c9e5eec7fd3c8a762513aa4f4ec30b101f484065aeee6f716c8a98b9cd331426d87fd513dce5a664058301aa5fd54a76b4f6b4afde14f3b60597b0f362b148a4e65177d8ef704684e85e9960a77eb74678dfe52a9c2121c2eee8212ecf2ad2fb24f9be011281e4f5c158d9020d490450c78486b905644e3176053d2f6cb3492056d292e2c04595460c8af7149b0bb7342defc0f4ae1c2726da0cdbe67946f1f64c74b8a1c8390a2366adf9b191236f539d47b9f90c1f0836014b1fe1a3a7f87c0dde4851ff9c49aa6f20fe9065eb27a9ac99391b11a8effe5e3acaeaf41bb1409e17818d6a15acfe582c49e8ff782f6e6a5fd429ea599dda9595a616d88cb70019b0431ff68964d67d66fc2df60199e533067a5d7d9e5f68d40c0ada7b4195e78e459a4b36220461dcb1d1f12557f90121afa5b005e55bf7f1436357a290be5d4f5fc0a2cfb74e73bcf7c6d12954038949686412fdd57fecc6cb46bce8ef214434ed2cff14082e22a8f1be3a5f68963f158183d2756ec1302d88db3597894a0720fec80a137afac30ba1b14e97d73169242fcf2f906c96518451b6ded28cc064587a29831cbc402f788d94dab6bcab6de169966afd43e398586828f501d356772d28f13e19f5794a28b865b42975dbab4501b0d7eb45fa15ac057438c0edbd58a027100e81b64c70439894f7965226a015de532b8378a364958c94bf2d11988ee383dfc8485b06d34eb0ec7ddee8fc9ab639678caa89c7275ef8295819032e2ab6ca845d1567fdb52b7f6d7899cb8402c982f88196e84566a7f2a13d9b2019d8d8c5c0e866929820eea14f1e0b5fe5c78580a44a3fb5258ff58c707f67234eed86a3b3c8abdfdc9322aede560fcb00c27df1c29d8100244fc74520ecb9f3940d79c1cd689aa7d6fcf8cc81825e03192746eeae2f2e13a5f9d41dd56fc84ac15e9cdbfe8912b8d32c82153794712812c4c2cae04a0a7f4095dc4e5f4016580ab68a2bcfc5bc5beaba7fff8aaa5bae9c53f54b215b074436e720d0b927570266d5e8fce6877e262b3640af5f6fea470ed2a079dd0315d1e25145910df832953b293b1e59185b8e23a2318a633a52830aac4b6ee4e58c0ff26c74ca91cc01a4503eb6232282444eed1d9971dc1313a9a924db14cc5a00764d0b5803d4ae59e64b50bf883a6f5667bf1aa38e6bc411c55a706df28aaca443867d83b826b5416b3d6be30073bec151fe9c9fb2383c76d245a22669858060ce955ab83945a61a6038faaa4ed5fed06083965f623efba5fe554bd372db5c64b320393b128930516feb39e6121f30e158a0f8c9ece4af3d10eed528d5296f3f05539e66ea18b1c47f48b116e3445e5b24a804de90468d200d85ee71a13bd1ea2a46dcd8e0707492cf3ae3f8bc8a3838edcd9c80deae69c689dde1282ba7e7cad498f7c09b71006eb32aebcaa0959fe61747d51994cfa690793afa61918b8a604013f4b31e9b4daa687bb811c47fc1753061dc81d384d5aa626c36e18de096a40e96e97bab591bf699fb481ff8736561b5ded3b7e388ffc33ea25c871a95ce83d05fdfd827936820f4f6d2c01429d8b9e6e90546b06a446b2841d96482e7ffb394e724788001a81163d7f82356d07bcdb3edb08ef281fd35d0e52b980797acdd12db4c2d36369880d2a1868aed06d1e945f2fc26f8a1926af94286e6bf621e63799265033c90484cee79f3be950f934c3652fa71524afc60c26d0e3a4f2b5eb6d2c5ef6fcc8300ff62f23e68e21341a1e34a3c516466fd9a093e6c3132a77f924c8e9abb9eefe1b3c82099f55117e806f30623047eda7c552ca9c53a5c7338aff21fb802bdd48a8394e3b61c3cfea56969d9434a6c9bfba3aba6e1cda539706afc2e04f546282082fda9b5019ed516e19a71a5384a2d19419322b850baa9775c288c55f5f8e8c860ff4b00ebba77553d3f598db74fd69b2c0c20f2d6a5de9ea38e15cdafe88ff6fcb15e8132e4a28e034823dc39b8ad90f4d1e63978aa3c211066d43767335449f5141b2f0fc28c7a13e3eba410e9b91f06fb3be21288726ff42160939ff3d5533ad7f2d53e95f2f7a4dc139a5f249fabc34efcca036883242451b2d9e0c7cf197404541e3d1e43b822ea2b84d29a6494d5f856f8cbe9eac09a340c29cdf73ff7ae7d41a32cd7f212d3c36925c4d9621a8daf5c19e92068690fcb7a145fd5657ea8b73e7a57de816a4b52cea9cddac92833068319065acf4122468aae0064292e13ded882e10188263223680687a44dde05351b32c829fd004719fa707382db153ce3b4dc08ed481946c9e01d7177ffd5307b192645e1913ea8e818476b1b39f5a00eb8a7dce4f423dddd79e7a6f6ec6dc30dc08c3fd23bab45f6178c499959a62cabc45e8d9356ac92f67d3b0a18273e66fe86d7fc31fd1705f8d4dfaf43a297ebdebe0c5884a5bb8b4fb13b60ef40fb18a4e28f0a04b2e388a8b287ac2c94a90f168b719270823bb13cacde2c9aaf051e5e9c275bafa189754050c37c582a8f1d5560447460ed5cbb85a81e5440f272e81e7b64349e70e0ed753f3814756dbf869b5d353d5c27c93b0ead2afe2ad5f8630663c42eaab49305acb1fbec253637c20b0ffbdec630119c622bd83059568da716c92b51502be3619731f824e38e977f4fe83d8a6db3b3ee1486aba7f9f24f1cd0f098e8e1b9b37d357d6f9336e6e984673bdd894f59233bd9d2fa582e89bfb8efe476c692c6c763c7be9547a24b1f82dfae675ea9b4349e421f1835f7fe8212a09b36bf417e42ca6a01c7e9dd4762c592b0899d1e12ce1997bf269e4d4f55c19b67019411e89a3b284324dedd5d1b387f7abdac984f7f78839bb7738bf917007f62f9fb5c467130b5c1d05cd71d875fe6d147a32165d95481cb4f5820c209bd58331064b2db341bef627885b21476b21f6f7fa78508820377e7a624ce34909c586056832efca164fb652a00f103eaaa789ac809dd720ec7777e7b3e014571a1356dfac1ec45ecb79d8da0168233d83f7ee27595549b03ad84ae3d73cb245ad896526fd3834a852549f520b7593981b4049d36b0886f93244a5d3e09476e9c18993e33e2963e38cefa5e95c90ce547a4ed785546d57b69aff1bc686713bcf1ad7cff5d63cbe018fa1fcb1af1df37ab06fd7402a1c055ae8c5c8d6dfb7d891b868ec000868150c518ed537cf45a6796cb769c4aaeeba7c1972009d0d2da5018467fc2fa87e0d41fb1d5c6521abcbd6474a7cfb089d6b2446c6f4d30eca70b476ac5854f4870a2d9fee1e413d86bc144ad461acd04bd17af0d5ebf5b0dfa4b879108bdabcd0c2c0d36f1bf2baa1588882d40e085c4a6622fcdd49c95369ff59654954b850bd1b007afe15a3e8a229fcbfbdbbf6e6229e69304f8a24e7cda8d05a37925ac562136a23479c2fe9db325e8d85f3f06be9c2553cb4b86699602f694ae9a8a5d244c352cee1dc3a7d2aed3f31b4e72266e5c4fcfae96e7722e90fb0e59d876b5f4bf873eff652cbcb49fb7c55ac85157e599c245b7e3e4ff4cc7e21fb89b3f22284eacbd9be00cbb60db3d6724551ca39b67c0effbfed287dbaa37c5a246f3015534924d642d24242c95f095c45fc5c069e6e401331cdfbba05cad97872053cfe1739ef60dd1cd795ed922c9a6832a3c1878d468aa34f061ea01228be764952bb687fb217f6da3f7761b8b6d8eb8b1a21f4ca6dc148ff02f1c29aef8071a944921e76c0c591dd0329dea880a1364fe298bc152e37caf90939d97c327e66f75c82afadd851453cf9456f103f9a5146868e12b08e85ab534c2454898d44a3110f38d7dac457c157980ece796b4a3c313c11b843689f507f912ba0c4377958bf54546db33328112bf9ad92c8d0da6b0785e20a401d29988b81c2bff819c0e7957afc38550c874c49dfad3150e33c43f7f9d154b75e6736cfc3a0fa561a583d92ce1c81f078e773e73b22c050e04c37f6a3fcaa9d6e5edd3057d3fbf1388714b1e6521552d4820444651a86aee07a57bae12620db89919b49bcf266104ee5fec53ece235f9b18919f42afb447342976d7c1b53e043cc4a611dda7ea03fdae5da9c99e5f1873a7b132b43931d96cde224a6f7e90e44fe3d235825dd508fdb30be62fcbc69eb021412477af547d53a12cb7450f18e14d95269800c3f143b34cd77cc827617360a9c86e72d275df4d5395558eba1e9b0604b83b873cf921c4bd96d328545b94191b218090635c7c2e78cb021dbc13ca7e947abbf4355fad418de199f569d662b623e3c1637f084602a8082713161c8ce4d13fdaa9524f36cd1c345ba6111e1b4201805a5a54720725ff2a42231dfd036823e45553767f7d36602cc2975a9843505cb17ba43fa7d4a01aabf1df7723c0e7e6246d35386a0221ab0799bae240eb04c4aa2e35f4cd36d4bd410bbfefa6f04cbcc1afb7b7200a49eadf2784846d28576547733ddf0ccd0139e28518444e36cc63afe74d241f69b0a11150f29c3eccf32a71af92bb687c3991d070476d119c20412da3ff240d63fcdd45897808ec94948d588a98e3d7fcaf5384bec948d275c6922f83c447e13b1f1f86d447fda69d9f030a76c656e02a2d8d148adb45c38dd92cceec7caa79b0dc170f15166a130a128a1bd68f07ba720dac8180ac4ed3ed94cda217764a49ea5807018823ddded95ce988824fc63449d136fbaf180ec3c9120bbdcc089022ad98992171de6a8fa2a57fa4fa4731c71037112b4863ccbf3fc82c41026e5e66033c1b45ee639c50f437bc94059f4b0ec17061268b7563fd00b36dc541b774f2297c72583e1d5e0b648bc66601bfe3c4c2fe4c863be1a1b3ae8c9345c6c2c0729013091d14913869496848b5dc30633811f059ccba431fb596a48b25202182243adf638840676009f5a923e744628c846fb88f92f3d5cfae0950b1a2a34becd0492a427c6927389703183fa0000db57c128e38896f7f6fdc57fdea6853a7d419b0e0c32f4c845eb9db4b5e9101584e1451ba72f882812651ac0138e098cd94ceb71c9f6f4ec9e8ed8dc7d86a1f7dbe364499491abfb640442ed68f123be2bb3a28cf25afe37d7b07aeafe752c3c2f74deec3a6709d3a2e656f9ac06eb8a58eb05c7af8208f26c7167b2484a3b9c74c17c16269523289e918379f0bd78caefd7210075a42451909b71eeb85927f6556300187f80a7af6cd370bf0ab1e167352a503a8bad9b550c6b446fa475eb090fdd0c6ff6286b961ab29cc4098b76de83abc00834c0b9a57a89e6ddded4a8dc225c3d766b082cade2f513ce7c994b1c2b3191c1ae4db9aea8c43b5bedd574e7d9d4f75a684abe3ac944d3acb7be8d5507b843bdfad95809a1a4a767c8e10d4345f92354d8d51f6d12c5d966f5e60037322278ccd01ea5f9881f3770a787cec9fea2855fc9813f04734c8269611b2bd713061b6e31f7cee8497077d009f56f16f582ba03563dad278c6dbbddbc997ed5af445ed80859ae7c58fa1497d11e05b85527691d9770aa45a92449c7ae9eca6a022082bfe4a14bd58718e16e03bc8d0d0b7587e54fd84e095dee18249bc544975c69f3e92e785f2ea1ad8c7d6ae93195bce9398221ee956ac878db2e536326c084ccb5472e37afc5a3303135a4d641f0953cac86717f3581ba59193dd362963cbfceeb86afeabf1df1837644f097dee9025790fc52121bd61a82a381ad1e9fa4fea02b2798846a82b0db3e11020bdb193a308b7bf71ce38a6821235bf681c3a4c8a529155188e7fd0ecf3fcbb7981711fcc80b0effe82cefee35a0fb99a744cc259b575b25a97ab2d6c93167d4a8edc8af097572220d47dda7f7b3da32dfad0d146aaf36dae55234151c8b248284c3a8a44acd7347007cf7c58b4517bbbda0deed87e92ff55de935bcf375e8326928b5bb5fd347e093c5ac75740f7e878103ceceaf8db6392f0125900d3993e6695b8a4654162306cc6c541df674c9eca902692bc783f8b1c34560073bf5acb114e91e1ca68c4e5c7a63e6164552271773cce187ca210c479840646d8f3bd2de0058055b2c90004e65336114fa813c4110c26eafc35a08ac8dcff58785e419e4b6fd15c0f750fe8a89600e561673afcb40f40ac65fe729898fbf8940018edd3bcdc601b09254bef05fdb6edddec78c15c9294aa55500dc027840157cf19f64ca09dc20d210b8ea4ed5f59e8eea8c41d98870ad1e268f52da3c1d1a491d2fc63e53b7223f3384c40a7d740208e63ea932382991d5871ab67bc7071b74b7bf058109638ba90c0c93118f0de89f021ea876beb5e9553dd91e7049df311a5a5b54090f8924e558c8dc265837f1e0d844f20dc95b22f8cfe1a0a75f50697925c5ab637a0b8f2cbe55da73f13c3cf091a4db2c72e09fc36d064b94300d7e8d82a885c049ecf9ebaaa86db8859dacea0f78be925f9812901d2b3ef212b2696561bacf86ecb3ef0ad3521dd500807c63e385ef75a3aa5bdc1196efe90082acefb0dd2ae8dc8a6c20a90b346b95e6be8acc21d32d335d8797d77a00faf04748380fbab15d10ff9678ac992566e962dc335e1279520f5199d70d2f1958f2d1ad93e7d9a1d5afef6f0b4d3fc61dad2b18f8d5a0c78ab6669d0a41627c81bfca65618e6bf74037ea1ad8723fc927171d50e04b56f00a1aed03475dee54b33c89e787ffdabf558cb75edb34ebd438502fde167d1947f2c3581abee303681febfb40bb774d987ab6577e985eb73ad654d7bbc32dfe2b78876defe20ded2f2a697a21765096f5b164b7845178da9cae537bfcf00d7bc5a6286ab07207fe5494c0e0fd46f5ffba7124205edef8798e37fabd25a050dd7d043585426c25de2c3809d77edf189579fd47c8212e0ee5f463b8dfa34cb0b4ca7d8d3f8d5a716555e34cedab0ee23c05dbadcfbb1c74cb2d47bbc7b4d30308af0e563082896078c029d88fa03ad92774221df47920db11547016fc5772919ff29be3078db766dbd29b59eb3de95b140a2b33b17b87007251327cc7d79231a4da902a989696579b09f5b07628084184e78da9dd99a7498011ef242c3c7983d1f8d9fef52d13f4f81038c5ebd1a6d3be6554b16c6886d06ac7a6ebb62cd89b721fde6cecbb132d83691be56a5559c8603caf4a29daa027f0f6e124e5c137162ba60b82e272d9eae00d4dbf1608f93db105764ded08b412ca1ecaa2ed5a11afe1fa7edc286a11f3511a7b6417b4d1e22e7c7d1701d00c1ba06ada145b7e83c9e33fb6ccd903b2bace4abb8e0c17e5cafdb7fb0fc78cf41783b25698f49d7b2f9b761aeb474117217375342da9897afeeea243e2729a40da1fbc6fdc3571e22ee1b16893b95f2db16a9945920dc85fd1aba9ff3c0f7646e0d81e7edf72317ecd17641db8d13d424fdf8ba0f421a318a21d4a8c7f14c43d95c154c12b0683bba158e03ef4edb7a0a803a383f785e7368535a153559a46823342f6d8250072fc340f91d85cfd555ffbd16ed912511ab53bdc27794724f2fd1cca170d90f69fd38fb45f3f73cb0a61aa330498c82b8835f8249a892de268248003e12e0c4c92b0b961687c77d895a4e3d890a64d5119dbf198f36e5aa30353a1cb53b8a8d7e2e8162ed68486de0ed4d40fb939105f4702f9ab7177114bc74e7fe006182e80a6bca14563376c38dae8833b10f1af09dbd88c9a073c035be86a4c56ba22fcbe009ca88a4ef75ce6f82d08ffd85fdea98efe1fba782cdeaca55a7b5b2b62dc084ef9a55a33e6e9b3cfa61a2d2c7622dc7da70fddee05b2dabc4c9b07f8ce5423e061a6d4065a5433bcd7455909dbe1ce6e205c6a422ae88cc6448e84364d85bf458fc955f877c9385f6419f37fe1bb706f6d9bbe412fe12c0289c7b7e561c5c05e3e1853e3ff592209920f5a54754110c3aecb6c2c192046a8f070ebac996b50cde1d3c313f167df5fd42800ca5f02ab2722ab571c4ad577c72afa287b8eb2ed8c445e1af802430efd4f9813545e43a0f35c1f23cd439fa6dff25d378e7c5e68f6ac0222e0440004d7ac84497d20b77b39d2c9f1eeb67b4aad836b652b10d3729f23f6173d3c2a9ac7d884b17bf6c1891666688d382fa1e6919b6626631d37f527b064336cfbe36d3888e025f90e23195c2a06dfeb2f633552cf736793e741e80bf1a2d43170a1d0b106dfa00de705c2aa7b5e3ea9005f24d3ada42d6269d530e9ebf77d32daea6c43a94c90919a5f989c86a8e53c0a3d5397cd159ed48482fc60145671c269399c5ca81c2258ecd0bf286e037182674ead75c11ff5be6450b47c950df47dc609118a108dff07d06e8117b56829a08e5d7c9c83b6717a23ee7afe5ae4a03432c829208dfb9f8beba41f8f6f90526fb5750350d1ece6e289e06887bc94d0091be5414f241be145a410678efb0d13824434aa117543ba8b1a2ed9f3b231e307677b309413e37e0f86f8b43340f72dd8f1b578dcb6aa4698d091408366b4c531bc565e4022d61afc2fe5dd6b03dcc2d2642a926a6aa05ae250a582c3d52c903fbea09a9955c387bbb4638cee4b123cfac76aca369e9624079628e4690a299da2e744e72f78b6e2a2fd8276cf6b32d5a6e8ba2d9486689a38e79017800dee3a3b06446ef4e9e40c8a2ede028cafe486291c2468ebc9e05a62c0b0491e1c61f2fc17e2b8fa373adc2ef4a3eefb62bc173df946cd90eca4fed78ea3371fb9bac1c6c1ac8f2e3fd4e2402320b2d6bbe2563d15d1efb5ccd39d045ceda59f6876789c8df1eb33789df76d5e823b004f653d7111f9441a6931f3018e0e57e75141b1c807a222cd6d23affcab16ee1541a6f083842accdaab3ebe1d5a2cc72cdeb1e9afa8288cbbdf4cb63167c2167b43c7bfb921e9a374f606c873e56075d473b9cf6ece9aeeb9970fdea97db75fb32a0bd6b4f2b1e565f58d6ab5ec7036a7e649c14619f3993f77e4ebda516b4e8720476a527b731c9c9b470acbe9cb57dad287b62d1fbff5609e65a1506e1baa03d0a7954f94767126ac35580610f1ecd1afc1c1aaef22faaf4e7f868daf5ba2f73c42beb4f17181aeaafc58778cb6500ed126049ca1873a513edb6658d20c18cb105922ff940894a246947d46cd7f748dcbc59d03d804c83dc2280bcbc7153d5106cc3cb01a45a0d6185a8201f7f0afcf6f25f616a573ab0a42aada51d8599c392e4f88546bdcdfcb73e62bab591578fd9650e420158d21702e1f5df4577134944310d3cd4a99e43215cb735f34286d515344ed08b4d0f5b296648e10994727a05150a18195249e854c34bc24cc25659d94dab2c5c650555c7171c1b87d0bb43c204f301bd8873461c0d3353e3ffaac0e5d8917ad600ed7a4f3f21565153d196ae191f5268dec42701eb51fbac08de96d7d6698572ed39388f38a9422c021345291c7dbfe849d20c98f22c061979c8d2e661228e54d5e9de3510cab395bdfafac05946ff2aeaa82a0f824c65ae71ee372f95f1f10f4e8e282cc7514020baeda5b1f5d8d8ad5f7d1c59e109fa59709c2c864b62848a34ecba9770d5b78c3cd9e3e079f679d46570e98f23524648f65386141cc35dd61ad141116263f1e83d4bd4ad6d1419a90a2dce4b7dba09f9c07400f184918efca9494e189ea99b8726c53a594998ac05e9eca785fc005155323be96849e0c3d210ebb4cb22c7bbfe8e1daff27cc30600cd1b890c17abd1df5383f0bacc3ef76564309ac100f21724817b599a5ff7ae56e271798eb8ea8f370b7468552209a492c610d84751a6dc9fe80c12cc116134080a10a448ce3483c5fbf6ce36adbafb9a905aa9afba5a1ec929dfb1ad2aa17c62fe8fbe5f777dbd4ca39fe981f9b80e1a2acf9f95d4a6dc650ef0f743dcd48743abdeb5957348c7ef6d40b79c12ee2909df611f0d6a45d9d910bc80bbaed3473ab7979bdea383a86e9d193d1069cdaec9e68e92cd458646d692b9a645ea0be15c2cf1621f816bb82ca85697d6501489519015f003c4d08a969a28b15270a330a76faa87d3659eba2fc28351fcfa64a94c3e2026c668aed8cfc26c3e9d9214a43e1877729b0a175c58c709f88d1f19f4cb1f4a5eca627c1b91b53dfc68d7dd9a8e8293bf34474e365005c1bd921d98bc56fd82be4fdc4d364b6dcaba62d5038020c06c7a4cd979522f8d03ef39cb37b8328d08d9df1ce51b63407b1f0d9f49ba7966f6706be63ed0399a59f9a8203675d933bcbbea9a542baab5939e7131c0446652331ff93d49b6319ce059ee55e8cc7937be80341de045306771c9e9e633dbc579fdeff6ebe77eda9f04e6e41e088295239e517e33a70ff80bad646550a778b29f20e040c4b50a43eb31c64cc3678e93c21606d74689dbc6c877d3eb346f8795818f3e727e4e86d8b60e2d8654d046c8fd970fbf87faf70ccd5bc27d068ed18943f56cd3b0ce761c6d16e060bacd921925a5acf4a4fe2d2901c5263c61ee15535f775e715705e1a34ea268a9d4c098123d868b7ef95ae36bbd46ff44cdc36009a41a93d8fe641aed5076d9cd91338f6e1513735da1d31b52434b886b887db5068ede901002c3b6ec699c55dba7b6372a85514a168b0cdf4eea005085bc571dc3cd408ad6bb40adde195d9f1707d813806f4cd67b9e7b6aaa85d0772ee87920e7cfe4fa1239992678ff735f8679c7a3c11642391857456d4debb802e35806aa98878424553d371d4d482c6bf79f4d2d8c3df5ba246119bc650f25691dd4bb4adfaf0f8d9dc8b28f04bcbf43734a8881d88c32cc8357a095dae753ff005b146bd77406e29ffcf7491caf2a3f88229405c0fe43180a7af07a6e683ce25bff3d87d614bb3fbc8dd0290602a0b75964c51688725e39fe06687c144a42c1032ad5eb7b08f6fbd15c828f85a7d054818165b8b2a215e195b4b9729006bf40f42ae246e205e9d294d214ff086f17293137dffc43d3f18052952a336d4891745053b37883bd6f90f41a60d643b276a69dcf5bf0f95388f7583510a7281c4e48a5a70b9b166254f649942c7f3827e7a1020188b398d0d289d815c3a9d3a9927291130a3c7e7a4a7261e8f1dcecf55b9c15036192115ed7552ef162fa311053a1afcd00da37c33db464337a7711c7fb17c6de9055ab920e7e0b712c53272d73c1824a9de92013c84022c2da112562cce07acdf4a5dfce5099750052677ca7fdd81af33a5e7528cb0796f7decda4032e23723144c1fb3d3f190bfc36d4beeb9f33ad8daf2218e4bed927461ad73a59dff13f4d8d4355336d5be2943060bdc8f9122a075ffd60ec89ac56a3412d84cf52b0394af084cc900f507a7b49c60b8659a3131dfe08d4e3e5deecd481ce943bc3321771399be59fa16bc1828bc3d8cdd1b72dd30d3f9e831da2ec1fe35fc9cf981f28020dfaa7b089b9a6976d307f8679d3ba5bf5fe12b18a3260b3eca3877ffa1dadf549f77902fb601406c038b176e4e8efeaaaed3005fd555243d206b6826bb4ab39e9270068e27dbf33832fb8d5094ad88a44e5431e9f92d2cbed5bec888983d6b354615f6fa20106ed949bf095c1eae618c88eb7dba732bece6375eb3ec91b4bd2beaab0e74a53505e506210d980a647c055a88adefb21bcdfe8847e80068962a2885c3d365e717caf16695c197a97ae1442a2c42fa39a82c56817109a6a77d0189f214699e4783493875fd0c1f391f09817651fbe6bd9d7a2bb6de376364ed88868d63846249658549fea0981d7d46cb124b7f7f2c6fe989ace4972c58e02efd679601297c2a9f6aeb558d6b5045014c4b84548d94d76258a84b154b881f912d51cfade74969ccd89e25775f608fe38c8a35b87e965c46c0d690cb6c567af92922e66f490d3334a6a8c603f594a7730a9631a291e65212701fca9774397a5349e1d4aab2743be4e64bd5ba541149196ae30e97c79da97131158654a8ea771d29cd5a6e5b9aff07a3749c1339f86e5f1eb3e22563eab50be16ca7cb70f684c9ddc956bc80c297c6bf294b37b04bbbfe0afa3eec927dc32c71311014927c3c321a47f89772429415ac50163105ba8bfa185506ca0793ace59a0f11bbcdf2ff972ecef281892c5b143d13fc1e1e8d2ed7395064743532094c0b84020560aede27558dd9f406eaf0e035f4b71b06b88c55f8d359c9282194609b344490f9003b6d9c3c9c37c4996bef904f730617674da728af3fdfc3441ee102d997375bdcec0f705c15744b1da9b2ef821d80a5bfc2e7904b6343c260991299b0ea28fc2d69d0d34e9c3f03e42c3c15024d8af60fcf20898bc0dec6843b5942c2760e12f71614ab4a56e77e411ee9a2ff6d993a1f5824eff553e4d9038047035832b314943b7a1f0d0fda09b7d624894a5269fef2f3a2ee56317a0d83f45921b573aaeac27f9267de2df282f473c950623d956a11914d787b57781e192cce1d0afd3a1f74c2e5a07554867b2161efb0f90c4c7bb95c9d49adf0f653107f4d468f62bc5c6c98c1a0b45753454860e74f3c0e78b258b033ca8187f4ac4cd048cb9cd086947eb920b0da4723d6135f2f58ef2bfceb100768db6ec40841c759a5aa1ec8b1c0a00bba752d58caf5d2aa9868120a80058d43af246dfc051a2f38e94abb2194b794d31b8b61374a05a41331b2b389a05e41ce65e3b896011401c81bf7097f831e921d929331d158873cf42ef1648551039a087e7a664c6dbfcafbb03de14196aa55b0444d29ce433ed6032567c57431f580f21b72cb4a566979b920e10d9d8ba62c7ef97b81daabccb6a99ad53199e02e0a3a7f53f68c5084fcbc244c76e89e8ba08913bd38baefb33c687406cbdb39362ade5f6cab4d29908ae6df2a29d69cb1180391b79e080af7a5eaeea4d1a01ab28ac9ffa7b089dbbf071a995b274378b8c4470bde62edb41de1abd6244a47cbb35afc2157db16d9cfc797983cd44778c55e409fc26e5f771c9c4af59cbf5605b95eb38f6f70e946e29f129213c74f94219bf4bf79e4b96a38336a18969a19da627995481d294c6581a23ab07586e35d459da6e3ace9be34c5e9ce2235cbce7c022c5d8b83fbb4776c448c52a5d0b97ae32cf6cf94b4515344767365b7287037b117a97edb50110dc196bfe4b237c8794b6f2c0bcbccd7368f675499b81f897b735afba363f9f4fe69d168e068c47d44b3854e75a21dc5fdeaa383e65df163cb9e105bc3617f78ef924aecbc25e07f7bf4f28e0052ff562b86aff04e4a57356aaee05b598bf9de4d30697f408d78af68399f52a26a8c418ceb576631c0cf9553ebea25dd99f15ce1e648ca84bf7d40237058024eb3514fdbb6f3a570ecf0af50b6634b0e5dd163d742f776cebeacc0770fc6d2aac2fef7eb02fd8d64cd5b2855d3bfc5764840f56375901adee62919713d75d2b9b0bd7f379f84d865ae7de7f8fe6128ca34d40fd79764905c8a5e7c43932b5e3c609c75e97285ae6727498fce8a812cc70290a89716c6557d4b0e852e48e028e2b41d47d54e749a630b8bfaa1bd0c179eff588dea8892774c23655d5e1209c927c86dcfcc89d14f46580a54e4deb4c7fd42f3a9072ba19d989b7d191c94e863504a82569208a2658c4f2dcfaa9d3af565f1e5c7c0289832cc863ee1ba20650b967e44dfec04afa7de52cab02aed04544bf5a6fd9aee8627df2225896795c3305968d91a0b183ea114524a148d56457b2c2cf8eaf3d5c1342cc81ce54e050282682d455b675e4d88ef9b82bc28230c26c1133c4a7a09b4aac5e14eef2191219bf2471dbf1087f694b103a41f4212e710ade91a14bf390b4d7da0c3ec8b32d1a2b83f8a8d754893e6ef5405e61fb153d20045ff6b96c09f7a5d31a946284c9b78812aea6c64bdb9ba2947d74d063096b2ae092ff2019e26f870e0998f8cc748fe2e123eee893795ea3d60f409d936daee811d2958d7db5c1cf5a295cd154c0cc143318921dff947297935a6ae1541937f2e9a21c64b14456eea154db687602685dbc392ebe5af21f668f6227e822483c5c9de8eeccbc35a58d90c2add9b0730ecc9ed99a198af5122f878ba1e4393866706be51460b0956b7dff3db38231e10e0c3723bb5a4dd0f7d640965aa1ada63b41055bd6961e820aa6ca9eaf33bd468494505566262861e1595e7616af2c0c9a2aceb6bb26ab27d8db783f2e129b8eac6ceaa27bb89393b49e5178efb2e37ad349205b00a52100da5f9d74659852af45a04e435a2671c7c05f21eee3cc9d7112a095cb34d2f57c2b20e4c817af6c6b6fa67a786d27584bd14a3fa02c295930e47d8075c6cf7069c277ea7897399153f6d5cd3a61b17891e5faec676549bcc6a40e3a3e12f54f2a1b7b08f32e81d73c3dac4cb2e644c94ebeb92797ba3ce86d9ac75004ea018330b42b1eed8b12b353485da48d60f87c848c72a0500d680fd26923d6d6b1d8fa72c239e971ec58adf2b213510686a6835dc4801d407f2cfd1367527a026c848d6e7720887241de3c99c5c7e3aeb7faf8fc7518f24e6fc42d0759d318bf0b337285ed160c9916ad1dd2c020d2713ac95f1952247a29b3b8f9b2a25aadef12c0d4241cddfff63c8512d70e3ff17940e441c2603e066edfcc2fdbaa059a67869f549f0122dcf76eb454cd7aad8a69d3f100d4e2625e0e4d9979f27ca525e655762542e87224fde1374bfafea709aac525a77a410c9853a243c96e595189e85a247cbc167ec97db95474cd15cc8cf840b6f303c76dcd531c6387eccf860a4f3f9ee02f1ed569032e045c2931052069ee78f4c332514c7ad79289a859ddcb44c64109750157649a9ddba8b9bc2f7de7ddaad936ac2eeba895bbf6890bc35dea0522524a5049879aca38fe9af71c008ca62ead46337a746df9978f553335fc343bb6ddb2bae290b9b5b562baaa6cf4bcbf81e47350f3b87a842d01d5bef87903363f9d3086f1fc69c5db7802cd711d828e85e06623f5e30616f130f1ed13f461a974ae8ec1ec81e0bc32b9791c6b0a314a342d19177268eaf5f1ffe2bef7ea2d4439b4ae39b46ed26c86752b97d73998dc8cc7d2f5832ea7c797d0b0dd9d83464eabf736959e8b2099bfffec8e81e663d88875d768ae091aec9c08892a763c80f6e57528f56fe36c8acfee5c0b7fecaa712eea13d074b1c5f7562c7a5419992cd27552cb4a949fea3f7591dac8b4cdc1f0041177c23b8b9b3bc6de5eee95e6f542cb47263479bc2da3c7b793e955afb1fe7b0fd04cef81a73c5445643694dc0028d640b91d06e0c52272b6070ec2c4da7f5a769e5c62cbac93eeb357c8e3a080a46fcd2047f8de5c9bc2cb88f67a7356e7d8c4f25f624878ab7b56d4303ce5feb9ce44db13cb2dbe403aaa3c702a94bf1dbb3b3d97c5e03dd616d48eaf8b4d4af013f9813182157bdcbe5ac7f81ac108e9d9f1dc12fadadb39eda7d33f9020f63b69072d589e286e0cc07613ffa2f82c340e4050fd4bb8de1c6ee8763c0889e10f2937b424963da9de2579214b8b889d02814b7f662b8f1195f5f4bd56b8abcc637d4e46be2666605a9f92d905b08e92d89126d7363a228f7807c3db9b135fb0238e72349686b2394e429914122a20da84d4fdee1fd9bd1dac43b238aebc1a2b2272c8a4054a2bfd3270424aaa13c58bc38c339698bc96700099479f01a84a2e7f998cd7e435c72ede30dd8fd9b0f1486c68d9a37bde70d8885ba13c5967d08fb25466c52dc8564cda3364b64282d9853dd5cbb72bb98a3d92ceab0cc573f22421dc6a2b564e15509cbb938f0ece68ec63626810289b6eefce1543521472e043cede91933bc2de7167a19b5063b913188250c54e51e9b1068da8949cd259b196d52e51adedda508e2b3a96666474564b5927ac65c8df8f6c94e2380084bbe84cd9771c8e5d09d305e707f3e3b3767e4a07d63808d73cf296b099c28db3536c4071ee871ebcc2368ef3170e5bae73bde838cdaa67b7f7cbe2918cca09abf328a494bd79df30f6169801460e59fd10e80c8d5f90562624d88fd64a1b3bb64dd509b2d4f1d2dc4c23fc8887bdc77a5faf57e1f4e8c91973654e752881705663985d0f5b9d0584856627bec85a118a749cb9bfc769b7a75e0bcc20922c8ee097759e5d32f1b1c0559b2c69a6b63f0964e3831c2f26e099267f913c077b1222a6f4652d0e2abd8a60e4ee725f44ec71451b8a914a1ed54ff9bacdd0a2b14f18f4db91e2164dca3f1b562aae431e66bac487a51f0ddba7140ae7390747fffa01ee145ae0fb95ecab29e372e1cc5b58443d753c2d16e5c44ca7332656463a6143555f821a5e1bd1cf6a27d3f63091d0628a0c675a9e4781c81383d6fc81c36fbce98e067fd72489125da5cc9f703bfb7b79d3612565b75830ad9170f0d33738fbf67022149bc3ea54857fc55562bf7fc93c384617045756338a032ab4d9149c28787a82fe957afbbfa1d19bd15069084bf755d8e8d113a6f49be10da5179567242cea9f33d71a30cd2fb036358ae1db3d77e81916d05331ee18cc9cb3146609484f39ae1be33597f86d32e2ea2357ccacbdfc8cb16b68f9c6ecd656d74f2c3b27e248cb9f7285655341abf99b6a8aa9b84c066bde2f5654d68e7d295f1efcb722433b474b12b06698fb890680ccb29ac8e3e8928d4d2c96dacc266ddb9af2c023eb7a176712cb90b10d0f7730d3e7bcb00645b8f25ac6820e53cdd318a28e7d8c06487c9a93011778ae6907f2f8aa86312fe021f95b3d3797f387412876ebf928063148d55d3b783c0da5d586cd5e54ce01ba2650c7cdcab746615d3be6ea9b5959ba9fe7dd25be1adb23d7607c42dcf95918fe8133ca05bf1a7b5fff656fc47070e177de4f983f08339d392a230791ca570ba8f619c955a17b7269faaeb73c6a33b6e23a83d9affcc86a70915ead356e75a0d64ece2d6e75acb0529d3c6394c886c83cfa374698f40c5e6e9d63cba23d898bdd68726c177c35cb49bdb21eff549eb96b27e45585481584b3b82d74b295ce69ef73239994a640b27a2bd755c3bfc1ecbc90e3793770ed5783f017eb2d8f95718af1410e2f879f6107191fc4fbcd654b8addc7f6ee472039d39d383bd51ccb7f0d47e32ddb7a1d4e3ba18989ed44a30cbbe9907d14dbdc340c85b35931444e2180e16ed0f39a8dc1087bf013f8f41296f1ebad45d4a66d0c465c9e007fe4a9b3a0724ae6fe08cf253c106f2e659ad27deaf37dfa24c0d34d7065b336e637646941659d44d350d3dcd05f9e267f419b24a763d1d55e81d33c3ef37c9879bace31316287a742ed89ecad43f1826a95c6b4c146fca97a25fd271a5b8d9ab9614f63a81ff0e7c6a8222026246c49f2a2163e5747c53fc5e7cabef7350282aaeb4a3dc8342271a3417291a140b5e7acc86c646097111930750251f1e08341618e89813c507b5205038e607d26277056babf2679c4f41a5c2570b83e06d7b28beae6e0d43b16ddf5151706007fcaa9a9d6fcaa1ee85735fccf4f58365d96e084e11d3bbd19059930a8a97758e3dc4cc4ff272a696fb1e103e4e70753987b09839f3d4eaf416e364dccb76ef500a2c09cb67a3318ac55d7ce62f1e0e408d047e0a1f9193e3055b9b2847a36bf57f2578deb4f6707919eda5f9e56cdc003a3114d3cba9702e61591de98c18a2634c9094d4775b2e6cd745a7b82fc7e3c94efebb37b611abd859fa00ed0dc3401fbfb33859facfac7fdee072e8fc7284c96dfaaa1d4734271af04aedbbc3ee3f5243dbff13b6e7a6ea327ce20eaa41a8c3419068a7bec9f363cfceb964016021c523668bf6df9508e7813bda16b68229feb2563d070ed23780865bada3391539c5f698b57f456594d50397741b0f19ac0d8ea763a92593a972280715b93788f7dd6750b67514fa803930f0cc428ec39c13d8ba3c7a5708c034924a33f9f9218252a747c2882202a5a83a9af8e6171996b156b0b1709afadd0c34426c5b562eb20eb32ae2f8f3daad2bce7223f8168a8dff97594c40e6eb1f50f283ae1fe6aecc43bef306bd17d525ddcf21b479ff71875ff1dfb4639dd8bc4184205d19a1f2dc0743ce4042d18f8d5f8776a351ba12d08f655a38b35588dafcb82a9f57faa40607650817d80fe6a6c66930ffe4d804d8d0055a676c58c2b56ad497992a29d431de07529e78596aca425325f881df91e92e64fda36c143e4e2aaf6256f3cbf0c89c7209a8acff622b9e123ae77e84096f229b49ecf6b7bee029", "isRememberEnabled": true, "rememberDurationInDays": 0, "staticryptSaltUniqueVariableName": "c4963f572944bc95de2eda70a65ca3d2" };

        // you can edit these values to customize some of the behavior of StatiCrypt
        const templateConfig = {
            rememberExpirationKey: "staticrypt_expiration",
            rememberPassphraseKey: "staticrypt_passphrase",
            replaceHtmlCallback: null,
            clearLocalStorageCallback: null,
        };

        // init the staticrypt engine
        const staticrypt = staticryptInitiator.init(staticryptConfig, templateConfig);

        // try to automatically decrypt on load if there is a saved password
        window.onload = async function () {
            const { isSuccessful } = await staticrypt.handleDecryptOnLoad();

            // if we didn't decrypt anything on load, show the password prompt. Otherwise the content has already been
            // replaced, no need to do anything
            if (!isSuccessful) {
                // hide loading screen
                document.getElementById("staticrypt_loading").classList.add("hidden");
                document.getElementById("staticrypt_content").classList.remove("hidden");
                document.getElementById("staticrypt-password").focus();

                // show the remember me checkbox
                if (isRememberEnabled) {
                    document.getElementById("staticrypt-remember-label").classList.remove("hidden");
                }
            }
        };

        // toggle password visibility
        const toggleIcon = document.querySelector(".staticrypt-toggle-password-visibility");
        // these two icons are coming from FontAwesome
        const imgSrcEyeClosed =
            "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNTEyIj48IS0tIUZvbnQgQXdlc29tZSBGcmVlIDYuNS4yIGJ5IEBmb250YXdlc29tZSAtIGh0dHBzOi8vZm9udGF3ZXNvbWUuY29tIExpY2Vuc2UgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbS9saWNlbnNlL2ZyZWUgQ29weXJpZ2h0IDIwMjQgRm9udGljb25zLCBJbmMuLS0+PHBhdGggZD0iTTM4LjggNS4xQzI4LjQtMy4xIDEzLjMtMS4yIDUuMSA5LjJTLTEuMiAzNC43IDkuMiA0Mi45bDU5MiA0NjRjMTAuNCA4LjIgMjUuNSA2LjMgMzMuNy00LjFzNi4zLTI1LjUtNC4xLTMzLjdMNTI1LjYgMzg2LjdjMzkuNi00MC42IDY2LjQtODYuMSA3OS45LTExOC40YzMuMy03LjkgMy4zLTE2LjcgMC0yNC42Yy0xNC45LTM1LjctNDYuMi04Ny43LTkzLTEzMS4xQzQ2NS41IDY4LjggNDAwLjggMzIgMzIwIDMyYy02OC4yIDAtMTI1IDI2LjMtMTY5LjMgNjAuOEwzOC44IDUuMXpNMjIzLjEgMTQ5LjVDMjQ4LjYgMTI2LjIgMjgyLjcgMTEyIDMyMCAxMTJjNzkuNSAwIDE0NCA2NC41IDE0NCAxNDRjMCAyNC45LTYuMyA0OC4zLTE3LjQgNjguN0w0MDggMjk0LjVjOC40LTE5LjMgMTAuNi00MS40IDQuOC02My4zYy0xMS4xLTQxLjUtNDcuOC02OS40LTg4LjYtNzEuMWMtNS44LS4yLTkuMiA2LjEtNy40IDExLjdjMi4xIDYuNCAzLjMgMTMuMiAzLjMgMjAuM2MwIDEwLjItMi40IDE5LjgtNi42IDI4LjNsLTkwLjMtNzAuOHpNMzczIDM4OS45Yy0xNi40IDYuNS0zNC4zIDEwLjEtNTMgMTAuMWMtNzkuNSAwLTE0NC02NC41LTE0NC0xNDRjMC02LjkgLjUtMTMuNiAxLjQtMjAuMkw4My4xIDE2MS41QzYwLjMgMTkxLjIgNDQgMjIwLjggMzQuNSAyNDMuN2MtMy4zIDcuOS0zLjMgMTYuNyAwIDI0LjZjMTQuOSAzNS43IDQ2LjIgODcuNyA5MyAxMzEuMUMxNzQuNSA0NDMuMiAyMzkuMiA0ODAgMzIwIDQ4MGM0Ny44IDAgODkuOS0xMi45IDEyNi4yLTMyLjVMMzczIDM4OS45eiIvPjwvc3ZnPg==";
        const imgSrcEyeOpened =
            "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NzYgNTEyIj48IS0tIUZvbnQgQXdlc29tZSBGcmVlIDYuNS4yIGJ5IEBmb250YXdlc29tZSAtIGh0dHBzOi8vZm9udGF3ZXNvbWUuY29tIExpY2Vuc2UgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbS9saWNlbnNlL2ZyZWUgQ29weXJpZ2h0IDIwMjQgRm9udGljb25zLCBJbmMuLS0+PHBhdGggZD0iTTI4OCAzMmMtODAuOCAwLTE0NS41IDM2LjgtMTkyLjYgODAuNkM0OC42IDE1NiAxNy4zIDIwOCAyLjUgMjQzLjdjLTMuMyA3LjktMy4zIDE2LjcgMCAyNC42QzE3LjMgMzA0IDQ4LjYgMzU2IDk1LjQgMzk5LjRDMTQyLjUgNDQzLjIgMjA3LjIgNDgwIDI4OCA0ODBzMTQ1LjUtMzYuOCAxOTIuNi04MC42YzQ2LjgtNDMuNSA3OC4xLTk1LjQgOTMtMTMxLjFjMy4zLTcuOSAzLjMtMTYuNyAwLTI0LjZjLTE0LjktMzUuNy00Ni4yLTg3LjctOTMtMTMxLjFDNDMzLjUgNjguOCAzNjguOCAzMiAyODggMzJ6TTE0NCAyNTZhMTQ0IDE0NCAwIDEgMSAyODggMCAxNDQgMTQ0IDAgMSAxIC0yODggMHptMTQ0LTY0YzAgMzUuMy0yOC43IDY0LTY0IDY0Yy03LjEgMC0xMy45LTEuMi0yMC4zLTMuM2MtNS41LTEuOC0xMS45IDEuNi0xMS43IDcuNGMuMyA2LjkgMS4zIDEzLjggMy4yIDIwLjdjMTMuNyA1MS4yIDY2LjQgODEuNiAxMTcuNiA2Ny45czgxLjYtNjYuNCA2Ny45LTExNy42Yy0xMS4xLTQxLjUtNDcuOC02OS40LTg4LjYtNzEuMWMtNS44LS4yLTkuMiA2LjEtNy40IDExLjdjMi4xIDYuNCAzLjMgMTMuMiAzLjMgMjAuM3oiLz48L3N2Zz4=";
        toggleIcon.addEventListener("click", function () {
            const passwordInput = document.getElementById("staticrypt-password");
            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                toggleIcon.src = imgSrcEyeOpened;
                toggleIcon.alt = templateToggleAltHide;
                toggleIcon.title = templateToggleAltHide;
            } else {
                passwordInput.type = "password";
                toggleIcon.src = imgSrcEyeClosed;
                toggleIcon.alt = templateToggleAltShow;
                toggleIcon.title = templateToggleAltShow;
            }
        });

        // handle password form submission
        document.getElementById("staticrypt-form").addEventListener("submit", async function (e) {
            e.preventDefault();

            const password = document.getElementById("staticrypt-password").value,
                isRememberChecked = document.getElementById("staticrypt-remember").checked;

            const { isSuccessful } = await staticrypt.handleDecryptionOfPage(password, isRememberChecked);

            if (!isSuccessful) {
                alert(templateError);
            }
        });
    </script>
</body>

</html>
