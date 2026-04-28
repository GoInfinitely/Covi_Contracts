// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./FixedSupplyUtilityToken.sol";

contract COVIToken is FixedSupplyUtilityToken {
    constructor(
        uint256 totalSupply_,
        address initialOwner,
        bool burnEnabled_
    )
        FixedSupplyUtilityToken(
            "COVI",
            "COVI",
            totalSupply_,
            initialOwner,
            burnEnabled_
        )
    {}
}
