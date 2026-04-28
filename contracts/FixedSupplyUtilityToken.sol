// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title FixedSupplyUtilityToken
 * @notice Fixed-supply ERC-20 utility token with optional owner-only burn.
 * @dev No mint function is exposed after deployment.
 */
contract FixedSupplyUtilityToken is ERC20, Ownable {
    bool public immutable burnEnabled;

    event AdminBurn(address indexed operator, uint256 amount);

    constructor(
        string memory tokenName,
        string memory tokenSymbol,
        uint256 totalSupply_,
        address initialOwner,
        bool burnEnabled_
    ) ERC20(tokenName, tokenSymbol) Ownable(initialOwner) {
        require(totalSupply_ > 0, "Total supply must be > 0");
        require(initialOwner != address(0), "Initial owner is zero address");

        burnEnabled = burnEnabled_;
        _mint(initialOwner, totalSupply_);
    }

    /**
     * @notice Burns tokens from owner wallet only, if burn is enabled.
     * @dev Explicit, permissioned burn with no forced transfer/confiscation.
     */
    function adminBurn(uint256 amount) external onlyOwner {
        require(burnEnabled, "Burn disabled");
        _burn(_msgSender(), amount);
        emit AdminBurn(_msgSender(), amount);
    }
}
