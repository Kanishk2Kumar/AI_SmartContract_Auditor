[![Solidity logo](https://docs.soliditylang.org/en/v0.8.30/_static/img/logo.svg)](https://soliditylang.org/)[{skip to content}](https://docs.soliditylang.org/en/v0.8.30/#content)

- [Home](https://docs.soliditylang.org/en/v0.8.30/#)
- Solidity
- [Edit on GitHub](https://github.com/ethereum/solidity/blob/develop/docs/index.rst)

* * *

# Solidity [](https://docs.soliditylang.org/en/v0.8.30/\#solidity "Link to this heading")

Solidity is an object-oriented, high-level language for implementing smart contracts.
Smart contracts are programs that govern the behavior of accounts within the Ethereum state.

Solidity is a [curly-bracket language](https://en.wikipedia.org/wiki/List_of_programming_languages_by_type#Curly_bracket_languages) designed to target the Ethereum Virtual Machine (EVM).
It is influenced by C++, Python, and JavaScript.
You can find more details about which languages Solidity has been inspired by in the [language influences](https://docs.soliditylang.org/en/v0.8.30/language-influences.html) section.

Solidity is statically typed, supports inheritance, libraries, and complex user-defined types, among other features.

With Solidity, you can create contracts for uses such as voting, crowdfunding, blind auctions, and multi-signature wallets.

When deploying contracts, you should use the latest released version of Solidity.
Apart from exceptional cases, only the latest version receives
[security fixes](https://github.com/ethereum/solidity/security/policy#supported-versions).
Furthermore, breaking changes, as well as new features, are introduced regularly.
We currently use a 0.y.z version number [to indicate this fast pace of change](https://semver.org/#spec-item-4).

Warning

Solidity recently released the 0.8.x version that introduced a lot of breaking changes.
Make sure you read [the full list](https://docs.soliditylang.org/en/v0.8.30/080-breaking-changes.html).

Ideas for improving Solidity or this documentation are always welcome,
read our [contributors guide](https://docs.soliditylang.org/en/v0.8.30/contributing.html) for more details.

Hint

You can download this documentation as PDF, HTML or Epub
by clicking on the versions flyout menu in the bottom-right corner and selecting the preferred download format.

## Getting Started [](https://docs.soliditylang.org/en/v0.8.30/\#getting-started "Link to this heading")

**1\. Understand the Smart Contract Basics**

If you are new to the concept of smart contracts, we recommend you to get started by digging into the “Introduction to Smart Contracts” section, which covers the following:

- [A simple example smart contract](https://docs.soliditylang.org/en/v0.8.30/introduction-to-smart-contracts.html#simple-smart-contract) written in Solidity.

- [Blockchain Basics](https://docs.soliditylang.org/en/v0.8.30/introduction-to-smart-contracts.html#blockchain-basics).

- [The Ethereum Virtual Machine](https://docs.soliditylang.org/en/v0.8.30/introduction-to-smart-contracts.html#the-ethereum-virtual-machine).


**2\. Get to Know Solidity**

Once you are accustomed to the basics, we recommend you read the [“Solidity by Example”](https://docs.soliditylang.org/en/v0.8.30/solidity-by-example.html)
and “Language Description” sections to understand the core concepts of the language.

**3\. Install the Solidity Compiler**

There are various ways to install the Solidity compiler,
simply choose your preferred option and follow the steps outlined on the [installation page](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#installing-solidity).

Hint

You can try out code examples directly in your browser with the
[Remix IDE](https://remix.ethereum.org/).
Remix is a web browser-based IDE that allows you to write, deploy and administer Solidity smart contracts,
without the need to install Solidity locally.

Warning

As humans write software, it can have bugs.
Therefore, you should follow established software development best practices when writing your smart contracts.
This includes code review, testing, audits, and correctness proofs.
Smart contract users are sometimes more confident with code than their authors,
and blockchains and smart contracts have their own unique issues to watch out for,
so before working on production code, make sure you read the [Security Considerations](https://docs.soliditylang.org/en/v0.8.30/security-considerations.html#security-considerations) section.

**4\. Learn More**

If you want to learn more about building decentralized applications on Ethereum,
the [Ethereum Developer Resources](https://ethereum.org/en/developers/) can help you with further general documentation around Ethereum,
and a wide selection of tutorials, tools, and development frameworks.

If you have any questions, you can try searching for answers or asking on the
[Ethereum StackExchange](https://ethereum.stackexchange.com/),
or our [Gitter channel](https://gitter.im/ethereum/solidity).

## Translations [](https://docs.soliditylang.org/en/v0.8.30/\#translations "Link to this heading")

Community contributors help translate this documentation into several languages.
Note that they have varying degrees of completeness and up-to-dateness.
The English version stands as a reference.

You can switch between languages by clicking on the flyout menu in the bottom-left corner
and selecting the preferred language.

- [Chinese](https://docs.soliditylang.org/zh-cn/latest/)

- [French](https://docs.soliditylang.org/fr/latest/)

- [Indonesian](https://github.com/solidity-docs/id-indonesian)

- [Japanese](https://github.com/solidity-docs/ja-japanese)

- [Korean](https://github.com/solidity-docs/ko-korean)

- [Persian](https://github.com/solidity-docs/fa-persian)

- [Russian](https://github.com/solidity-docs/ru-russian)

- [Spanish](https://github.com/solidity-docs/es-spanish)

- [Turkish](https://docs.soliditylang.org/tr/latest/)


Note

We set up a GitHub organization and translation workflow to help streamline the community efforts.
Please refer to the translation guide in the [solidity-docs org](https://github.com/solidity-docs)
for information on how to start a new language or contribute to the community translations.

# Contents [](https://docs.soliditylang.org/en/v0.8.30/\#contents "Link to this heading")

[Keyword Index](https://docs.soliditylang.org/en/v0.8.30/genindex.html), [Search Page](https://docs.soliditylang.org/en/v0.8.30/search.html)

Basics

- [Introduction to Smart Contracts](https://docs.soliditylang.org/en/v0.8.30/introduction-to-smart-contracts.html)
  - [A Simple Smart Contract](https://docs.soliditylang.org/en/v0.8.30/introduction-to-smart-contracts.html#a-simple-smart-contract)
  - [Blockchain Basics](https://docs.soliditylang.org/en/v0.8.30/introduction-to-smart-contracts.html#blockchain-basics)
  - [The Ethereum Virtual Machine](https://docs.soliditylang.org/en/v0.8.30/introduction-to-smart-contracts.html#index-6)
- [Solidity by Example](https://docs.soliditylang.org/en/v0.8.30/solidity-by-example.html)
  - [Voting](https://docs.soliditylang.org/en/v0.8.30/solidity-by-example.html#voting)
  - [Blind Auction](https://docs.soliditylang.org/en/v0.8.30/solidity-by-example.html#blind-auction)
  - [Safe Remote Purchase](https://docs.soliditylang.org/en/v0.8.30/solidity-by-example.html#safe-remote-purchase)
  - [Micropayment Channel](https://docs.soliditylang.org/en/v0.8.30/solidity-by-example.html#micropayment-channel)
  - [Modular Contracts](https://docs.soliditylang.org/en/v0.8.30/solidity-by-example.html#modular-contracts)
- [Installing the Solidity Compiler](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html)
  - [Versioning](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#versioning)
  - [Remix](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#remix)
  - [npm / Node.js](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#npm-node-js)
  - [Docker](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#docker)
  - [Linux Packages](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#linux-packages)
  - [macOS Packages](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#macos-packages)
  - [Static Binaries](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#static-binaries)
  - [Building from Source](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#building-from-source)
  - [CMake Options](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#cmake-options)
  - [The Version String in Detail](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#the-version-string-in-detail)
  - [Important Information About Versioning](https://docs.soliditylang.org/en/v0.8.30/installing-solidity.html#important-information-about-versioning)

Language Description

- [Layout of a Solidity Source File](https://docs.soliditylang.org/en/v0.8.30/layout-of-source-files.html)
  - [SPDX License Identifier](https://docs.soliditylang.org/en/v0.8.30/layout-of-source-files.html#spdx-license-identifier)
  - [Pragmas](https://docs.soliditylang.org/en/v0.8.30/layout-of-source-files.html#pragmas)
  - [Importing other Source Files](https://docs.soliditylang.org/en/v0.8.30/layout-of-source-files.html#importing-other-source-files)
  - [Comments](https://docs.soliditylang.org/en/v0.8.30/layout-of-source-files.html#comments)
- [Structure of a Contract](https://docs.soliditylang.org/en/v0.8.30/structure-of-a-contract.html)
  - [State Variables](https://docs.soliditylang.org/en/v0.8.30/structure-of-a-contract.html#state-variables)
  - [Functions](https://docs.soliditylang.org/en/v0.8.30/structure-of-a-contract.html#functions)
  - [Function Modifiers](https://docs.soliditylang.org/en/v0.8.30/structure-of-a-contract.html#function-modifiers)
  - [Events](https://docs.soliditylang.org/en/v0.8.30/structure-of-a-contract.html#events)
  - [Errors](https://docs.soliditylang.org/en/v0.8.30/structure-of-a-contract.html#errors)
  - [Struct Types](https://docs.soliditylang.org/en/v0.8.30/structure-of-a-contract.html#struct-types)
  - [Enum Types](https://docs.soliditylang.org/en/v0.8.30/structure-of-a-contract.html#enum-types)
- [Types](https://docs.soliditylang.org/en/v0.8.30/types.html)
  - [Value Types](https://docs.soliditylang.org/en/v0.8.30/types.html#value-types)
  - [Reference Types](https://docs.soliditylang.org/en/v0.8.30/types.html#reference-types)
  - [Mapping Types](https://docs.soliditylang.org/en/v0.8.30/types.html#mapping-types)
  - [Operators](https://docs.soliditylang.org/en/v0.8.30/types.html#operators)
  - [Conversions between Elementary Types](https://docs.soliditylang.org/en/v0.8.30/types.html#conversions-between-elementary-types)
  - [Conversions between Literals and Elementary Types](https://docs.soliditylang.org/en/v0.8.30/types.html#conversions-between-literals-and-elementary-types)
- [Units and Globally Available Variables](https://docs.soliditylang.org/en/v0.8.30/units-and-global-variables.html)
  - [Ether Units](https://docs.soliditylang.org/en/v0.8.30/units-and-global-variables.html#ether-units)
  - [Time Units](https://docs.soliditylang.org/en/v0.8.30/units-and-global-variables.html#time-units)
  - [Special Variables and Functions](https://docs.soliditylang.org/en/v0.8.30/units-and-global-variables.html#special-variables-and-functions)
  - [Reserved Keywords](https://docs.soliditylang.org/en/v0.8.30/units-and-global-variables.html#reserved-keywords)
- [Expressions and Control Structures](https://docs.soliditylang.org/en/v0.8.30/control-structures.html)
  - [Control Structures](https://docs.soliditylang.org/en/v0.8.30/control-structures.html#control-structures)
  - [Function Calls](https://docs.soliditylang.org/en/v0.8.30/control-structures.html#function-calls)
  - [Creating Contracts via `new`](https://docs.soliditylang.org/en/v0.8.30/control-structures.html#creating-contracts-via-new)
  - [Order of Evaluation of Expressions](https://docs.soliditylang.org/en/v0.8.30/control-structures.html#order-of-evaluation-of-expressions)
  - [Assignment](https://docs.soliditylang.org/en/v0.8.30/control-structures.html#assignment)
  - [Scoping and Declarations](https://docs.soliditylang.org/en/v0.8.30/control-structures.html#scoping-and-declarations)
  - [Checked or Unchecked Arithmetic](https://docs.soliditylang.org/en/v0.8.30/control-structures.html#checked-or-unchecked-arithmetic)
  - [Error handling: Assert, Require, Revert and Exceptions](https://docs.soliditylang.org/en/v0.8.30/control-structures.html#error-handling-assert-require-revert-and-exceptions)
- [Contracts](https://docs.soliditylang.org/en/v0.8.30/contracts.html)
  - [Creating Contracts](https://docs.soliditylang.org/en/v0.8.30/contracts.html#creating-contracts)
  - [Visibility and Getters](https://docs.soliditylang.org/en/v0.8.30/contracts.html#visibility-and-getters)
  - [Function Modifiers](https://docs.soliditylang.org/en/v0.8.30/contracts.html#function-modifiers)
  - [Transient Storage](https://docs.soliditylang.org/en/v0.8.30/contracts.html#transient-storage)
  - [Composability of Smart Contracts and the Caveats of Transient Storage](https://docs.soliditylang.org/en/v0.8.30/contracts.html#composability-of-smart-contracts-and-the-caveats-of-transient-storage)
  - [Constant and Immutable State Variables](https://docs.soliditylang.org/en/v0.8.30/contracts.html#constant-and-immutable-state-variables)
  - [Custom Storage Layout](https://docs.soliditylang.org/en/v0.8.30/contracts.html#custom-storage-layout)
  - [Functions](https://docs.soliditylang.org/en/v0.8.30/contracts.html#functions)
  - [Events](https://docs.soliditylang.org/en/v0.8.30/contracts.html#events)
  - [Custom Errors](https://docs.soliditylang.org/en/v0.8.30/contracts.html#custom-errors)
  - [Inheritance](https://docs.soliditylang.org/en/v0.8.30/contracts.html#inheritance)
  - [Abstract Contracts](https://docs.soliditylang.org/en/v0.8.30/contracts.html#abstract-contracts)
  - [Interfaces](https://docs.soliditylang.org/en/v0.8.30/contracts.html#interfaces)
  - [Libraries](https://docs.soliditylang.org/en/v0.8.30/contracts.html#libraries)
  - [Using For](https://docs.soliditylang.org/en/v0.8.30/contracts.html#using-for)
- [Inline Assembly](https://docs.soliditylang.org/en/v0.8.30/assembly.html)
  - [Example](https://docs.soliditylang.org/en/v0.8.30/assembly.html#example)
  - [Access to External Variables, Functions and Libraries](https://docs.soliditylang.org/en/v0.8.30/assembly.html#access-to-external-variables-functions-and-libraries)
  - [Things to Avoid](https://docs.soliditylang.org/en/v0.8.30/assembly.html#things-to-avoid)
  - [Conventions in Solidity](https://docs.soliditylang.org/en/v0.8.30/assembly.html#conventions-in-solidity)
  - [Advanced Safe Use of Memory](https://docs.soliditylang.org/en/v0.8.30/assembly.html#advanced-safe-use-of-memory)
- [Cheatsheet](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html)
  - [Order of Precedence of Operators](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#order-of-precedence-of-operators)
  - [ABI Encoding and Decoding Functions](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#abi-encoding-and-decoding-functions)
  - [Members of `bytes` and `string`](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#members-of-bytes-and-string)
  - [Members of `address`](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#members-of-address)
  - [Block and Transaction Properties](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#block-and-transaction-properties)
  - [Validations and Assertions](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#validations-and-assertions)
  - [Mathematical and Cryptographic Functions](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#mathematical-and-cryptographic-functions)
  - [Contract-related](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#contract-related)
  - [Type Information](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#type-information)
  - [Function Visibility Specifiers](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#function-visibility-specifiers)
  - [Modifiers](https://docs.soliditylang.org/en/v0.8.30/cheatsheet.html#modifiers)
- [Language Grammar](https://docs.soliditylang.org/en/v0.8.30/grammar.html)

Compiler

- [Using the Compiler](https://docs.soliditylang.org/en/v0.8.30/using-the-compiler.html)
  - [Using the Commandline Compiler](https://docs.soliditylang.org/en/v0.8.30/using-the-compiler.html#using-the-commandline-compiler)
  - [Setting the EVM Version to Target](https://docs.soliditylang.org/en/v0.8.30/using-the-compiler.html#setting-the-evm-version-to-target)
  - [Compiler Input and Output JSON Description](https://docs.soliditylang.org/en/v0.8.30/using-the-compiler.html#compiler-input-and-output-json-description)
- [Analysing the Compiler Output](https://docs.soliditylang.org/en/v0.8.30/analysing-compilation-output.html)
- [Solidity IR-based Codegen Changes](https://docs.soliditylang.org/en/v0.8.30/ir-breaking-changes.html)
  - [Semantic Only Changes](https://docs.soliditylang.org/en/v0.8.30/ir-breaking-changes.html#semantic-only-changes)
  - [Internals](https://docs.soliditylang.org/en/v0.8.30/ir-breaking-changes.html#internals)

Internals

- [Layout of State Variables in Storage and Transient Storage](https://docs.soliditylang.org/en/v0.8.30/internals/layout_in_storage.html)
  - [Mappings and Dynamic Arrays](https://docs.soliditylang.org/en/v0.8.30/internals/layout_in_storage.html#mappings-and-dynamic-arrays)
  - [JSON Output](https://docs.soliditylang.org/en/v0.8.30/internals/layout_in_storage.html#json-output)
- [Layout in Memory](https://docs.soliditylang.org/en/v0.8.30/internals/layout_in_memory.html)
  - [Differences to Layout in Storage](https://docs.soliditylang.org/en/v0.8.30/internals/layout_in_memory.html#differences-to-layout-in-storage)
- [Layout of Call Data](https://docs.soliditylang.org/en/v0.8.30/internals/layout_in_calldata.html)
- [Cleaning Up Variables](https://docs.soliditylang.org/en/v0.8.30/internals/variable_cleanup.html)
- [Source Mappings](https://docs.soliditylang.org/en/v0.8.30/internals/source_mappings.html)
- [The Optimizer](https://docs.soliditylang.org/en/v0.8.30/internals/optimizer.html)
  - [Benefits of Optimizing Solidity Code](https://docs.soliditylang.org/en/v0.8.30/internals/optimizer.html#benefits-of-optimizing-solidity-code)
  - [Differences between Optimized and Non-Optimized Code](https://docs.soliditylang.org/en/v0.8.30/internals/optimizer.html#differences-between-optimized-and-non-optimized-code)
  - [Optimizer Parameter Runs](https://docs.soliditylang.org/en/v0.8.30/internals/optimizer.html#optimizer-parameter-runs)
  - [Opcode-Based Optimizer Module](https://docs.soliditylang.org/en/v0.8.30/internals/optimizer.html#opcode-based-optimizer-module)
  - [Yul-Based Optimizer Module](https://docs.soliditylang.org/en/v0.8.30/internals/optimizer.html#yul-based-optimizer-module)
  - [Codegen-Based Optimizer Module](https://docs.soliditylang.org/en/v0.8.30/internals/optimizer.html#codegen-based-optimizer-module)
- [Contract Metadata](https://docs.soliditylang.org/en/v0.8.30/metadata.html)
  - [Encoding of the Metadata Hash in the Bytecode](https://docs.soliditylang.org/en/v0.8.30/metadata.html#encoding-of-the-metadata-hash-in-the-bytecode)
  - [Usage for Automatic Interface Generation and NatSpec](https://docs.soliditylang.org/en/v0.8.30/metadata.html#usage-for-automatic-interface-generation-and-natspec)
  - [Usage for Source Code Verification](https://docs.soliditylang.org/en/v0.8.30/metadata.html#usage-for-source-code-verification)
- [Contract ABI Specification](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html)
  - [Basic Design](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#basic-design)
  - [Function Selector](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#function-selector)
  - [Argument Encoding](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#argument-encoding)
  - [Types](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#types)
  - [Design Criteria for the Encoding](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#design-criteria-for-the-encoding)
  - [Formal Specification of the Encoding](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#formal-specification-of-the-encoding)
  - [Function Selector and Argument Encoding](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#function-selector-and-argument-encoding)
  - [Examples](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#examples)
  - [Use of Dynamic Types](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#use-of-dynamic-types)
  - [Events](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#events)
  - [Errors](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#errors)
  - [JSON](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#json)
  - [Strict Encoding Mode](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#strict-encoding-mode)
  - [Non-standard Packed Mode](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#non-standard-packed-mode)
  - [Encoding of Indexed Event Parameters](https://docs.soliditylang.org/en/v0.8.30/abi-spec.html#encoding-of-indexed-event-parameters)

Advisory content

- [Security Considerations](https://docs.soliditylang.org/en/v0.8.30/security-considerations.html)
  - [Pitfalls](https://docs.soliditylang.org/en/v0.8.30/security-considerations.html#pitfalls)
  - [Recommendations](https://docs.soliditylang.org/en/v0.8.30/security-considerations.html#recommendations)
- [List of Known Bugs](https://docs.soliditylang.org/en/v0.8.30/bugs.html)
- [Solidity v0.5.0 Breaking Changes](https://docs.soliditylang.org/en/v0.8.30/050-breaking-changes.html)
  - [Semantic Only Changes](https://docs.soliditylang.org/en/v0.8.30/050-breaking-changes.html#semantic-only-changes)
  - [Semantic and Syntactic Changes](https://docs.soliditylang.org/en/v0.8.30/050-breaking-changes.html#semantic-and-syntactic-changes)
  - [Explicitness Requirements](https://docs.soliditylang.org/en/v0.8.30/050-breaking-changes.html#explicitness-requirements)
  - [Deprecated Elements](https://docs.soliditylang.org/en/v0.8.30/050-breaking-changes.html#deprecated-elements)
  - [Interoperability With Older Contracts](https://docs.soliditylang.org/en/v0.8.30/050-breaking-changes.html#interoperability-with-older-contracts)
  - [Example](https://docs.soliditylang.org/en/v0.8.30/050-breaking-changes.html#example)
- [Solidity v0.6.0 Breaking Changes](https://docs.soliditylang.org/en/v0.8.30/060-breaking-changes.html)
  - [Changes the Compiler Might not Warn About](https://docs.soliditylang.org/en/v0.8.30/060-breaking-changes.html#changes-the-compiler-might-not-warn-about)
  - [Explicitness Requirements](https://docs.soliditylang.org/en/v0.8.30/060-breaking-changes.html#explicitness-requirements)
  - [Semantic and Syntactic Changes](https://docs.soliditylang.org/en/v0.8.30/060-breaking-changes.html#semantic-and-syntactic-changes)
  - [New Features](https://docs.soliditylang.org/en/v0.8.30/060-breaking-changes.html#new-features)
  - [Interface Changes](https://docs.soliditylang.org/en/v0.8.30/060-breaking-changes.html#interface-changes)
  - [How to update your code](https://docs.soliditylang.org/en/v0.8.30/060-breaking-changes.html#how-to-update-your-code)
- [Solidity v0.7.0 Breaking Changes](https://docs.soliditylang.org/en/v0.8.30/070-breaking-changes.html)
  - [Silent Changes of the Semantics](https://docs.soliditylang.org/en/v0.8.30/070-breaking-changes.html#silent-changes-of-the-semantics)
  - [Changes to the Syntax](https://docs.soliditylang.org/en/v0.8.30/070-breaking-changes.html#changes-to-the-syntax)
  - [Removal of Unused or Unsafe Features](https://docs.soliditylang.org/en/v0.8.30/070-breaking-changes.html#removal-of-unused-or-unsafe-features)
  - [Interface Changes](https://docs.soliditylang.org/en/v0.8.30/070-breaking-changes.html#interface-changes)
  - [How to update your code](https://docs.soliditylang.org/en/v0.8.30/070-breaking-changes.html#how-to-update-your-code)
- [Solidity v0.8.0 Breaking Changes](https://docs.soliditylang.org/en/v0.8.30/080-breaking-changes.html)
  - [Silent Changes of the Semantics](https://docs.soliditylang.org/en/v0.8.30/080-breaking-changes.html#silent-changes-of-the-semantics)
  - [New Restrictions](https://docs.soliditylang.org/en/v0.8.30/080-breaking-changes.html#new-restrictions)
  - [Interface Changes](https://docs.soliditylang.org/en/v0.8.30/080-breaking-changes.html#interface-changes)
  - [How to update your code](https://docs.soliditylang.org/en/v0.8.30/080-breaking-changes.html#how-to-update-your-code)

Additional Material

- [NatSpec Format](https://docs.soliditylang.org/en/v0.8.30/natspec-format.html)
  - [Documentation Example](https://docs.soliditylang.org/en/v0.8.30/natspec-format.html#documentation-example)
  - [Tags](https://docs.soliditylang.org/en/v0.8.30/natspec-format.html#tags)
  - [Documentation Output](https://docs.soliditylang.org/en/v0.8.30/natspec-format.html#documentation-output)
- [SMTChecker and Formal Verification](https://docs.soliditylang.org/en/v0.8.30/smtchecker.html)
  - [Tutorial](https://docs.soliditylang.org/en/v0.8.30/smtchecker.html#tutorial)
  - [SMTChecker Options and Tuning](https://docs.soliditylang.org/en/v0.8.30/smtchecker.html#smtchecker-options-and-tuning)
  - [Abstraction and False Positives](https://docs.soliditylang.org/en/v0.8.30/smtchecker.html#abstraction-and-false-positives)
  - [Real World Assumptions](https://docs.soliditylang.org/en/v0.8.30/smtchecker.html#real-world-assumptions)
- [Yul](https://docs.soliditylang.org/en/v0.8.30/yul.html)
  - [Motivation and High-level Description](https://docs.soliditylang.org/en/v0.8.30/yul.html#motivation-and-high-level-description)
  - [Simple Example](https://docs.soliditylang.org/en/v0.8.30/yul.html#simple-example)
  - [Stand-Alone Usage](https://docs.soliditylang.org/en/v0.8.30/yul.html#stand-alone-usage)
  - [Informal Description of Yul](https://docs.soliditylang.org/en/v0.8.30/yul.html#informal-description-of-yul)
  - [Specification of Yul](https://docs.soliditylang.org/en/v0.8.30/yul.html#specification-of-yul)
  - [Specification of Yul Object](https://docs.soliditylang.org/en/v0.8.30/yul.html#specification-of-yul-object)
  - [Yul Optimizer](https://docs.soliditylang.org/en/v0.8.30/yul.html#yul-optimizer)
  - [Complete ERC20 Example](https://docs.soliditylang.org/en/v0.8.30/yul.html#complete-erc20-example)
- [Import Path Resolution](https://docs.soliditylang.org/en/v0.8.30/path-resolution.html)
  - [Virtual Filesystem](https://docs.soliditylang.org/en/v0.8.30/path-resolution.html#virtual-filesystem)
  - [Imports](https://docs.soliditylang.org/en/v0.8.30/path-resolution.html#imports)
  - [Base Path and Include Paths](https://docs.soliditylang.org/en/v0.8.30/path-resolution.html#base-path-and-include-paths)
  - [Allowed Paths](https://docs.soliditylang.org/en/v0.8.30/path-resolution.html#allowed-paths)
  - [Import Remapping](https://docs.soliditylang.org/en/v0.8.30/path-resolution.html#import-remapping)
  - [Using URLs in imports](https://docs.soliditylang.org/en/v0.8.30/path-resolution.html#using-urls-in-imports)

Resources

- [Style Guide](https://docs.soliditylang.org/en/v0.8.30/style-guide.html)
  - [Introduction](https://docs.soliditylang.org/en/v0.8.30/style-guide.html#introduction)
  - [Code Layout](https://docs.soliditylang.org/en/v0.8.30/style-guide.html#code-layout)
  - [Order of Layout](https://docs.soliditylang.org/en/v0.8.30/style-guide.html#order-of-layout)
  - [Naming Conventions](https://docs.soliditylang.org/en/v0.8.30/style-guide.html#naming-conventions)
  - [NatSpec](https://docs.soliditylang.org/en/v0.8.30/style-guide.html#natspec)
- [Common Patterns](https://docs.soliditylang.org/en/v0.8.30/common-patterns.html)
  - [Withdrawal from Contracts](https://docs.soliditylang.org/en/v0.8.30/common-patterns.html#withdrawal-from-contracts)
  - [Restricting Access](https://docs.soliditylang.org/en/v0.8.30/common-patterns.html#restricting-access)
  - [State Machine](https://docs.soliditylang.org/en/v0.8.30/common-patterns.html#state-machine)
- [Resources](https://docs.soliditylang.org/en/v0.8.30/resources.html)
  - [General Resources](https://docs.soliditylang.org/en/v0.8.30/resources.html#general-resources)
  - [Integrated (Ethereum) Development Environments](https://docs.soliditylang.org/en/v0.8.30/resources.html#integrated-ethereum-development-environments)
  - [Editor Integrations](https://docs.soliditylang.org/en/v0.8.30/resources.html#editor-integrations)
  - [Solidity Tools](https://docs.soliditylang.org/en/v0.8.30/resources.html#solidity-tools)
  - [Third-Party Solidity Parsers and Grammars](https://docs.soliditylang.org/en/v0.8.30/resources.html#third-party-solidity-parsers-and-grammars)
- [Contributing](https://docs.soliditylang.org/en/v0.8.30/contributing.html)
  - [Team Calls](https://docs.soliditylang.org/en/v0.8.30/contributing.html#team-calls)
  - [How to Report Issues](https://docs.soliditylang.org/en/v0.8.30/contributing.html#how-to-report-issues)
  - [Workflow for Pull Requests](https://docs.soliditylang.org/en/v0.8.30/contributing.html#workflow-for-pull-requests)
  - [Running the Compiler Tests](https://docs.soliditylang.org/en/v0.8.30/contributing.html#running-the-compiler-tests)
  - [Running the Fuzzer via AFL](https://docs.soliditylang.org/en/v0.8.30/contributing.html#running-the-fuzzer-via-afl)
  - [Whiskers](https://docs.soliditylang.org/en/v0.8.30/contributing.html#whiskers)
  - [Documentation Style Guide](https://docs.soliditylang.org/en/v0.8.30/contributing.html#documentation-style-guide)
  - [Solidity Language Design](https://docs.soliditylang.org/en/v0.8.30/contributing.html#solidity-language-design)
- [Language Influences](https://docs.soliditylang.org/en/v0.8.30/language-influences.html)
- [Solidity Brand Guide](https://docs.soliditylang.org/en/v0.8.30/brand-guide.html)
  - [The Solidity Brand](https://docs.soliditylang.org/en/v0.8.30/brand-guide.html#the-solidity-brand)
  - [Solidity Brand Name](https://docs.soliditylang.org/en/v0.8.30/brand-guide.html#solidity-brand-name)
  - [Solidity Logo License](https://docs.soliditylang.org/en/v0.8.30/brand-guide.html#solidity-logo-license)
  - [Solidity Logo Guidelines](https://docs.soliditylang.org/en/v0.8.30/brand-guide.html#solidity-logo-guidelines)
  - [Credits](https://docs.soliditylang.org/en/v0.8.30/brand-guide.html#credits)

Languages**[en](https://docs.soliditylang.org/en/v0.8.30/)**[fr](https://docs.soliditylang.org/fr/v0.8.30/)[ja](https://docs.soliditylang.org/ja/v0.8.30/)[tr](https://docs.soliditylang.org/tr/v0.8.30/)[zh-cn](https://docs.soliditylang.org/zh-cn/v0.8.30/)Versions[latest](https://docs.soliditylang.org/en/latest/)[stable](https://docs.soliditylang.org/en/stable/)**[v0.8.30](https://docs.soliditylang.org/en/v0.8.30/)**[v0.8.29](https://docs.soliditylang.org/en/v0.8.29/)[v0.8.28](https://docs.soliditylang.org/en/v0.8.28/)[v0.8.27](https://docs.soliditylang.org/en/v0.8.27/)[v0.8.26](https://docs.soliditylang.org/en/v0.8.26/)[v0.8.25](https://docs.soliditylang.org/en/v0.8.25/)[v0.8.24](https://docs.soliditylang.org/en/v0.8.24/)[v0.8.23](https://docs.soliditylang.org/en/v0.8.23/)[v0.8.22](https://docs.soliditylang.org/en/v0.8.22/)[v0.8.21](https://docs.soliditylang.org/en/v0.8.21/)[v0.8.20](https://docs.soliditylang.org/en/v0.8.20/)[v0.8.19](https://docs.soliditylang.org/en/v0.8.19/)[v0.8.18](https://docs.soliditylang.org/en/v0.8.18/)[v0.8.17](https://docs.soliditylang.org/en/v0.8.17/)[v0.8.16](https://docs.soliditylang.org/en/v0.8.16/)[v0.8.15](https://docs.soliditylang.org/en/v0.8.15/)[v0.8.14](https://docs.soliditylang.org/en/v0.8.14/)[v0.8.13](https://docs.soliditylang.org/en/v0.8.13/)[v0.8.12](https://docs.soliditylang.org/en/v0.8.12/)[v0.8.11](https://docs.soliditylang.org/en/v0.8.11/)[v0.8.10](https://docs.soliditylang.org/en/v0.8.10/)[v0.8.9](https://docs.soliditylang.org/en/v0.8.9/)[v0.8.8](https://docs.soliditylang.org/en/v0.8.8/)[v0.8.7](https://docs.soliditylang.org/en/v0.8.7/)[v0.8.6](https://docs.soliditylang.org/en/v0.8.6/)[v0.8.5](https://docs.soliditylang.org/en/v0.8.5/)[v0.8.4](https://docs.soliditylang.org/en/v0.8.4/)[v0.8.3](https://docs.soliditylang.org/en/v0.8.3/)[v0.8.2](https://docs.soliditylang.org/en/v0.8.2/)[v0.8.1](https://docs.soliditylang.org/en/v0.8.1/)[v0.8.0](https://docs.soliditylang.org/en/v0.8.0/)[v0.7.6](https://docs.soliditylang.org/en/v0.7.6/)[v0.7.5](https://docs.soliditylang.org/en/v0.7.5/)[v0.7.4](https://docs.soliditylang.org/en/v0.7.4/)[v0.7.3](https://docs.soliditylang.org/en/v0.7.3/)[v0.7.2](https://docs.soliditylang.org/en/v0.7.2/)[v0.7.1](https://docs.soliditylang.org/en/v0.7.1/)[v0.7.0](https://docs.soliditylang.org/en/v0.7.0/)[v0.6.12](https://docs.soliditylang.org/en/v0.6.12/)[v0.6.11](https://docs.soliditylang.org/en/v0.6.11/)[v0.6.10](https://docs.soliditylang.org/en/v0.6.10/)[v0.6.9](https://docs.soliditylang.org/en/v0.6.9/)[v0.6.8](https://docs.soliditylang.org/en/v0.6.8/)[v0.6.7](https://docs.soliditylang.org/en/v0.6.7/)[v0.6.6](https://docs.soliditylang.org/en/v0.6.6/)[v0.6.5](https://docs.soliditylang.org/en/v0.6.5/)[v0.6.4](https://docs.soliditylang.org/en/v0.6.4/)[v0.6.3](https://docs.soliditylang.org/en/v0.6.3/)[v0.6.2](https://docs.soliditylang.org/en/v0.6.2/)[v0.6.1](https://docs.soliditylang.org/en/v0.6.1/)[v0.6.0](https://docs.soliditylang.org/en/v0.6.0/)[v0.5.17](https://docs.soliditylang.org/en/v0.5.17/)[v0.5.16](https://docs.soliditylang.org/en/v0.5.16/)[v0.5.15](https://docs.soliditylang.org/en/v0.5.15/)[v0.5.14](https://docs.soliditylang.org/en/v0.5.14/)[v0.5.13](https://docs.soliditylang.org/en/v0.5.13/)[v0.5.12](https://docs.soliditylang.org/en/v0.5.12/)[v0.5.11](https://docs.soliditylang.org/en/v0.5.11/)[v0.5.10](https://docs.soliditylang.org/en/v0.5.10/)[v0.5.9](https://docs.soliditylang.org/en/v0.5.9/)[v0.5.8](https://docs.soliditylang.org/en/v0.5.8/)[v0.5.7](https://docs.soliditylang.org/en/v0.5.7/)[v0.5.6](https://docs.soliditylang.org/en/v0.5.6/)[v0.5.5](https://docs.soliditylang.org/en/v0.5.5/)[v0.5.4](https://docs.soliditylang.org/en/v0.5.4/)[v0.5.3](https://docs.soliditylang.org/en/v0.5.3/)[v0.5.2](https://docs.soliditylang.org/en/v0.5.2/)[v0.5.1](https://docs.soliditylang.org/en/v0.5.1/)[v0.5.0](https://docs.soliditylang.org/en/v0.5.0/)[v0.4.26](https://docs.soliditylang.org/en/v0.4.26/)[v0.4.25](https://docs.soliditylang.org/en/v0.4.25/)[v0.4.24](https://docs.soliditylang.org/en/v0.4.24/)[v0.4.23](https://docs.soliditylang.org/en/v0.4.23/)[v0.4.22](https://docs.soliditylang.org/en/v0.4.22/)[v0.4.21](https://docs.soliditylang.org/en/v0.4.21/)[v0.4.20](https://docs.soliditylang.org/en/v0.4.20/)[v0.4.19](https://docs.soliditylang.org/en/v0.4.19/)[v0.4.18](https://docs.soliditylang.org/en/v0.4.18/)[v0.4.17](https://docs.soliditylang.org/en/v0.4.17/)[v0.4.16](https://docs.soliditylang.org/en/v0.4.16/)[v0.4.15](https://docs.soliditylang.org/en/v0.4.15/)[v0.4.14](https://docs.soliditylang.org/en/v0.4.14/)[v0.4.13](https://docs.soliditylang.org/en/v0.4.13/)[v0.4.12](https://docs.soliditylang.org/en/v0.4.12/)[v0.4.11](https://docs.soliditylang.org/en/v0.4.11/)[v0.4.10](https://docs.soliditylang.org/en/v0.4.10/)[v0.4.9](https://docs.soliditylang.org/en/v0.4.9/)[v0.4.8](https://docs.soliditylang.org/en/v0.4.8/)[v0.4.7](https://docs.soliditylang.org/en/v0.4.7/)[v0.4.6](https://docs.soliditylang.org/en/v0.4.6/)[v0.4.5](https://docs.soliditylang.org/en/v0.4.5/)[v0.4.4](https://docs.soliditylang.org/en/v0.4.4/)[v0.4.3](https://docs.soliditylang.org/en/v0.4.3/)[v0.4.2](https://docs.soliditylang.org/en/v0.4.2/)[v0.4.1](https://docs.soliditylang.org/en/v0.4.1/)[v0.4.0](https://docs.soliditylang.org/en/v0.4.0/)[v0.3.6](https://docs.soliditylang.org/en/v0.3.6/)[v0.3.5](https://docs.soliditylang.org/en/v0.3.5/)[v0.3.4](https://docs.soliditylang.org/en/v0.3.4/)[v0.3.3](https://docs.soliditylang.org/en/v0.3.3/)[v0.3.2](https://docs.soliditylang.org/en/v0.3.2/)[v0.3.1](https://docs.soliditylang.org/en/v0.3.1/)[v0.3.0](https://docs.soliditylang.org/en/v0.3.0/)[v0.2.2](https://docs.soliditylang.org/en/v0.2.2/)[v0.2.1](https://docs.soliditylang.org/en/v0.2.1/)[v0.2.0](https://docs.soliditylang.org/en/v0.2.0/)[v0.1.7](https://docs.soliditylang.org/en/v0.1.7/)[v0.1.6](https://docs.soliditylang.org/en/v0.1.6/)[v0.1.5](https://docs.soliditylang.org/en/v0.1.5/)[v0.1.4](https://docs.soliditylang.org/en/v0.1.4/)[v0.1.3](https://docs.soliditylang.org/en/v0.1.3/)[v0.1.2](https://docs.soliditylang.org/en/v0.1.2/)[develop](https://docs.soliditylang.org/en/develop/)[breaking](https://docs.soliditylang.org/en/breaking/)Downloads[PDF](https://docs.soliditylang.org/_/downloads/en/v0.8.30/pdf/)[EPUB](https://docs.soliditylang.org/_/downloads/en/v0.8.30/epub/)On Read the Docs[Project Home](https://app.readthedocs.org/projects/solidity/?utm_source=solidity&utm_content=flyout)[Builds](https://app.readthedocs.org/projects/solidity/builds/?utm_source=solidity&utm_content=flyout)Search

* * *

[Addons documentation](https://docs.readthedocs.io/page/addons.html?utm_source=solidity&utm_content=flyout) ― Hosted by
[Read the Docs](https://about.readthedocs.com/?utm_source=solidity&utm_content=flyout)