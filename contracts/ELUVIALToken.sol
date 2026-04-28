// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./FixedSupplyUtilityToken.sol";

contract ELUVIALToken is FixedSupplyUtilityToken {
    constructor(
        uint256 totalSupply_,
        address initialOwner,
        bool burnEnabled_
    )
        FixedSupplyUtilityToken(
            "ELUVIAL",
            "ELUVIAL",
            totalSupply_,
            initialOwner,
            burnEnabled_
        )
    {}
}
