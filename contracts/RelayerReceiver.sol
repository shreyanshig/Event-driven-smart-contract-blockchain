// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";

contract RelayerReceiver is Ownable {
    bool public externalEventHappened;
    uint256 public lastValue;
    uint256 public lastTimestamp;
    address public authorizedRelayer;

    event ExternalEvent(address indexed relayer, bool happened, uint256 value, uint256 timestamp);

    modifier onlyRelayer() {
        require(msg.sender == authorizedRelayer, "Not authorized relayer");
        _;
    }

    // Set authorized relayer and pass initial owner to Ownable
    constructor(address _authorizedRelayer) Ownable(msg.sender) {
        require(_authorizedRelayer != address(0), "zero address");
        authorizedRelayer = _authorizedRelayer;
    }

    // Owner can update relayer address
    function setAuthorizedRelayer(address _relayer) external onlyOwner {
        require(_relayer != address(0), "zero address");
        authorizedRelayer = _relayer;
    }

    // Relayer calls this when external event happens
    function notifyExternalEvent(bool _happened, uint256 _value) external onlyRelayer {
        externalEventHappened = _happened;
        lastValue = _value;
        lastTimestamp = block.timestamp;

        emit ExternalEvent(msg.sender, _happened, _value, lastTimestamp);
    }
}
