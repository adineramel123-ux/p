// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title CertificateRegistry
/// @notice Registry hash sertifikat akademik; dokumen asli tetap off-chain.
contract CertificateRegistry {
    address public owner;
    struct Certificate { bytes32 documentHash; address issuer; uint64 issuedAt; bool revoked; }
    mapping(bytes32 => Certificate) private certificates;

    event CertificateIssued(bytes32 indexed certificateId, bytes32 indexed documentHash, address indexed issuer, uint64 issuedAt);
    event CertificateRevoked(bytes32 indexed certificateId, address indexed revokedBy, uint64 revokedAt);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    modifier onlyOwner() { require(msg.sender == owner, "Only owner"); _; }

    constructor() {
        owner = msg.sender;
        emit OwnershipTransferred(address(0), msg.sender);
    }

    function issueCertificate(bytes32 certificateId, bytes32 documentHash) external onlyOwner {
        require(certificateId != bytes32(0), "Empty certificate ID");
        require(documentHash != bytes32(0), "Empty document hash");
        require(certificates[certificateId].issuedAt == 0, "Certificate already exists");
        certificates[certificateId] = Certificate(documentHash, msg.sender, uint64(block.timestamp), false);
        emit CertificateIssued(certificateId, documentHash, msg.sender, uint64(block.timestamp));
    }

    function revokeCertificate(bytes32 certificateId) external onlyOwner {
        Certificate storage cert = certificates[certificateId];
        require(cert.issuedAt != 0, "Certificate not found");
        require(!cert.revoked, "Certificate already revoked");
        cert.revoked = true;
        emit CertificateRevoked(certificateId, msg.sender, uint64(block.timestamp));
    }

    function verifyCertificate(bytes32 certificateId, bytes32 suppliedHash) external view returns (bool valid, bool revoked) {
        Certificate storage cert = certificates[certificateId];
        if (cert.issuedAt == 0) return (false, false);
        revoked = cert.revoked;
        valid = cert.documentHash == suppliedHash && !cert.revoked;
    }

    function getCertificate(bytes32 certificateId)
        external view returns (bytes32 documentHash, address issuer, uint64 issuedAt, bool revoked, bool exists)
    {
        Certificate storage cert = certificates[certificateId];
        exists = cert.issuedAt != 0;
        return (cert.documentHash, cert.issuer, cert.issuedAt, cert.revoked, exists);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Zero address");
        address oldOwner = owner;
        owner = newOwner;
        emit OwnershipTransferred(oldOwner, newOwner);
    }
}